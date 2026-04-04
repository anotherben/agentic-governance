---
name: agentic-ralph-runner
description: Run Ralph as a bounded packet executor inside governance.
---
# Agentic Ralph Runner

Use this adapter when you want Ralph's iterative loop inside one already-open packet.

## Workflow

1. Confirm there is an active wave and an eligible packet.
2. Render the packet brief.
3. Run Ralph only against the owned packet surface.
4. Stop Ralph at the first real boundary that requires split, block, or human review.
5. Record the result back into packet history and evidence log.

## Hard Rules

- Ralph does not choose packets.
- Ralph does not own the objective map.
- Ralph does not close waves.
- Ralph must stop if it encounters adjacent-scope spill or missing prerequisites.

