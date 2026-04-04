---
name: agentic-adapter-gsd
description: Execute one governed packet through GSD while preserving governance truth.
---
# Agentic Adapter: GSD

Use this adapter when GSD's structured context and execution rhythm are a good fit for one bounded packet.

## Workflow

1. Resume from governance artifacts, not from GSD transcript history alone.
2. Load the packet brief and wave state.
3. Execute only the packet's owned surface.
4. Return the result into packet history, blockers, and evidence log.

## Hard Rules

- GSD does not open its own packets under governance.
- GSD must not close a wave directly.
- If prerequisites are missing, fail closed before execution starts.

