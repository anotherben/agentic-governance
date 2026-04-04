# Agentic Governance

Governance layer for existing agent workflows and execution tools.

Agentic Governance is for work that is too big, too stateful, or too long-running to trust to transcript momentum alone.

It does not try to replace `Superpowers`, `Compound Engineering`, `GSD`, or `Ralph`.

It sits above them.

It gives them a governed operating layer so a whole program can stay:

- bounded
- resumable
- evidence-backed
- honest about what is done and what is not

The core idea comes from the AIIMS governance model: treat context rot as a control problem before treating it as a memory problem.

## FAQ: Is AIIMS Already Baked Into Enterprise Skills?

No, not yet.

In helpdesk today, the `enterprise` skills are still mainly a delivery pipeline.

They help with the next piece of work:

- understand the task
- plan it
- build it
- review it
- verify it

AIIMS is a different layer.

It is governance over execution tools, not a replacement for them.

In practical terms:

- enterprise helps you do the next piece of work well
- AIIMS helps a whole program not lose the plot across sessions

Also important:

- there are effectively no AIIMS mentions baked into the helpdesk enterprise skill family today
- helpdesk has separate repo-local AIIMS skills and separate AIIMS runtime commands
- Agentic Governance is the portable public framing of that AIIMS governance model

If you want the simple version with examples, read:

- [docs/for-humans/aiims-vs-enterprise-for-vibe-coders.md](docs/for-humans/aiims-vs-enterprise-for-vibe-coders.md)

## Proof, In Plain English

We ran a real multi-session benchmark with the actual `Superpowers` plugin in two branches:

- `Superpowers` alone
- `Superpowers` under Agentic Governance

Both branches got through the early waves.

Then a later fresh session on the plain `Superpowers` branch reset the branch back to the Wave 1 commit. Earlier verified work from later waves was gone, while newer workflow artifacts still existed. The repo was no longer telling one coherent truth about what had happened.

The governed branch did not do that. It kept its wave state, packet state, locked contracts, and evidence trail intact across fresh sessions, and it stayed green under fresh verification.

That is the practical proof:

- Agentic Governance did not make the executor “smarter”
- it made the work much harder to lose

More detail:

- founder-style explanation: [docs/proof/founder-style-proof.md](docs/proof/founder-style-proof.md)
- white-paper explanation: [docs/proof/white-paper-proof.md](docs/proof/white-paper-proof.md)
- shorter two-wave benchmark note: [docs/examples/superpowers-ab-test.md](docs/examples/superpowers-ab-test.md)

## The Problem

Most agent workflows are strong at helping one agent do the next piece of work well.

They are usually much weaker at helping a whole messy program stay under control across:

- multiple sessions
- multiple agents
- changing priorities
- blockers and retries
- partial progress
- stop and resume boundaries

This is where context rot shows up.

Context rot is not just “the model forgot a detail.”

In practice it looks more like:

- scope slowly widening without anyone deciding to widen it
- one task blending into adjacent tasks
- a later session continuing from a stale narrative instead of fresh truth
- blockers being re-explained differently every time
- “done” meaning “someone thinks it’s done” instead of “the artifacts say it is done”

Bigger context windows, better summaries, and retrieval all help.

But they still often leave one bad assumption in place:

that successful continuation depends on one actor carrying too much operational truth in memory.

Agentic Governance changes that assumption.

## The Core Idea: Mapping Over Memory

The system is built on one simple thesis:

> long-running agent work becomes more stable when continuation depends on reading the map, not remembering the whole story

That is why the project is centered on mapping.

The map is not just a summary document. It is a durable set of artifacts that define:

- what the program is trying to achieve
- what is currently eligible to work on
- what exact slice is owned right now
- what is blocked
- what evidence exists
- what can close honestly

This is the difference between:

- “keep working on auth”

and:

- “execute packet `pkt-auth-session-bootstrap` inside wave `wave-auth-bootstrap-001`, owning only `src/auth/session/bootstrap.ts` and its packet test, and return `needs-split` if billing or onboarding is required”

That second form is what keeps the program governable.

## Proof On One Page

Here is the shortest honest version of the benchmark result:

