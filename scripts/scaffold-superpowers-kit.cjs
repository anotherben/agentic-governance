const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const templatesDir = path.join(root, 'templates');
const starterDir = path.join(root, 'starters', 'superpowers');

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, value) {
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

function ensureDir(filePath) {
  fs.mkdirSync(filePath, { recursive: true });
}

function buildStarterBundle(targetDir) {
  const governanceDir = path.join(targetDir, '.agentic-governance');
  const packetsDir = path.join(governanceDir, 'packets');
  ensureDir(packetsDir);

  const objectiveMap = readJson(path.join(templatesDir, 'objective-map.template.json'));
  const waveState = readJson(path.join(templatesDir, 'wave-state.template.json'));
  const packet = readJson(path.join(templatesDir, 'packet.template.json'));
  const evidence = readJson(path.join(templatesDir, 'evidence-log.template.json'));
  const blockers = readJson(path.join(templatesDir, 'blockers.template.json'));

  objectiveMap.program = path.basename(targetDir);
  objectiveMap.source.location = 'docs/contracts/replace-with-your-contract.md';
  objectiveMap.objectives[0].title = 'Replace with the first bounded Superpowers slice';
  objectiveMap.adapterHints = {
    superpowers: {
      note: 'Use Superpowers stages inside the active packet only.'
    }
  };

  waveState.program = path.basename(targetDir);
  waveState.activeAdapter = 'superpowers';
  waveState.selectedPackets = ['pkt-001'];

  packet.title = 'Replace with the first governed Superpowers packet';
  packet.ownedSurface.paths = ['src/replace-me.js', 'tests/replace-me.test.js'];
  packet.forbiddenSurface = ['src/adjacent-area', 'src/while-im-here'];
  packet.allowedAdapters = ['superpowers'];
  packet.requiredEvidence = [
    'fresh test output',
    'packet history updated with the proposed close status'
  ];

  evidence.program = path.basename(targetDir);
  blockers.program = path.basename(targetDir);

  writeJson(path.join(governanceDir, 'objective-map.json'), objectiveMap);
  writeJson(path.join(governanceDir, 'wave-state.json'), waveState);
  writeJson(path.join(governanceDir, 'evidence-log.json'), evidence);
  writeJson(path.join(governanceDir, 'blockers.json'), blockers);
  writeJson(path.join(packetsDir, 'pkt-001.json'), packet);

  fs.copyFileSync(
    path.join(starterDir, 'README.md'),
    path.join(governanceDir, 'README.md')
  );
  fs.copyFileSync(
    path.join(starterDir, 'superpowers-session-prompt.md'),
    path.join(governanceDir, 'superpowers-session-prompt.md')
  );

  return governanceDir;
}

function parseArgs(argv) {
  const args = argv.slice(2);
  const force = args.includes('--force');
  const positional = args.filter((arg) => arg !== '--force');
  const targetDir = positional[0] ? path.resolve(process.cwd(), positional[0]) : null;
  return { force, targetDir };
}

function main() {
  const { force, targetDir } = parseArgs(process.argv);

  if (!targetDir) {
    console.error('Usage: node scripts/scaffold-superpowers-kit.cjs <target-dir> [--force]');
    process.exit(1);
  }

  ensureDir(targetDir);
  const governanceDir = path.join(targetDir, '.agentic-governance');

  if (fs.existsSync(governanceDir) && !force) {
    console.error(`Refusing to overwrite existing ${governanceDir}. Re-run with --force if you want to replace it.`);
    process.exit(1);
  }

  if (fs.existsSync(governanceDir) && force) {
    fs.rmSync(governanceDir, { recursive: true, force: true });
  }

  const createdDir = buildStarterBundle(targetDir);
  console.log(
    JSON.stringify(
      {
        ok: true,
        created: path.relative(targetDir, createdDir),
        nextSteps: [
          'Fill in objective-map.json with your real objective and source contract.',
          'Replace pkt-001.json ownedSurface and forbiddenSurface with your first real packet.',
          'Give Superpowers the prompt in .agentic-governance/superpowers-session-prompt.md.'
        ]
      },
      null,
      2
    )
  );
}

if (require.main === module) {
  main();
}

module.exports = {
  buildStarterBundle
};
