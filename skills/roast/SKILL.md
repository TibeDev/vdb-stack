---
name: roast
description: Review code, a diff, a branch, a PR, a file, a module, or the codebase architecture, picking the right review skill for what the user wants checked. Use when the user says "review", "code review", "roast my code", "audit this", or asks to check changes.
---

# Review code

Pick the right review before running one. Do not run every review or dump the whole codebase into one pass.

## 1. Find the scope

Inspect the git state first: current branch, local development branch (`dev-branch`, `develop-branch`, `dev`, `develop`), uncommitted changes, and recent commits. Use what you find only to suggest a default target.

Ask the user what they want checked through the agent's native structured question UI, or plain numbered questions with a recommended answer if no UI exists. Ask at most three short questions. Skip a question the user already answered or the repository makes obvious. Every question must allow "you choose" or "I don't know".

1. **Target**: uncommitted changes, current branch against the development branch, named files or a module, or the whole repo and a subsystem? Recommend uncommitted changes when the tree is dirty, otherwise the branch diff or the named target.
2. **Focus**: bugs and behavior, maintainability and structure, architecture and design, or a general pass? Recommend bugs for a diff and architecture for the whole codebase.
3. **Depth**: quick pass or deep review? Recommend quick for a small diff, deep for a branch or subsystem.

## 2. Route to the right skill

| Target | Focus | Use |
| --- | --- | --- |
| Uncommitted diff, branch, PR, or named files | Bugs, risks, regressions, security, quick pass | `cavecrew-reviewer` subagent once on the target. Give it the exact diff, branch range, or file paths. |
| Branch, PR, or subsystem diff | Deep maintainability, structure, abstraction quality | `thermo-nuclear-code-quality-review` in a subagent with fresh context on the branch diff against the development branch. |
| Whole repo or subsystem | Architecture, deepening opportunities, refactoring candidates | `improve-codebase-architecture`. Load `codebase-design` when naming modules, interfaces, and seams. |
| Whole repo or subsystem | Bugs, risks, security, or general pass | `cavecrew-reviewer` on the repo. Split large repos by subsystem or directory per pass; use `cavecrew-investigator` to map areas first. |
| A module interface or seam question | Design choices | `codebase-design`. |
| Diff cleanup wanted, not findings | Simplify the diff before verification | `deslop`. |

Several skills carry `disable-model-invocation: true`. Invoke them from a subagent. If the host blocks the invocation, the subagent reads the skill's `SKILL.md` directly and follows it.

## 3. Run and report

- Follow the chosen skill's process and output format. Do not mix reviews unless the user asks.
- Review only. Present findings with file and line, the problem, and the fix. Do not edit files unless the user asked for cleanup or approves fixes.
- After reporting, offer to fix approved findings or move on to a deeper review. Stop after the approved fixes.
- If the user declines a review or scope, do nothing.
