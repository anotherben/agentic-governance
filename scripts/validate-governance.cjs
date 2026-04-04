const fs = require('node:fs');
const path = require('node:path');

const REQUIRED_TEMPLATE_KEYS = {
  'objective-map.template.json': ['program', 'mode', 'lastRefreshedAt', 'source', 'objectives', 'eligiblePackets', 'invariants', 'adapterHints'],
  'wave-state.template.json': ['program', 'waveId', 'status', 'maxPackets', 'selectedPackets', 'activeAdapter', 'humanReviewRequired', 'startedAt', 'closedAt'],
  'packet.template.json': ['packetId', 'objectiveId', 'title', 'ownedSurface', 'forbiddenSurface', 'prerequisites', 'allowedAdapters', 'status', 'requiredEvidence', 'splitPolicy', 'blockPolicy', 'history'],
  'evidence-log.template.json': ['program', 'entries'],
  'blockers.template.json': ['program', 'blockers']
};

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function validateTemplate(filePath, requiredKeys) {
  const data = readJson(filePath);
  const missingKeys = requiredKeys.filter((key) => !(key in data));
  return {
    filePath,
    ok: missingKeys.length === 0,
    missingKeys
  };
}

function validateGovernanceBundle({ rootDir = path.resolve(__dirname, '..') } = {}) {
  const templateDir = path.join(rootDir, 'templates');
  const files = Object.keys(REQUIRED_TEMPLATE_KEYS).map((name) => path.join(templateDir, name));
  const missingFiles = files.filter((filePath) => !fs.existsSync(filePath));
  const templateChecks = files
    .filter((filePath) => fs.existsSync(filePath))
    .map((filePath) => validateTemplate(filePath, REQUIRED_TEMPLATE_KEYS[path.basename(filePath)]));

  const failures = [
    ...missingFiles.map((filePath) => `missing template: ${path.relative(rootDir, filePath)}`),
    ...templateChecks
      .filter((check) => !check.ok)
      .map((check) => `${path.relative(rootDir, check.filePath)} missing keys: ${check.missingKeys.join(', ')}`)
  ];

  return {
    ok: failures.length === 0,
    rootDir,
    templateCount: files.length,
    checkedCount: templateChecks.length,
    failures
  };
}

if (require.main === module) {
  const result = validateGovernanceBundle();
  if (!result.ok) {
    console.error('Agentic Governance validation failed.');
    for (const failure of result.failures) {
      console.error(`- ${failure}`);
    }
    process.exit(1);
  }

  console.log(
    JSON.stringify(
      {
        ok: true,
        templateCount: result.templateCount,
        checkedCount: result.checkedCount
      },
      null,
      2
    )
  );
}

module.exports = {
  REQUIRED_TEMPLATE_KEYS,
  validateGovernanceBundle
};

