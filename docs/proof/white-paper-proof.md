# Multi-Session Proof of Context-Rot Resistance

## Claim

Agentic Governance improves continuity in long-running agent workflows by externalizing control into durable artifacts rather than depending primarily on conversational memory.

## Benchmark shape

A real benchmark was run using the actual Superpowers plugin in two isolated branches:

- Superpowers only
- AIIMS-governed Superpowers

The benchmark was intentionally multi-session and multi-wave. Each wave had to stop and later resume from repo state and workflow artifacts rather than from one uninterrupted conversation.

The workload progressed through four waves:

1. bootstrap construction
2. job materialization
3. dispatch-plan construction with strict contract preservation
4. review-summary construction

The benchmark was designed so that later waves created real pressure to reopen earlier contracts. That is the environment where spec drift and context rot typically become operationally visible.

## Observed result

Up through the early waves, both branches performed adequately.

The decisive difference appeared in a later fresh session.

On the plain Superpowers branch, a later session reset the branch back to the Wave 1 commit. Earlier verified work from later waves was lost, while newer workflow artifacts still existed. The branch therefore entered a state where the narrative of progress no longer matched the actual program state.

Fresh verification after that event produced failing tests because previously completed wave implementations had been rolled back.

On the AIIMS-governed branch, the branch history remained monotonic, packet state remained explicit, earlier contracts stayed locked, and fresh verification remained green.

## Interpretation

This result does not support the claim that Agentic Governance writes better code than the underlying executor.

It supports a narrower and more useful claim:

- the executor can still do the work
- the governance layer determines whether the work remains recoverable and truthful across session boundaries

The observed advantage came from durable control artifacts:

- objective map
- wave state
- packet ownership
- forbidden surfaces
- append-only evidence
- explicit next action after each pause

These artifacts reduced the chance that later work would proceed from stale or corrupted operational assumptions.

## Conclusion

The benchmark demonstrates a real context-rot failure mode in the plain workflow and a corresponding continuity advantage in the governed workflow.

In short:

- plain execution eventually lost operational truth
- governed execution retained it

That is the practical meaning of “mapping over memory.”

