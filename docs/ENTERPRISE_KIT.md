# Portable Enterprise Kit

This repo includes a public, repo-agnostic extraction of the enterprise delivery
skills and the MCP servers that make those skills practical in fresh projects.

The kit exists for one reason: agents do better when the workflow, source
retrieval, repo profile, local overlays, and proof gates travel together.

## What Is Included

- `enterprise-skills/`: 14 generic enterprise stages from intake through verify,
  harness, PR review, and compound learning.
- `mcp-servers/cortex-engine/`: code intelligence and symbol-level source
  retrieval.
- `mcp-servers/skills-index/`: token-aware skill, policy, and bootstrap
  retrieval.
- `mcp-servers/vault-index/`: structured vault/task coordination and evidence
  lookup.
- `scripts/detect-tech-stack.cjs`: reads a target repo and infers runtime,
  framework, database, frontend, testing, CI, and deployment hints.
- `scripts/install-agentic-platform.cjs`: installs the skills and MCP server
  sources into a Codex home, then generates repo-local overlays for the target.
- `scripts/validate-enterprise-kit.cjs`: checks that the extracted skill and MCP
  kit is complete.
- `scripts/validate-public-release.cjs`: scans for local identifiers, absolute
  user paths, private-key blocks, and secret-looking assignments before publish.

## Install Into A Target Repo

```bash
npm run enterprise:install -- --target /path/to/target-repo --codex-home ~/.codex
```

The installer copies generic skills to:

```text
<codex-home>/skills/enterprise-*
```

It copies MCP server source to:

```text
<codex-home>/mcp-servers/cortex-engine
<codex-home>/mcp-servers/skills-index
<codex-home>/mcp-servers/vault-index
```

It writes portable target-repo artifacts:

```text
.codex/enterprise-state/repo-profile.json
.codex/enterprise-state/repo-traps.json
.codex/repo-skills/<repo-slug>-enterprise-*/SKILL.md
.codex/repo-skills/<repo-slug>-enterprise-manifest.json
```

The target repo artifacts are safe to commit. Machine-local files, session files,
secrets, and installed `node_modules` are not committed by this kit.

## How Tech Stack Detection Works

The detector reads common project files:

- `package.json`
- lockfiles
- `pyproject.toml`
- `requirements.txt`
- `go.mod`
- `Cargo.toml`
- `.github/workflows/*`
- `render.yaml`
- `vercel.json`
- `Dockerfile`

It turns those into overlay hints such as:

- incumbent runtime and framework
- database and data-access layer
- frontend/rendered-output proof needs
- test framework and CI hints
- whether live data proof or browser proof should be treated as mandatory

That means the generated overlays are not static copies. They are repo-local
wrappers that tell the generic enterprise stages how to behave in the target
stack.

## Why This Is Different

GSD, Superpowers, Compound Engineering, and similar systems are strong execution
systems. They help an agent do a slice of work with a healthy rhythm.

This kit adds the portable control plane around that rhythm:

- source retrieval before file reads
- skill and policy retrieval before loading heavy prompts
- committed repo profile and trap artifacts
- repo-local overlays generated from the actual stack
- stage gates that fail closed when evidence is missing
- public sanitization so the workflow can be shared without leaking local state

In short: execution systems help the agent work. The enterprise kit helps the
work stay governed.

## Public Release Checks

Run these before publishing or tagging:

```bash
npm run enterprise:validate
npm run public:sanitize
npm run enterprise:evals
npm run mcp:test
npm run mcp:audit
npm test
```

Current expected coverage:

- 14 enterprise skills with eval contracts
- 3 MCP server source packages
- installer smoke test against a generated target repo
- direct MCP package tests for Cortex, skills-index, and vault-index
- high-severity npm audit checks for each MCP package
- public scanner for local identifiers and secret-looking values
- README and comparison docs describing how this differs from execution-only
  skill systems
