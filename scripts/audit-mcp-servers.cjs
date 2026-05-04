#!/usr/bin/env node
'use strict';

const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { SERVERS } = require('./test-mcp-servers.cjs');

const root = path.resolve(__dirname, '..');

function runAudit(server) {
  const result = spawnSync(
    'npm',
    ['audit', '--prefix', path.join('mcp-servers', server), '--audit-level=high'],
    {
      cwd: root,
      encoding: 'utf8',
      stdio: 'pipe',
    },
  );
  return {
    server,
    status: result.status,
    stdout: result.stdout,
    stderr: result.stderr,
  };
}

function auditMcpServers() {
  const results = SERVERS.map(runAudit);
  const failures = results.filter((result) => result.status !== 0);
  return {
    ok: failures.length === 0,
    results,
    failures,
  };
}

if (require.main === module) {
  const result = auditMcpServers();
  for (const audit of result.results) {
    process.stdout.write(audit.stdout);
    process.stderr.write(audit.stderr);
  }
  if (!result.ok) {
    console.error(`MCP audit failed: ${result.failures.map((failure) => failure.server).join(', ')}`);
    process.exit(1);
  }
  console.log(JSON.stringify({ ok: true, servers: SERVERS }, null, 2));
}

module.exports = {
  auditMcpServers,
};
