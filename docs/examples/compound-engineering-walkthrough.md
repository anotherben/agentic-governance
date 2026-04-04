# Compound Engineering Walkthrough

This is the first real adapter walkthrough for Agentic Governance.

It shows how `Compound Engineering` fits inside a governed packet without becoming the owner of whole-program truth.

## What This Example Proves

This example demonstrates the core relationship:

- Agentic Governance owns the objective map
- Agentic Governance opens the wave
- Agentic Governance defines the packet boundary
- Compound Engineering executes one packet
- Agentic Governance records the result into evidence and packet history

That is the public mental model for the project.

## Example Bundle

The example governance bundle lives under:

- [examples/compound-engineering/objective-map.json](../../examples/compound-engineering/objective-map.json)
- [examples/compound-engineering/wave-state.json](../../examples/compound-engineering/wave-state.json)
- [examples/compound-engineering/packets/pkt-auth-session-bootstrap.json](../../examples/compound-engineering/packets/pkt-auth-session-bootstrap.json)
- [examples/compound-engineering/evidence-log.json](../../examples/compound-engineering/evidence-log.json)
- [examples/compound-engineering/blockers.json](../../examples/compound-engineering/blockers.json)

## Scenario

The program is a greenfield app. One early objective is to build `auth session bootstrap` as a bounded capability slice.

That objective is packetized into:

- one packet
- one owned surface
- one forbidden adjacent surface
- one evidence requirement set
- one allowed adapter list

In this example, `Compound Engineering` is allowed because the packet benefits from structured brainstorm-plan-work-review execution.

## Step 1: Read the Governance State

Before any adapter runs, the operator or controller reads:

- `objective-map.json`
- `wave-state.json`
- `packets/pkt-auth-session-bootstrap.json`

The key thing to notice is that the packet already defines:

- owned surface
- forbidden surface
- prerequisites
- allowed adapters
- required evidence

Compound Engineering does not invent those things. It receives them.

## Step 2: Render the Packet Brief

Use the helper:

```bash
node scripts/render-packet-brief.cjs examples/compound-engineering/packets/pkt-auth-session-bootstrap.json
```

That produces a bounded execution brief for the adapter.

The brief is the safe handoff surface. It is much smaller and more precise than handing the adapter a giant transcript.

## Step 3: Execute Through Compound Engineering

Inside the packet, Compound Engineering can do what it is good at:

- brainstorm edge cases
- refine the plan
- execute the work
- review the slice

But it must stay inside the packet boundary.

In this example:

- owned surface: `src/auth/session/bootstrap.ts` and its direct packet test
- forbidden surface: `src/billing`, `src/admin`, `src/notifications`

If execution discovers that it also needs to change onboarding or billing code, the result should not be “keep going.” The governed answer is:

- return `needs-split`, or
- return `blocked`

## Step 4: Write the Result Back

After the adapter completes, Agentic Governance updates:

- packet history
- packet status
- evidence log
- wave state if review is now required

The adapter reports a result. Governance owns the state transition.

## Example Outcome

In this example, the packet is marked `verified` and the evidence log records:

- `wave-opened`
- `packet-executed`
- `packet-verified`

That is enough to prove bounded execution happened correctly, but not enough to claim whole-program completion.

## Why This Matters

This is the key public distinction between Agentic Governance and execution systems:

- Compound Engineering helps execute the packet well
- Agentic Governance keeps the whole program under control

That is why the adapter model exists.
