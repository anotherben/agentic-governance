import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { initDb } from '../src/storage/db.js';
import { claimItem, completeItem } from '../src/coordination/claims.js';

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);
}

function writeEvidence(rootPath, evidence) {
  writeJson(path.join(rootPath, '.claude/evidence/last-test-run.json'), evidence);
}

function seedVaultItem(db, { itemId, status = 'open' }) {
  db.prepare(
    `
      INSERT INTO vault_items
        (path, id, folder, type, priority, project, status, created, updated, body_excerpt, body, file_hash, indexed_at)
      VALUES
        (?, ?, '02-Tasks', 'task', 'high', 'sample-app', ?, ?, ?, '', '', 'hash', ?)
    `,
  ).run(
    `02-Tasks/sample-app/${itemId}.md`,
    itemId,
    status,
    '2026-03-28T00:00:00Z',
    '2026-03-28T00:00:00Z',
    '2026-03-28T00:00:00Z',
  );
}

function makeSandbox() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'vault-index-claims-'));
  const dbPath = path.join(root, 'vault-index.sqlite');
  const repoPath = path.join(root, 'repo');
  const worktreePath = path.join(root, 'worktree');
  fs.mkdirSync(repoPath, { recursive: true });
  fs.mkdirSync(worktreePath, { recursive: true });
  const db = initDb(dbPath);
  return { root, db, repoPath, worktreePath };
}

function cleanupSandbox({ db, root }) {
  db.close();
  fs.rmSync(root, { recursive: true, force: true });
}

test('completeItem prefers fresh worktree evidence over stale repo evidence', () => {
  const sandbox = makeSandbox();
  try {
    seedVaultItem(sandbox.db, { itemId: 'item_complete_worktree_preferred' });
    writeEvidence(sandbox.repoPath, { tier: 'integration', stale: true });
    writeEvidence(sandbox.worktreePath, { tier: 'integration', stale: false });

    claimItem({
      db: sandbox.db,
      itemId: 'item_complete_worktree_preferred',
      ownerFamily: 'codex',
      ownerInstance: 'owner-1',
      repoPath: sandbox.repoPath,
      branch: 'feat/test',
      worktreePath: sandbox.worktreePath,
      now: '2026-03-28T00:00:00Z',
      leaseSeconds: 900,
    });

    const claim = completeItem({
      db: sandbox.db,
      itemId: 'item_complete_worktree_preferred',
      ownerInstance: 'owner-1',
      now: '2026-03-28T00:05:00Z',
      note: 'complete',
    });

    assert.equal(claim?.state, 'completed');
  } finally {
    cleanupSandbox(sandbox);
  }
});

test('completeItem fails when worktree evidence is stale', () => {
  const sandbox = makeSandbox();
  try {
    seedVaultItem(sandbox.db, { itemId: 'item_complete_worktree_stale' });
    writeEvidence(sandbox.repoPath, { tier: 'integration', stale: false });
    writeEvidence(sandbox.worktreePath, { tier: 'integration', stale: true });

    claimItem({
      db: sandbox.db,
      itemId: 'item_complete_worktree_stale',
      ownerFamily: 'codex',
      ownerInstance: 'owner-1',
      repoPath: sandbox.repoPath,
      branch: 'feat/test',
      worktreePath: sandbox.worktreePath,
      now: '2026-03-28T00:00:00Z',
      leaseSeconds: 900,
    });

    assert.throws(
      () =>
        completeItem({
          db: sandbox.db,
          itemId: 'item_complete_worktree_stale',
          ownerInstance: 'owner-1',
          now: '2026-03-28T00:05:00Z',
        }),
      /test evidence is stale/,
    );
  } finally {
    cleanupSandbox(sandbox);
  }
});

test('completeItem falls back to repo evidence when worktree evidence is missing', () => {
  const sandbox = makeSandbox();
  try {
    seedVaultItem(sandbox.db, { itemId: 'item_complete_repo_fallback' });
    writeEvidence(sandbox.repoPath, { tier: 'integration', stale: false });

    claimItem({
      db: sandbox.db,
      itemId: 'item_complete_repo_fallback',
      ownerFamily: 'codex',
      ownerInstance: 'owner-1',
      repoPath: sandbox.repoPath,
      branch: 'feat/test',
      worktreePath: sandbox.worktreePath,
      now: '2026-03-28T00:00:00Z',
      leaseSeconds: 900,
    });

    const claim = completeItem({
      db: sandbox.db,
      itemId: 'item_complete_repo_fallback',
      ownerInstance: 'owner-1',
      now: '2026-03-28T00:05:00Z',
    });

    assert.equal(claim?.state, 'completed');
  } finally {
    cleanupSandbox(sandbox);
  }
});

test('claimItem prior-completed evidence prefers worktree evidence', () => {
  const sandbox = makeSandbox();
  try {
    seedVaultItem(sandbox.db, { itemId: 'prior_completed' });
    seedVaultItem(sandbox.db, { itemId: 'next_claim' });
    writeEvidence(sandbox.repoPath, { tier: 'mocked', stale: false });
    writeEvidence(sandbox.worktreePath, { tier: 'integration', stale: false });

    sandbox.db.prepare(
      `
        INSERT INTO vault_claims
          (item_id, owner_family, owner_instance, project, repo_path, branch, worktree_path, claimed_at, lease_expires_at, last_heartbeat_at, state)
        VALUES
          (?, 'codex', 'owner-1', 'sample-app', ?, 'feat/test', ?, '2026-03-27T23:00:00Z', '2026-03-27T23:15:00Z', '2026-03-27T23:05:00Z', 'completed')
      `,
    ).run('prior_completed', sandbox.repoPath, sandbox.worktreePath);

    const claim = claimItem({
      db: sandbox.db,
      itemId: 'next_claim',
      ownerFamily: 'codex',
      ownerInstance: 'owner-1',
      repoPath: sandbox.repoPath,
      branch: 'feat/test',
      worktreePath: sandbox.worktreePath,
      now: '2026-03-28T00:00:00Z',
      leaseSeconds: 900,
    });

    assert.equal(claim?.item_id, 'next_claim');
    assert.equal(claim?.state, 'claimed');
  } finally {
    cleanupSandbox(sandbox);
  }
});
