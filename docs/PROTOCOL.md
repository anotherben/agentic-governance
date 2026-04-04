# Agentic Governance Protocol

This document defines the portable governance artifact contract and adapter responsibilities.

## Core Principle

The authoritative state of governed work lives in artifacts, not in transcript memory.

Every adapter must treat these artifacts as the source of truth:

- `objective-map.json`
- `wave-state.json`
- `packets/<packet-id>.json`
- `evidence-log.json`
- `blockers.json`

## Artifact Contract

### `objective-map.json`

Defines the current program truth:

- what the program is trying to accomplish
- whether the mode is remediation or greenfield
- which objectives exist
- which packets are eligible next
- which invariants must hold
- which adapters are allowed

### `wave-state.json`

Defines the active governance boundary:

- current wave id
- wave status
- packet cap
- selected packets
- active adapter
- whether human review is required before continuation

Only one wave can be `active` at a time.

### `packets/<packet-id>.json`

Defines a durable work address:

- exact owned surface
- forbidden adjacent surface
- prerequisites
- allowed adapters
- required evidence
- canonical status
- transition history

Packets are not generic tasks. They are governed units with explicit split and block behavior.

### `evidence-log.json`

Append-only log of:

- wave opens
- packet transitions
- adapter execution results
- verification outcomes
- closeout attempts

### `blockers.json`

Typed blocker registry for:

- dependency
- scope-spill
- verification-gap
- human-decision
- environment

## Canonical Status Sets

### Packet statuses

- `queued`
- `ready`
- `active`
- `blocked`
- `needs-split`
- `verified`
- `closed`
- `abandoned`

### Wave statuses

- `draft`
- `active`
- `paused`
- `awaiting-review`
- `closed`
- `failed-closed`

## Adapter Interface

Every adapter must implement these behaviors conceptually, even if the underlying tool has different names:

1. `prepareMap`
2. `selectWave`
3. `openPackets`
4. `executePacket`
5. `reportResult`
6. `closeWave`
7. `resumeFromArtifacts`

## Hard Rules

Adapters must fail closed when:

- no valid objective map exists
- no valid active wave exists
- a packet is missing
- a packet status is not eligible for execution
- the execution tries to widen beyond the owned surface

Adapters must never:

- invent state from chat if artifacts disagree
- silently widen packet scope
- close a wave while packets remain non-terminal
- treat transcript summary as stronger than artifact truth

## Model Heritage

This protocol is rooted in the AIIMS governance model. Publicly, the project is presented as Agentic Governance because the repo is meant to be a portable governance layer for many execution systems, not just one branded workflow family.

