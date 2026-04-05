const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const packageJsonPath = path.join(root, 'package.json');
const comparisonPath = path.join(root, 'docs', 'COMPARISON.md');
const protocolPath = path.join(root, 'docs', 'PROTOCOL.md');
const readmePath = path.join(root, 'README.md');
const superpowersGuidePath = path.join(root, 'docs', 'guides', 'use-with-superpowers.md');
const packetTemplatePath = path.join(root, 'templates', 'packet.template.json');
const exampleWalkthroughPath = path.join(root, 'docs', 'examples', 'compound-engineering-walkthrough.md');
const superpowersAbPath = path.join(root, 'docs', 'examples', 'superpowers-ab-test.md');
const superpowersStarterReadmePath = path.join(root, 'starters', 'superpowers', 'README.md');
const superpowersPromptPath = path.join(root, 'starters', 'superpowers', 'superpowers-session-prompt.md');
const examplePacketPath = path.join(
  root,
  'examples',
  'compound-engineering',
  'packets',
  'pkt-auth-session-bootstrap.json'
);
const superpowersWithoutGovernancePath = path.join(
  root,
  'examples',
  'superpowers-ab',
  'without-governance',
  'superpowers-run.json'
);
const superpowersGovernedPacketPath = path.join(
  root,
  'examples',
  'superpowers-ab',
  'with-governance',
  'packets',
  'pkt-auth-session-bootstrap.json'
);
const validatorPath = path.join(root, 'scripts', 'validate-governance.cjs');
const briefPath = path.join(root, 'scripts', 'render-packet-brief.cjs');
const scaffoldPath = path.join(root, 'scripts', 'scaffold-superpowers-kit.cjs');

const { validateGovernanceBundle } = require(validatorPath);
const { readPacket, renderPacketBrief } = require(briefPath);

test('repo wiring exists at the root', () => {
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  const scripts = packageJson.scripts || {};

  assert.equal(scripts['governance:validate'], 'node scripts/validate-governance.cjs');
  assert.equal(scripts['superpowers:scaffold'], 'node scripts/scaffold-superpowers-kit.cjs');
  assert.equal(scripts['test'], 'node tests/agentic-governance.test.cjs');

  const readme = fs.readFileSync(readmePath, 'utf8');
  assert.match(readme, /Governance for agent workflows/i);
  assert.match(readme, /Compound Engineering/i);
  assert.match(readme, /GSD/i);
  assert.match(readme, /Superpowers/i);
  assert.match(readme, /Superpowers A\/B Test/i);
  assert.match(readme, /Use this with Superpowers/i);
  assert.match(readme, /superpowers:scaffold/);

  const comparison = fs.readFileSync(comparisonPath, 'utf8');
  assert.match(comparison, /Ralph/i);
  assert.match(comparison, /missing governance layer above them/i);

  const protocol = fs.readFileSync(protocolPath, 'utf8');
  assert.match(protocol, /objective-map\.json/);
  assert.match(protocol, /AIIMS governance model/i);

  const walkthrough = fs.readFileSync(exampleWalkthroughPath, 'utf8');
  assert.match(walkthrough, /Compound Engineering Walkthrough/);
  assert.match(walkthrough, /Agentic Governance owns the objective map/);
  assert.match(walkthrough, /node scripts\/render-packet-brief\.cjs/);

  const abDoc = fs.readFileSync(superpowersAbPath, 'utf8');
  assert.match(abDoc, /Superpowers A\/B Test/);
  assert.match(abDoc, /Superpowers by itself/);
  assert.match(abDoc, /Superpowers under Agentic Governance/);
  assert.match(abDoc, /The tool did not change/);

  const guide = fs.readFileSync(superpowersGuidePath, 'utf8');
  assert.match(guide, /How To Use Agentic Governance With Superpowers/);
  assert.match(guide, /npm run superpowers:scaffold/);

  const starterReadme = fs.readFileSync(superpowersStarterReadmePath, 'utf8');
  assert.match(starterReadme, /Superpowers Starter Bundle/);

  const starterPrompt = fs.readFileSync(superpowersPromptPath, 'utf8');
  assert.match(starterPrompt, /You are executing under Agentic Governance/);
});

