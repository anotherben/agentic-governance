const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const packageJsonPath = path.join(root, 'package.json');
const comparisonPath = path.join(root, 'docs', 'COMPARISON.md');
const enterpriseKitPath = path.join(root, 'docs', 'ENTERPRISE_KIT.md');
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
const detectPath = path.join(root, 'scripts', 'detect-tech-stack.cjs');
const installPlatformPath = path.join(root, 'scripts', 'install-agentic-platform.cjs');
const validateEnterpriseKitPath = path.join(root, 'scripts', 'validate-enterprise-kit.cjs');
const validatePublicReleasePath = path.join(root, 'scripts', 'validate-public-release.cjs');

const { validateGovernanceBundle } = require(validatorPath);
const { readPacket, renderPacketBrief } = require(briefPath);
const { detectTechStack } = require(detectPath);
const { installEnterpriseKit } = require(installPlatformPath);
const { validateEnterpriseKit } = require(validateEnterpriseKitPath);
const { validatePublicRelease } = require(validatePublicReleasePath);

test('repo wiring exists at the root', () => {
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  const scripts = packageJson.scripts || {};

  assert.equal(scripts['governance:validate'], 'node scripts/validate-governance.cjs');
  assert.equal(scripts['enterprise:detect'], 'node scripts/detect-tech-stack.cjs');
  assert.equal(scripts['enterprise:evals'], 'python3 enterprise-skills/enterprise/scripts/validate_evals.py --root enterprise-skills --json');
  assert.equal(scripts['enterprise:install'], 'node scripts/install-agentic-platform.cjs');
  assert.equal(scripts['enterprise:validate'], 'node scripts/validate-enterprise-kit.cjs');
  assert.equal(scripts['mcp:audit'], 'node scripts/audit-mcp-servers.cjs');
  assert.equal(scripts['mcp:test'], 'node scripts/test-mcp-servers.cjs');
  assert.equal(scripts['public:sanitize'], 'node scripts/validate-public-release.cjs');
  assert.equal(scripts['superpowers:scaffold'], 'node scripts/scaffold-superpowers-kit.cjs');
  assert.equal(scripts['test'], 'node tests/agentic-governance.test.cjs');
  assert.equal(packageJson.private, false);

  const readme = fs.readFileSync(readmePath, 'utf8');
  assert.match(readme, /Portable enterprise skills, MCP context servers, and repo-local overlays/i);
  assert.match(readme, /The New Skills/i);
  assert.match(readme, /The MCP Servers/i);
  assert.match(readme, /Tech-Stack Detection And Overlays/i);
  assert.match(readme, /Compound Engineering/i);
  assert.match(readme, /GSD/i);
  assert.match(readme, /Superpowers/i);
  assert.match(readme, /Benchmark Proof/i);
  assert.match(readme, /Public-Release Hygiene/i);
  assert.match(readme, /Portable enterprise kit/i);
  assert.match(readme, /enterprise:install/);
  assert.match(readme, /cortex-engine/);
  assert.match(readme, /skills-index/);
  assert.match(readme, /vault-index/);

  const comparison = fs.readFileSync(comparisonPath, 'utf8');
  assert.match(comparison, /Ralph/i);
  assert.match(comparison, /missing governance layer above them/i);

  const protocol = fs.readFileSync(protocolPath, 'utf8');
  assert.match(protocol, /objective-map\.json/);
  assert.match(protocol, /AIIMS governance model/i);

  const enterpriseKit = fs.readFileSync(enterpriseKitPath, 'utf8');
  assert.match(enterpriseKit, /14 generic enterprise stages/);
  assert.match(enterpriseKit, /Tech Stack Detection/);
  assert.match(enterpriseKit, /public sanitization/i);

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

test('enterprise kit validates and public scan has no local identifiers', () => {
  const kit = validateEnterpriseKit();
  assert.equal(kit.ok, true, kit.failures.join('\n'));
  assert.equal(kit.enterpriseSkillCount, 14);
  assert.equal(kit.mcpServerCount, 3);

  const release = validatePublicRelease({ rootDir: root });
  assert.equal(release.ok, true, JSON.stringify(release.findings, null, 2));
});

test('tech-stack detector reads a target repo and installer creates overlays plus MCP servers', () => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'agentic-platform-target-'));
  const codexHome = path.join(tempRoot, '.codex-home');
  const targetRoot = path.join(tempRoot, 'sample-app');
  fs.mkdirSync(targetRoot, { recursive: true });
  fs.writeFileSync(
    path.join(targetRoot, 'package.json'),
    JSON.stringify({
      name: 'sample-retail-api',
      scripts: { test: 'node --test' },
      dependencies: {
        express: '^4.18.0',
        pg: '^8.11.0',
        react: '^18.2.0',
      },
      devDependencies: {
        jest: '^29.0.0',
        '@playwright/test': '^1.40.0',
        typescript: '^5.0.0',
      },
    }, null, 2),
  );
  fs.mkdirSync(path.join(targetRoot, '.github', 'workflows'), { recursive: true });
  fs.writeFileSync(path.join(targetRoot, '.github', 'workflows', 'ci.yml'), 'name: ci\n');

  const detected = detectTechStack(targetRoot);
  assert.equal(detected.repoSlug, 'sample-retail-api');
  assert.deepEqual(detected.runtimes, ['node']);
  assert.deepEqual(detected.frameworks, ['express']);
  assert.deepEqual(detected.frontend, ['react']);
  assert.deepEqual(detected.databases, ['postgresql']);
  assert.ok(detected.testing.includes('jest'));
  assert.ok(detected.testing.includes('playwright'));

  const result = installEnterpriseKit({ target: targetRoot, codexHome });
  assert.equal(result.ok, true);
  assert.equal(result.stack.overlayFamily, 'sample-retail-api-enterprise');

  const profile = JSON.parse(fs.readFileSync(path.join(targetRoot, '.codex', 'enterprise-state', 'repo-profile.json'), 'utf8'));
  assert.equal(profile.repo_slug, 'sample-retail-api');
  assert.equal(profile.overlay_family, 'sample-retail-api-enterprise');
  assert.deepEqual(profile.tech_stack.databases, ['postgresql']);

  const overlayPath = path.join(
    targetRoot,
    '.codex',
    'repo-skills',
    'sample-retail-api-enterprise-build',
    'SKILL.md',
  );
  const manifestPath = path.join(
    targetRoot,
    '.codex',
    'repo-skills',
    'sample-retail-api-enterprise-manifest.json',
  );
  assert.equal(fs.existsSync(overlayPath), true);
  assert.equal(fs.existsSync(manifestPath), true);
  assert.match(fs.readFileSync(overlayPath, 'utf8'), /database=postgresql/);

  assert.equal(fs.existsSync(path.join(codexHome, 'skills', 'enterprise-build', 'SKILL.md')), true);
  assert.equal(fs.existsSync(path.join(codexHome, 'skills', 'enterprise-pr-review', 'SKILL.md')), true);
  assert.equal(fs.existsSync(path.join(codexHome, 'mcp-servers', 'skills-index', 'package.json')), true);
  assert.equal(fs.existsSync(path.join(codexHome, 'mcp-servers', 'cortex-engine', 'src', 'server.js')), true);
  assert.equal(fs.existsSync(path.join(codexHome, 'mcp-servers', 'vault-index', 'src', 'server.js')), true);
  assert.equal(fs.existsSync(path.join(codexHome, 'mcp-servers', 'skills-index', 'node_modules')), false);
});
