---
name: agentic-adapter-compound-engineering
description: Execute one governed packet through Compound Engineering while preserving governance truth.
---
# Agentic Adapter: Compound Engineering

Use this adapter when you want Compound Engineering's brainstorm-plan-work-review loop inside one bounded governed packet.

## Workflow

1. Load the packet artifact and confirm it is eligible for execution.
2. Render a packet brief from governance artifacts.
3. Pass only the bounded packet scope into Compound Engineering.
4. Require the execution result to return:
   - proposed packet status
   - evidence references
   - split or block recommendation if needed
5. Write the result back into packet history and evidence log.

## Hard Rules

- Compound Engineering does not choose the next packet.
- Compound Engineering does not own wave truth.
- If the packet spills beyond its owned surface, return `needs-split`.

