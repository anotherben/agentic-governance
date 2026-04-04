const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const packageJsonPath = path.join(root, 'package.json');
const comparisonPath = path.join(root, 'docs', 'COMPARISON.md');
const protocolPath = path.join(root, 'docs', 'PROTOCOL.md');
const readmePath = path.join(root, 'README.md');
const packetTemplatePath = path.join(root, 'templates', 'packet.template.json');
const exampleWalkthroughPath = path.join(root, 'docs', 'examples', 'compound-engineering-walkthrough.md');
const examplePacketPath = path.join(
  root,
  'examples',
  'compound-engineering',
  'packets',
  'pkt-auth-session-bootstrap.json'
);
const validatorPath = path.join(root, 'scripts', 'validate-governance.cjs');
const briefPath = path.join(root, 'scripts', 'render-packet-brief.cjs');

const { validateGovernanceBundle } = require(validatorPath);
const { readPacket, renderPacketBrief } = require(briefPath);

test('repo wiring exists at the root', () => {
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  const scripts = packageJson.scripts || {};

  assert.equal(scripts['governance:validate'], 'node scripts/validate-governance.cjs');
  assert.equal(scripts['test'], 'node tests/agentic-governance.test.cjs');

  const readme = fs.readFileSync(readmePath, 'utf8');
  assert.match(readme, /Governance layer for existing agent workflows/i);
  assert.match(readme, /Compound Engineering/i);
  assert.match(readme, /GSD/i);
  assert.match(readme, /Superpowers/i);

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