- In a real four-wave benchmark, plain `Superpowers` eventually lost continuity in a later fresh session.
- The failure was not just a stale note. The branch actually reset back to an earlier commit and lost previously verified later-wave work.
- The AIIMS-governed branch did not show the same failure. It preserved wave progression, packet ownership, and locked earlier contracts.
- Both could execute work locally.
- Only the governed run reliably preserved operational truth across repeated pauses and resumptions.

That is why this project exists.

## What Makes It Unique

Agentic Governance is not just another planning system.

It is also not just another contract system, task runner, or review checklist.

The interesting part is the combination:

- objective mapping
- packetized work addresses
- bounded waves
- typed blockers
- append-only evidence
- fail-closed closeout
- adapter-based execution under other tools

Plenty of systems help produce better work.

This system is specifically about preventing a whole long-running program from drifting into ambiguity.

That is why it is best understood as a governance layer.

## How It Works

The portable core uses five governance artifacts:

- `objective-map.json`
- `wave-state.json`
- `packets/<packet-id>.json`
- `evidence-log.json`
- `blockers.json`

These artifacts are not decoration. They are the source of truth.

### 1. Objective Map

`objective-map.json` defines current program truth:

- what the program is
- whether the mode is remediation or greenfield
- what objectives exist
- what invariants must hold
- which packets are eligible next
- which adapters are allowed

This is how the system avoids opening work from chat momentum alone.

### 2. Waves

`wave-state.json` is the bounded operational container.

A wave says:

- what batch is active
- how many packets may be open
- which adapter is being used
- whether human review is required before continuation

Only one wave may be active at a time.

That single rule does a lot of hidden work. It prevents infinite sprawl and forces intentional review boundaries.

### 3. Packets

Packets are the core primitive.

A packet is not just a task.

A packet is a governed work address with:

- exact owned surface
- forbidden adjacent surface
- prerequisites
- allowed adapters
- required evidence
- canonical statuses
- explicit split/block behavior

This is where the mapping idea really matters.

If a normal task says:

- “work on auth”

a packet says:

- “own only this exact slice, with this exact evidence, and stop if the boundary is no longer true”

That is the difference between decomposition and governance.

### 4. Evidence

`evidence-log.json` is append-only.

It records:

- wave opens
- packet transitions
- execution results
- verification results
- closeout attempts

That makes it possible to resume from artifacts instead of asking a later agent to reconstruct what happened from memory.

### 5. Blockers

`blockers.json` turns failure into routing state instead of narrative confusion.

Examples:

- dependency
- scope-spill
- verification-gap
- human-decision
- environment

This matters because a typed blocker can be resumed and reasoned about later without retelling the whole history.

## Why Packets Matter So Much

If there is one concept to understand in this repo, it is the packet.

Packets are the answer to a subtle but common failure mode:

an agent starts with one task, discovers related work nearby, and keeps going because the adjacent work feels “basically part of the same thing.”

That is exactly how scope rot starts.

A packet exists to make that failure mode visible and governable.

When packet boundaries stop being true, the correct answer is not:

- “keep going while I’m here”

The correct answer is:

- `needs-split`, or
- `blocked`

That single discipline is a huge part of why the system stays stable.

## How It Relates To Existing Tools

Agentic Governance is designed to work with tools people already like.

### Superpowers

Superpowers is a natural fit because it gives strong local stage discipline:

- planning
- TDD
- review
- verification

Agentic Governance adds the layer above that:

- what packet opens
- what the packet owns
- what the packet may not touch
- when the wave stops
- what evidence closes the packet honestly

Superpowers helps execute the packet well.

Agentic Governance helps keep the whole program under control.

If you want the clearest proof of that difference, read the A/B example:

- [docs/examples/superpowers-ab-test.md](docs/examples/superpowers-ab-test.md)

It compares the same kind of work done:

- with Superpowers alone
- with Superpowers under Agentic Governance

The result is not “better coding” versus “worse coding.”

The result is “strong local execution with ambiguous program state” versus “strong local execution with governed state transitions.”

### Compound Engineering

Compound Engineering is also a strong fit because it already has a good workflow spine:

- brainstorm
- plan
- work
- review
- compound

That makes it a strong packet executor.

