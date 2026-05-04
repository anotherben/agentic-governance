#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { ENTERPRISE_STAGES } = require('./detect-tech-stack.cjs');
const { validatePublicRelease } = require('./validate-public-release.cjs');

const root = path.resolve(__dirname, '..');
const REQUIRED_MCP_SERVERS = ['cortex-engine', 'skills-index', 'vault-index'];

function exists(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
}

function validateEnterpriseKit() {
  const failures = [];

  for (const stage of ENTERPRISE_STAGES) {
    if (!exists(`enterprise-skills/${stage}/SKILL.md`)) {
      failures.push(`missing enterprise skill: ${stage}/SKILL.md`);
    }
    if (!exists(`enterprise-skills/${stage}/evals/evals.json`)) {
      failures.push(`missing enterprise eval contract: ${stage}/evals/evals.json`);
    }
  }

  for (const server of REQUIRED_MCP_SERVERS) {
    if (!exists(`mcp-servers/${server}/package.json`)) {
      failures.push(`missing MCP package manifest: ${server}`);
    }
    if (!exists(`mcp-servers/${server}/src`)) {
      failures.push(`missing MCP source directory: ${server}/src`);
    }
    if (!exists(`mcp-servers/${server}/package-lock.json`)) {
      failures.push(`missing MCP package lock for reproducible install: ${server}`);
    }
  }

  for (const script of [
    'scripts/detect-tech-stack.cjs',
    'scripts/install-agentic-platform.cjs',
    'scripts/validate-public-release.cjs',
  ]) {
    if (!exists(script)) {
      failures.push(`missing installer script: ${script}`);
    }
  }

  const publicRelease = validatePublicRelease({ rootDir: root });
  for (const finding of publicRelease.findings) {
    failures.push(`public release finding ${finding.check}: ${finding.path}:${finding.line}`);
  }

  return {
    ok: failures.length === 0,
    enterpriseSkillCount: ENTERPRISE_STAGES.length,
    mcpServerCount: REQUIRED_MCP_SERVERS.length,
    failures,
  };
}

if (require.main === module) {
  const result = validateEnterpriseKit();
  if (!result.ok) {
    console.error('Enterprise kit validation failed.');
    for (const failure of result.failures) {
      console.error(`- ${failure}`);
    }
    process.exit(1);
  }
  console.log(JSON.stringify({
    ok: true,
    enterpriseSkillCount: result.enterpriseSkillCount,
    mcpServerCount: result.mcpServerCount,
  }, null, 2));
}

module.exports = {
  REQUIRED_MCP_SERVERS,
  validateEnterpriseKit,
};
