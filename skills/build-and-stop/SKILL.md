---
name: build-and-stop
description: Implementation and review sequence for medium and large development tasks. Verify once when the task warrants it, review once when asked, fix findings, and stop.
---

# Build and stop

This skill owns the implementation and review sequence for medium and big tasks. `full-dev` owns task triage and the small path. `bug-triage` owns diagnosis.

## Workflow

1. Read the request and the relevant code. Ask only when the target, scope, or result is ambiguous. Do not ask about details the repository answers.
2. Implement the requested change to completion.
3. Load `deslop` and clean the branch diff before verification. Use the development branch as the diff base, not `main`. Keep behavior unchanged.
4. Medium task: run the project build or typecheck once. Big task: follow the verification answer recorded by `plan`. Fix failures once. Do not run visual or runtime UI checks; follow the verification scope in `full-dev`.
5. Do not start `cavecrew-reviewer` unless the user asks. The deep structural review happens at `finish-branch` on approval, not here.
6. Fix findings from the one approved review.
7. Stop after one review cycle.

## Proportionality

- Small task: edit, self-review the diff, stop. No deslop, build, UI check, or reviewer.
- Medium task: deslop, build or typecheck once, self-review the diff, stop.
- Big task: deslop, then `plan` decides the UI check and verification. The structural review stays at `finish-branch`.
- A UI check always runs headless with no visible window and warns the user before starting the dev server or headless browser. Do not start it without confirmation.

## Triggers

- A bug or a failed fix goes to `bug-triage` before this workflow continues.
- A review request gets exactly one review pass.
- A request to commit, push, merge, release, or finish goes to `ship`.

## Final explanation

- Keep the completion explanation short. Use concise bullet points and include only material changes, checks, and unresolved limits.
- Reply under the active caveman ruleset. Do not load an extra style skill for a short completion summary.
