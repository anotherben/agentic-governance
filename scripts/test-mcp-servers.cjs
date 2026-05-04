#!/usr/bin/env node
'use strict';

const { spawnSync } = require('node:child_process');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const SERVERS = ['cortex-engine', 'skills-index', 'vault-index'];

function run(server) {
  const result = spawnSync('npm', ['test', '--prefix', path.join('mcp-servers', server)], {
    cwd: root,
    encoding: 'utf8',
    stdio: 'pipe',
  });
  return {
    server,
    status: result.status,
    stdout: result.stdout,
    stderr: result.stderr,
  };
}

function testMcpServers() {
  const results = SERVERS.map(run);
  const failures = results.filter((result) => result.status !== 0);
  return {
    ok: failures.length === 0,
    results,
    failures,
  };
}

if (require.main === module) {
  const result = testMcpServers();
  for (const serverResult of result.results) {
    process.stdout.write(serverResult.stdout);
    process.stderr.write(serverResult.stderr);
  }
  if (!result.ok) {
    console.error(`MCP server tests failed: ${result.failures.map((failure) => failure.server).join(', ')}`);
    process.exit(1);
  }
  console.log(JSON.stringify({ ok: true, servers: SERVERS }, null, 2));
}

module.exports = {
  SERVERS,
  testMcpServers,
};
