import { homedir } from 'node:os';
import { join, resolve } from 'node:path';

function uniq(values) {
  return [...new Set(values.filter(Boolean).map((entry) => resolve(entry)))];
}

export function resolvePaths(overrides = {}) {
  const home = homedir();
  const repoRoot = resolve(
    overrides.repoRoot ||
      process.env.CLAUDE_PROJECT_DIR ||
      process.env.CODEX_PROJECT_ROOT ||
      process.cwd(),
  );

  const vaultPath = resolve(
    overrides.vaultPath ||
      process.env.AGENTIC_VAULT_PATH ||
      process.env.OBSIDIAN_VAULT_PATH ||
      join(home, '.agentic-governance', 'vault'),
  );
  const platformRoot = resolve(
    overrides.platformRoot || process.env.AGENT_PLATFORM_ROOT || join(home, '.agent-platform'),
  );
  const standardsRoot = resolve(overrides.standardsRoot || join(vaultPath, '_standards', 'agent-platform'));
  const compiledRoot = resolve(overrides.compiledRoot || join(platformRoot, 'compiled'));
  const telemetryRoot = resolve(overrides.telemetryRoot || join(platformRoot, 'telemetry'));
  const dbPath = resolve(overrides.dbPath || join(platformRoot, 'skills-index.sqlite'));

  const repoSkillRoot = join(repoRoot, '.codex', 'repo-skills');
  const skillRoots = uniq(
    overrides.skillRoots || [repoSkillRoot, join(home, '.codex', 'skills'), join(home, '.claude', 'skills')],
  );
  const watchRoots = uniq(overrides.watchRoots || [standardsRoot, ...skillRoots]);

  return {
    home,
    repoRoot,
    vaultPath,
    platformRoot,
    standardsRoot,
    skillRoots,
    compiledRoot,
    telemetryRoot,
    dbPath,
    watchRoots,
    enableEmbeddings:
      overrides.enableEmbeddings ?? process.env.AGENT_PLATFORM_ENABLE_EMBEDDINGS === '1',
  };
}
