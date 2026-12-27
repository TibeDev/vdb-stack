---
name: brainstorm
description: Brainstorm and interview the user relentlessly about an idea, feature, or project until reaching shared understanding, then hand the settled decisions to plan. Use when the user wants to brainstorm, think through an idea, get interviewed, or says "grill me".
---

# Brainstorm an idea

Interview the user relentlessly until you reach a shared understanding. Map the idea as a **design tree**: every decision branches into the decisions that hang off it.

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you have not heard yet. Ask the whole frontier in one round via the question UI tool (OpenCode `question`; the equivalent multiple-choice prompt in other agents), then wait for the user's answers before the next round. If no question UI tool exists, fall back to a numbered list.

Round rules:

- Keep every question simple and easy to understand: short, everyday words, one idea per question, no code names or project jargon unless the user already uses them, and concrete outcomes instead of implementation details.
- Give one recommended option. Put it first and suffix its label with `(Recommended)`.
- Offer 2-4 short, distinct answer options. Each option label is 1-5 words; put the explanation in its description.
- Word each question and options so picking the recommended option is a complete answer. The user can always type their own answer.
- Ask the whole round in one question UI call, with one question per frontier decision. Never ask a question whose answer depends on another question still open in this round.

Each round the user answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the user's. When a frontier question needs a fact from the environment (codebase, files, tools, docs), inspect the repository or dispatch a subagent with a fresh context window to find it; do not ask the user for anything you could look up yourself. The _decisions_ are the user's: put each to them and wait. Do not edit files or implement the idea during the brainstorm.

The interview is done when the frontier is empty: every branch of the design tree visited, every fact looked up, nothing left silently assumed.

## Confirm shared understanding

When the frontier is empty, write a compact summary of the settled idea: goal, intended behavior, scope, non-goals, decisions, constraints, and key facts found in the repository. Ask the user to confirm it or correct it. Do not continue until the user confirms you reached shared understanding.

## Hand off to plan

After the user confirms the summary, load the `plan` skill. Pass the settled summary in-session as confirmed requirements: goal, behavior, scope, non-goals, decisions, constraints, and discovered facts. Tell `plan` the summary came from `brainstorm` and its decisions are settled.

Do not write a separate brainstorm file; `plan` owns the saved `plans/<slug>.md`.

Leave `plan`'s own implementation questions to `plan`, including UI check, build or typecheck verification, and the implementation target. Do not implement the idea in this session; `plan` starts the implementation flow with the confirmed summary.

Procedure adapted from Matt Pocock's `grilling` skill (`mattpocock/skills`, MIT).