test('governance templates validate cleanly', () => {
  const result = validateGovernanceBundle({ rootDir: root });
  assert.equal(result.ok, true);
  assert.equal(result.templateCount, 5);
  assert.equal(result.failures.length, 0);
});

test('packet brief renderer exposes the governed packet boundary', () => {
  const packet = readPacket(packetTemplatePath);
  const brief = renderPacketBrief(packet);

  assert.match(brief, /Packet: pkt-001/);
  assert.match(brief, /Allowed adapters: compound-engineering, gsd, superpowers, ralph/);
  assert.match(brief, /Forbidden surface:/);
  assert.match(brief, /If scope leaks: needs-split/);
});

test('skill family is present and rebranded', () => {
  const expectedSkillDirs = [
    'agentic-governance',
    'agentic-map',
    'agentic-packetize',
    'agentic-adapter-compound-engineering',
    'agentic-adapter-gsd',
    'agentic-adapter-superpowers',
    'agentic-ralph-runner'
  ];

  for (const skillDir of expectedSkillDirs) {
    const skillPath = path.join(root, 'skills', skillDir, 'SKILL.md');
    assert.equal(fs.existsSync(skillPath), true, `${skillDir} should exist`);
  }
});

test('example governance bundle is concrete and consistent', () => {
  const packet = readPacket(examplePacketPath);
  const brief = renderPacketBrief(packet);

  assert.equal(packet.packetId, 'pkt-auth-session-bootstrap');
  assert.match(brief, /Allowed adapters: compound-engineering, superpowers/);
  assert.match(brief, /Owned paths: src\/auth\/session\/bootstrap\.ts, src\/auth\/session\/bootstrap\.test\.ts/);
});

test('superpowers A/B example makes governance difference concrete', () => {
  const unguided = JSON.parse(fs.readFileSync(superpowersWithoutGovernancePath, 'utf8'));
  const governedPacket = readPacket(superpowersGovernedPacketPath);
  const governedBrief = renderPacketBrief(governedPacket);

  assert.equal(unguided.tool, 'superpowers');
  assert.equal(unguided.statusClaim, 'mostly-done');
  assert.match(unguided.governanceGap, /no objective map, wave state, packet boundary/i);
  assert.deepEqual(unguided.touchedPaths.includes('src/notifications/welcomeFlow.ts'), true);

  assert.equal(governedPacket.status, 'needs-split');
  assert.deepEqual(governedPacket.allowedAdapters, ['superpowers']);
  assert.match(governedBrief, /Allowed adapters: superpowers/);
  assert.match(governedBrief, /If scope leaks: needs-split/);
});

test('superpowers scaffold creates a usable governed starter bundle', () => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'agentic-governance-'));

  execFileSync('node', [scaffoldPath, tempRoot], {
    cwd: root,
    stdio: 'pipe'
  });

  const governanceDir = path.join(tempRoot, '.agentic-governance');
  const packetPath = path.join(governanceDir, 'packets', 'pkt-001.json');
  const waveStatePath = path.join(governanceDir, 'wave-state.json');
  const promptPath = path.join(governanceDir, 'superpowers-session-prompt.md');

  assert.equal(fs.existsSync(governanceDir), true);
  assert.equal(fs.existsSync(packetPath), true);
  assert.equal(fs.existsSync(waveStatePath), true);
  assert.equal(fs.existsSync(promptPath), true);

  const packet = JSON.parse(fs.readFileSync(packetPath, 'utf8'));
  const waveState = JSON.parse(fs.readFileSync(waveStatePath, 'utf8'));
  const prompt = fs.readFileSync(promptPath, 'utf8');

  assert.deepEqual(packet.allowedAdapters, ['superpowers']);
  assert.equal(waveState.activeAdapter, 'superpowers');
  assert.match(prompt, /do not widen the packet scope silently/i);
});
