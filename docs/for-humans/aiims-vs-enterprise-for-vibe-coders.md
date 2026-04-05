# Is AIIMS Automatically Baked Into Enterprise-Style Skills?

Short answer: no, not yet.

In most setups today, enterprise-style skills are still mainly delivery pipelines.

They help an agent do the next piece of work well:

- understand the task
- plan it
- write code
- review it
- verify it

That is useful. But it is not the same thing as AIIMS.

## The Simple Distinction

Think of it like this:

- `Enterprise` helps with the next move.
- `AIIMS` helps the whole program not lose the plot.

Or even simpler:

- `Enterprise` is about doing the work.
- `AIIMS` is about governing the work.

That is why we say Agentic Governance sits above existing execution systems.

It does not replace them.

It governs them.

## So What Is Usually True Right Now?

Today, in most agent setups:

- the execution pipeline and the governance layer are separate
- there may be strong planning, build, review, and verify skills
- but whole-program governance still needs its own layer

So if you are asking, "Has my delivery pipeline already absorbed AIIMS?", the honest answer is usually still no.

They are separate layers today.

## Why This Matters

A lot of delivery systems are good at helping one session go well.

For example:

- plan the task
- write the code
- run tests
- do review

That is great for the next slice of work.

But long-running programs fail in a different way.

They fail when:

- a later session forgets what was really decided
- scope quietly grows
- one half-finished task gets mixed into another
- "done" means "I think so" instead of "the artifacts say so"

That is the problem AIIMS is trying to solve.

## A Concrete Example

Imagine you have 12 related tasks across many sessions.

`Enterprise` helps an agent execute task 7 cleanly.

`AIIMS` helps answer the bigger questions:

- why is task 7 open at all
- what exact slice does it own
- what is blocked
- what must wait
- what evidence says it can close
- what should open next

If you only have delivery skills, you can still do good local work.

But the whole program can still drift.

That is why governance matters.

## Why Keep Them Separate?

Because they do different jobs.

Blending them too early creates confusion.

If a delivery skill tries to also be the whole governance system, it becomes harder to understand what is:

- execution logic
- governance logic
- current truth
- wishful thinking

Keeping the layers separate makes the system easier to reason about.

## Where Agentic Governance Fits

`Agentic Governance` is the portable, public framing of the AIIMS governance model.

It is meant to sit above systems like:

- Enterprise
- Superpowers
- Compound Engineering
- other execution workflows

That means:

- your execution system still does the work
- Agentic Governance keeps the program bounded, resumable, and honest across sessions

## The Right Mental Model

Use this sentence if you want the plain-English version:

> Enterprise helps you do the next piece of work well. AIIMS helps a whole program stay coherent across many pieces of work and many sessions.

That is the difference.

## What We Are Claiming, And Not Claiming

We are claiming:

- AIIMS is another layer
- it is governance over existing execution tools
- it matters even if your delivery pipeline is already good

We are not claiming:

- that AIIMS is already baked into every enterprise-style pipeline
- that governance replaces execution systems
- that one good pipeline magically solves long-running program drift by itself

## Bottom Line

If you already like Enterprise or Superpowers-style delivery skills, keep them.

You still need something above them if you want a long-running program to stay stable across fresh sessions.

That "something above" is the job of AIIMS, publicly framed here as Agentic Governance.
