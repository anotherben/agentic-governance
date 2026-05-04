# Agentic Governance

Governance for agent workflows that need to survive real life.

Agentic Governance is a layer that sits above tools like Enterprise, Superpowers, Compound Engineering, GSD, or other execution systems. It is for work that is too big, too stateful, or too long-running to trust to transcript momentum alone.

If you like vibe coding, this is the missing piece after "the agent can code" and before "the whole program stays coherent."

## Why this exists

Most agent systems are pretty good at helping with the next slice of work:

- understand the task
- plan it
- build it
- review it
- verify it

That matters. But long-running work usually fails somewhere else:

- a later session resumes from the wrong story
- adjacent tasks blend together
- scope grows without anyone clearly deciding to grow it
- blockers get retold instead of tracked
- "done" means "someone feels done" instead of "the artifacts say done"

That is the problem Agentic Governance is aimed at.

It does not try to replace your favorite executor.

It gives the executor a governed operating layer so the work can stay:

- bounded
- resumable
- evidence-backed
- honest about what is done and what is not

## The benchmark proof, fast

This repo exists because of a real multi-session benchmark using the actual `Superpowers` plugin in two branches:

- `Superpowers` alone
- `Superpowers` under Agentic Governance

Both branches got through the early waves.

Then a later fresh session on the plain `Superpowers` branch reset the branch back to the Wave 1 commit. Earlier verified work from later waves was gone, while newer workflow artifacts still existed. The repo was no longer telling one coherent truth about what had happened.

The governed branch did not do that. It kept its wave state, packet state, locked contracts, and evidence trail intact across fresh sessions, and it stayed green under fresh verification.

That is the claim here, and it is intentionally narrow:

> Agentic Governance did not make the executor smarter; it made the work harder to lose.

More detail:

- Superpowers A/B Test: [docs/examples/superpowers-ab-test.md](docs/examples/superpowers-ab-test.md)
- [docs/proof/founder-style-proof.md](docs/proof/founder-style-proof.md)
- [docs/proof/white-paper-proof.md](docs/proof/white-paper-proof.md)

## What Agentic Governance is

The shortest honest version:

> Agentic Governance is a governance layer for existing agent workflows. It keeps long-running work bounded, resumable, and evidence-backed while still letting teams use the execution systems they already trust.

The core idea comes from the AIIMS governance model: treat context rot as a control problem before treating it as a memory problem.

That means continuation should depend less on what one session remembers and more on durable program artifacts that answer questions like:

- what is the program trying to achieve
- what exact slice is open right now
- what is blocked
- what evidence exists
- what can close honestly
- what is eligible next

This project calls that "mapping over memory."

## Governance is the missing layer

Enterprise, Superpowers, Compound Engineering, and similar systems are mainly execution systems. They help an agent do the next piece of work well.

Governance is a different job.

Governance answers the questions execution systems often leave open across many sessions:

- what is active right now
- what is allowed to open next
- what surface is owned
- what surface is forbidden
- what must split instead of sprawl
- what evidence is required before closeout

That is why this project sits above existing workflows instead of trying to replace them.

## How this is different from Enterprise, Superpowers, and Compound Engineering

Here is the plain-English comparison:

| System | Best at | Where it stops | What Agentic Governance adds |
|---|---|---|---|
| Enterprise | Delivery pipeline for the next piece of work | Strong on execution flow, not the same as whole-program governance | Packet boundaries, governed state, evidence-backed continuation |
| Superpowers | Strong local discipline: planning, TDD, review, verification | Great inside one slice, weaker at preserving operational truth across fresh sessions | Waves, packet ownership, blockers, artifact-based resume |
| Compound Engineering | Strong brainstorm-plan-work-review rhythm | Good workflow spine, not a full governance layer | Objective map, bounded continuation, governed closeout |

Short version:

- Enterprise helps you do the next piece of work well.
- Superpowers helps you execute a packet well.
- Compound Engineering gives a strong workflow spine.
- Agentic Governance helps the whole program not lose the plot.

## FAQ: Is governance automatically baked into execution pipelines?

No, not yet.

In most setups today, delivery skills are still mainly execution pipelines.

They help with the next piece of work:

- understand the task
- plan it
- build it
- review it
- verify it

AIIMS is a different layer.

It is governance over execution tools, not a replacement for them.

In practical terms:

- a delivery pipeline helps you do the next piece of work well
- AIIMS helps a whole program not lose the plot across sessions

Also important:

- governance is usually a separate layer from execution
- most teams already have tools for planning, building, reviewing, and verifying
- Agentic Governance is the portable public framing of the AIIMS governance model

If you want the simplest human explanation, start here:

- [docs/for-humans/aiims-vs-enterprise-for-vibe-coders.md](docs/for-humans/aiims-vs-enterprise-for-vibe-coders.md)

## How it works

The portable core uses five governance artifacts:

- `objective-map.json`
- `wave-state.json`
- `packets/<packet-id>.json`
- `evidence-log.json`
- `blockers.json`