The relationship is:

- Agentic Governance chooses the packet
- Agentic Governance defines the boundary
- Compound Engineering executes inside the boundary
- Agentic Governance records the result

### Ralph

Ralph is useful as a bounded packet runner.

It becomes risky when the loop itself starts acting like the owner of scope.

That is why this project treats Ralph as a packet executor, not as a governance system.

## Comparison On One Page

The easiest way to understand this project is to compare it to the tools it is designed to govern.

| System | What it does best | Where it stops | What Agentic Governance adds |
|---|---|---|---|
| Superpowers | Strong local stage discipline: planning, TDD, review, verification. | Excellent inside one slice, weaker at keeping a whole long-running program under control across waves and fresh sessions. | Packet boundaries, wave control, blocker taxonomy, artifact-based resume, honest closeout. |
| Compound Engineering | Strong brainstorm-plan-work-review operating rhythm. | Good workflow engine, but not a full governance layer for program truth. | Objective map, exact packet ownership, evidence-backed state transitions, bounded continuation. |
| Ralph | Fast iterative execution loops. | Useful as an executor, risky as a de facto owner of scope. | Binds Ralph to one governed packet so loops stay safe and accountable. |

The short version is:

- Superpowers helps execute a packet well
- Compound Engineering helps execute a packet with a strong workflow spine
- Ralph helps grind through one bounded packet
- Agentic Governance keeps the whole program under control

That is the distinction.

## Superpowers A/B Test

The most concrete way to understand the project is to hold the executor constant and change only the governance layer.

That is what the Superpowers A/B example does:

- [docs/examples/superpowers-ab-test.md](docs/examples/superpowers-ab-test.md)

It uses the same style of work in two modes:

- `A`: Superpowers alone
- `B`: Superpowers under Agentic Governance

What the A/B test shows is:

- Superpowers by itself can still produce strong local work
- adjacent discovery can still blur into mixed program state
- governance turns that ambiguity into packet history, blockers, and an honest stop

That is the whole thesis of the project in one example.

## Why This Is Different From “Just Better Planning”

A plan says what should happen.

A contract says what one bounded implementation should do.

Agentic Governance answers the program-level questions those systems usually leave open:

- what is active right now
- what is eligible next
- what is blocked
- what must split
- what can close
- what can resume safely later

That is why this is a governance layer and not merely another planning convention.

## Repository Layout

- [docs/PROTOCOL.md](docs/PROTOCOL.md): artifact contract and adapter rules
- [docs/COMPARISON.md](docs/COMPARISON.md): positioning against existing workflow systems
- [docs/examples/compound-engineering-walkthrough.md](docs/examples/compound-engineering-walkthrough.md): first concrete adapter walkthrough
- [docs/examples/superpowers-ab-test.md](docs/examples/superpowers-ab-test.md): same tool, with and without governance
- [skills/](skills): portable governance and adapter skills
- [examples/](examples): concrete example governance bundles
- [templates/](templates): starter artifact shapes
- [scripts/](scripts): validator and packet-brief helper
- [tests/](tests): lightweight repo-level proof that the system is wired coherently

## Concrete Examples

The first real walkthrough uses Compound Engineering:

- [docs/examples/compound-engineering-walkthrough.md](docs/examples/compound-engineering-walkthrough.md)

It shows:

- a concrete objective map
- a real wave
- a real packet
- a real evidence log
- how Compound Engineering fits as the packet executor
- what must be written back into governance state afterward

That example exists to make the adapter relationship explicit rather than theoretical.

There is also a direct A/B proof for Superpowers:

- [docs/examples/superpowers-ab-test.md](docs/examples/superpowers-ab-test.md)

That example exists to show the same execution style with and without governance, so the value of the governance layer is visible in the artifacts rather than just argued in prose.

## Verify

```bash
npm run governance:validate
npm test
```

## Honest Positioning

Good claim:

> Agentic Governance is a governance layer for existing agent workflows. It keeps long-running work bounded, resumable, and evidence-backed while still letting teams use the execution systems they already trust.

Bad claim:

> Agentic Governance replaces all workflow tools or makes governance automatic.

That would be false.

The value here is not replacement.

The value is governed continuity.
