# Agentic Governance

Governance layer for existing agent workflows and execution tools.

Agentic Governance is designed to sit above the execution systems people already like. It does not try to replace `Compound Engineering`, `GSD`, `Superpowers`, or `Ralph`. It gives them a governed operating layer so long-running work can stay bounded, resumable, and evidence-backed across sessions and fresh agents.

The core idea comes from the AIIMS governance model: treat context rot as a control problem before treating it as a memory problem.

## What It Solves

Most agent workflows are good at:

- brainstorming
- planning
- building
- reviewing one bounded slice

They are weaker at:

- keeping a multi-wave program under control
- resuming from durable artifacts instead of transcript memory
- preventing packet scope from widening silently
- tracking blockers as durable operational state
- failing closed when evidence is incomplete

Agentic Governance adds those controls.

## How It Works

The portable core uses five governance artifacts:

- `objective-map.json`
- `wave-state.json`
- `packets/<packet-id>.json`
- `evidence-log.json`
- `blockers.json`

These artifacts are the source of truth. Adapters can execute work, but they do not own program truth.

## Included Adapters

- Compound Engineering
- GSD
- Superpowers
- Ralph as a bounded packet runner

## Repo Layout

- [docs/PROTOCOL.md](docs/PROTOCOL.md)
- [docs/COMPARISON.md](docs/COMPARISON.md)
- [docs/examples/compound-engineering-walkthrough.md](docs/examples/compound-engineering-walkthrough.md)
- [skills/](skills)
- [examples/](examples)
- [templates/](templates)
- [scripts/](scripts)
- [tests/](tests)

## Verify

```bash
npm run governance:validate
npm test
```

## Positioning

Good claim:

> Agentic Governance is a governance layer for existing agent workflows. It keeps long-running work bounded, resumable, and evidence-backed while still letting teams use the execution systems they already trust.

Bad claim:

> Agentic Governance replaces all workflow tools.

That would be false. Its value is governance, not replacement.

## First Example

Start with the first real adapter walkthrough at [docs/examples/compound-engineering-walkthrough.md](docs/examples/compound-engineering-walkthrough.md).

It shows:

- a concrete governed packet
- the example governance artifacts
- how Compound Engineering fits as the packet executor
- what must be written back into evidence and wave state
