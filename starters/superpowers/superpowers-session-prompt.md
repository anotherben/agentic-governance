# Superpowers Session Prompt

You are executing under Agentic Governance.

Read these files first:

1. `.agentic-governance/objective-map.json`
2. `.agentic-governance/wave-state.json`
3. `.agentic-governance/packets/pkt-001.json`

Rules for this session:

- use Superpowers stages inside the active packet only
- do not widen the packet scope silently
- if you discover adjacent work, report `needs-split`
- if a prerequisite blocks the work, report `blocked`
- do not claim done unless the required evidence is real

Expected output from this run:

- proposed packet status
- updated packet history
- fresh evidence references
- clear note on whether the wave can close or must pause
