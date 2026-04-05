# How To Use Agentic Governance With Superpowers

This is the practical path.

If you already like Superpowers, you do not need to replace it.

You use Superpowers as the executor.

You use Agentic Governance as the control layer above it.

## The simple model

Superpowers helps you do the work well.

Agentic Governance helps the work stay bounded and resumable.

That means:

1. Agentic Governance decides what exact packet is open.
2. Superpowers executes inside that packet.
3. Agentic Governance records what happened and decides what can happen next.

## What you need

You need five governance artifacts:

- `.agentic-governance/objective-map.json`
- `.agentic-governance/wave-state.json`
- `.agentic-governance/packets/<packet-id>.json`
- `.agentic-governance/evidence-log.json`
- `.agentic-governance/blockers.json`

You do not have to create them by hand.

## Fastest way to start

From this repo, scaffold a starter bundle into the repo you want to govern:

```bash
cd /path/to/agentic-governance
npm run superpowers:scaffold -- /path/to/your-target-repo
```

That creates:

- `.agentic-governance/README.md`
- `.agentic-governance/objective-map.json`
- `.agentic-governance/wave-state.json`
- `.agentic-governance/packets/pkt-001.json`
- `.agentic-governance/evidence-log.json`
- `.agentic-governance/blockers.json`
- `.agentic-governance/superpowers-session-prompt.md`

## What to fill in before the first run

Open these files and replace the placeholders:

### `objective-map.json`

Set:

- what the program is
- where the source contract or spec lives
- what the first objective actually is

### `packets/pkt-001.json`

Set:

- the exact owned files
- the forbidden adjacent files
- the evidence needed to close the packet

This is the most important file.

If the packet is fuzzy, the run will drift.

## How to run Superpowers under governance

Once the bundle is filled in, point your Superpowers session at the prompt file:

```text
Read .agentic-governance/objective-map.json
Read .agentic-governance/wave-state.json
Read .agentic-governance/packets/pkt-001.json
Then follow .agentic-governance/superpowers-session-prompt.md
```

Or paste the prompt file directly into the session.

The key rule is simple:

Superpowers is allowed to execute the packet.

It is not allowed to silently redefine the packet.

## What “done” looks like

A good governed Superpowers run should leave behind:

- updated packet history
- updated evidence log
- a truthful packet status like `verified`, `blocked`, or `needs-split`

If scope leaked, the right result is not “mostly done.”

The right result is `needs-split`.

## What not to do

Do not:

- hand Superpowers a vague goal and hope the packet stays intact
- let adjacent work get absorbed because it feels related
- treat plan prose as the system of record
- skip the evidence log after the run

## Smallest usable workflow

1. Scaffold the bundle.
2. Replace the placeholders.
3. Open one packet only.
4. Run Superpowers inside that packet.
5. Update packet history and evidence.
6. Decide whether the next move is `close`, `blocked`, or `needs-split`.

That is enough to make the system real.

## Related files

- [README.md](../../README.md)
- [Superpowers A/B Test](../examples/superpowers-ab-test.md)
- [Protocol](../PROTOCOL.md)