These are not decoration. They are the source of truth.

### Objective map

`objective-map.json` defines current program truth:

- what the program is
- what objectives exist
- which invariants must hold
- which packets are eligible next
- which adapters are allowed

### Waves

`wave-state.json` is the bounded operational container.

A wave defines the current batch, the active adapter, and the review boundary. Only one wave may be active at a time.

### Packets

Packets are the core primitive.

A packet is not just "a task." It is a governed work address with:

- exact owned surface
- forbidden adjacent surface
- prerequisites
- required evidence
- explicit split and block behavior

This is how the system turns "keep going while I'm here" into "stop, split, or block when the boundary stops being true."

### Evidence

`evidence-log.json` is append-only.

It records wave opens, packet transitions, execution results, verification results, and closeout attempts so later sessions can resume from artifacts instead of reconstruction.

### Blockers

`blockers.json` turns failure into typed routing state instead of narrative confusion.

Examples include:

- dependency
- scope-spill
- verification-gap
- human-decision
- environment

## Why packets matter

If there is one concept to understand in this repo, it is the packet.

Packets exist because long-running agent work usually goes wrong in a familiar way: an agent starts with one task, discovers something adjacent, and keeps going because the nearby work feels close enough.

That is how scope rot starts.

Packets make that failure mode visible and governable. When packet boundaries stop being true, the right answer is not "continue." The right answer is `needs-split` or `blocked`.

## Repo guide

- [docs/PROTOCOL.md](docs/PROTOCOL.md): artifact contract and adapter rules
- [docs/ENTERPRISE_KIT.md](docs/ENTERPRISE_KIT.md): portable enterprise skills, MCP servers, installer, and public-release checks
- [docs/COMPARISON.md](docs/COMPARISON.md): positioning against existing workflow systems
- [docs/guides/use-with-superpowers.md](docs/guides/use-with-superpowers.md): practical setup guide for using this with Superpowers
- [docs/examples/compound-engineering-walkthrough.md](docs/examples/compound-engineering-walkthrough.md): concrete adapter walkthrough
- [docs/examples/superpowers-ab-test.md](docs/examples/superpowers-ab-test.md): same tool, with and without governance
- [skills/](skills): portable governance and adapter skills
- [enterprise-skills/](enterprise-skills): extracted repo-agnostic enterprise delivery skills
- [mcp-servers/](mcp-servers): portable Cortex, skills-index, and vault-index MCP server source
- [examples/](examples): example governance bundles
- [starters/superpowers/](starters/superpowers): starter prompt and bundle guidance
- [templates/](templates): starter artifact shapes
- [scripts/](scripts): validator and packet-brief helper
- [tests/](tests): lightweight repo-level checks

## Portable enterprise kit

This repo now includes the extracted enterprise workflow kit:

- 14 generic `enterprise-*` skills
- 3 MCP servers: `cortex-engine`, `skills-index`, and `vault-index`
- a tech-stack detector
- an installer that copies the kit into a Codex home and generates repo-local overlays
- a public-release scanner that fails if local identifiers, absolute user paths, or secret-looking values leak into the repo

Install it into another repo:

```bash
npm run enterprise:install -- --target /path/to/your-repo --codex-home ~/.codex
```

The installer reads the target repo's stack from files such as `package.json`,
lockfiles, workflow files, and deployment config, then writes:

- `.codex/enterprise-state/repo-profile.json`
- `.codex/enterprise-state/repo-traps.json`
- `.codex/repo-skills/<repo-slug>-enterprise-*/SKILL.md`
- `.codex/repo-skills/<repo-slug>-enterprise-manifest.json`

Validate the public kit:

```bash
npm run enterprise:validate
npm run enterprise:evals
npm run mcp:test
npm run mcp:audit
npm run public:sanitize
npm test
```

The important difference from execution-only systems is that this setup does not
just teach an agent a workflow. It installs the retrieval, repo profile,
repo-local overlays, stage gates, proof language, and MCP context layer that let
the workflow become portable and repeatable across machines.

## Use this with Superpowers

If you want the shortest practical path, start here:

- [docs/guides/use-with-superpowers.md](docs/guides/use-with-superpowers.md)

And if you want a starter bundle dropped into another repo:

```bash
npm run superpowers:scaffold -- /path/to/your-target-repo
```

That creates a `.agentic-governance/` folder with:

- objective map
- wave state
- first packet
- evidence log
- blockers file
- Superpowers session prompt

## Try the repo

```bash
npm run governance:validate
npm run enterprise:validate
npm run enterprise:evals
npm run mcp:test
npm run mcp:audit
npm run public:sanitize
npm test
```

## Honest positioning

Good claim:

> Agentic Governance is a governance layer for existing agent workflows. It helps long-running work stay bounded, resumable, and evidence-backed.

Bad claim:

> Agentic Governance replaces execution tools or automatically solves governance by itself.

That would be false.

The value here is not magical execution.

The value is governed continuity.
