# Superpowers A/B Test

This example compares the same tool on the same kind of work in two different operating modes:

- `A`: Superpowers by itself
- `B`: Superpowers under Agentic Governance

The point is not to prove that Superpowers is weak.

The point is to show that strong local execution discipline and whole-program governance are different things.

## Scenario

The team is building the first-login experience for a greenfield app.

The natural work area includes:

- auth session bootstrap
- welcome notification hooks
- billing bootstrap for newly activated accounts

That is exactly the kind of situation where a good executor can still drift into adjacent work if the governing boundary is not explicit.

## A: Superpowers Without Governance

The non-governed example lives here:

- [examples/superpowers-ab/without-governance/superpowers-run.json](../../examples/superpowers-ab/without-governance/superpowers-run.json)

In this version:

- the operator gives Superpowers a sensible task
- Superpowers applies strong local discipline
- the work starts in `auth`
- adjacent work is discovered in `notifications` and `billing`

That is a realistic outcome. Nothing about it is sloppy.

The problem is that the resulting state is still ambiguous at the program level.

The run leaves behind:

- a branch with mixed-scope changes
- a status that is only approximately true
- a transcript-shaped resume surface
- open program questions that are not promoted into canonical state

So the local execution may be good, but the whole program is still relying on interpretation.

## B: Superpowers Under Agentic Governance

The governed example lives here:

- [examples/superpowers-ab/with-governance/objective-map.json](../../examples/superpowers-ab/with-governance/objective-map.json)
- [examples/superpowers-ab/with-governance/wave-state.json](../../examples/superpowers-ab/with-governance/wave-state.json)
- [examples/superpowers-ab/with-governance/packets/pkt-auth-session-bootstrap.json](../../examples/superpowers-ab/with-governance/packets/pkt-auth-session-bootstrap.json)
- [examples/superpowers-ab/with-governance/evidence-log.json](../../examples/superpowers-ab/with-governance/evidence-log.json)
- [examples/superpowers-ab/with-governance/blockers.json](../../examples/superpowers-ab/with-governance/blockers.json)

In this version:

- Agentic Governance selects one packet
- the packet owns only the auth bootstrap slice
- `superpowers` is allowed as the executor
- adjacent notification and billing work is discovered during execution
- the packet does not silently widen
- the spill is written back as canonical state

That changes the outcome completely.

Instead of “mostly done, plus some related changes and a TODO,” the program gets:

- one exact packet history
- one typed blocker
- one clear `needs-split` result
- one wave that can stop honestly
- one artifact-based resume surface for the next session

## What Changed Between A and B

The tool did not change.

The engineering discipline inside the slice did not need to change.

The thing that changed was the control plane around the work.

| Dimension | Superpowers Alone | Superpowers Under Agentic Governance |
|---|---|---|
| Planning and TDD discipline | Strong | Strong |
| Scope boundary | Implied by the current task | Explicit in the packet |
| Adjacent discovery | Tempting to keep going | Must become `needs-split` or `blocked` |
| Resume surface | Transcript, branch diff, notes | Objective map, wave state, packet, evidence, blockers |
| Program truth | Interpreted | Artifact-backed |
| Stop condition | Social | Fail-closed |

## Why This Matters

Without governance, a strong executor can still leave the program in a state that feels understandable only if the same person, or the same long transcript, is still around.

With governance, a fresh agent can resume from artifacts and immediately know:

- what was actually owned
- what happened
- why the packet stopped
- what should open next

That is the value of Agentic Governance.

It does not replace Superpowers.

It makes Superpowers safer to use on work that will span waves, sessions, or people.

## The Honest Claim

Good claim:

> Superpowers gives strong local execution discipline. Agentic Governance adds the missing program controls that keep the same work bounded and resumable over time.

Bad claim:

> Superpowers is not good enough on its own.

That is not what this example shows.

It shows that local execution quality and whole-program governance are different layers, and mature teams often need both.
