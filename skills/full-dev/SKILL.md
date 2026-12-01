---
name: full-dev
description: Mandatory development skill for every feature, project, coding, debugging, refactoring, configuration, and implementation task. Apply automatically without requiring the user to recall or invoke it.
---

# Full development workflow

This is the parent skill for all development work. Load and apply it automatically whenever the task involves building, changing, debugging, or maintaining software. Do not wait for the user to mention this skill.

## Dependencies

The companion skills are installed globally: `unslop`, `ultracave`, and `ponytail`. Do not re-check or reinstall them on every task. Check only when an invocation fails, then report the failure and stop.

## Task triage

Before the first edit, classify the task.

Small fix when all are true:
- One file or one small component.
- No new dependency.
- No API, schema, or data-model change.
- The expected result is clear.

If the task is a small fix and the current branch is `main`, `master`, `dev`, or `develop`, and the working tree is clean, create `fix/<slug>` from the current branch. If the tree is dirty or the current branch is not a development branch, stay on the current branch unless the user asks for a new one.

Ask before implementation when any are true:
- The cause is unclear.
- The task spans multiple subsystems.
- It changes an API, schema, data model, or dependency.
- It involves security, performance, or a migration.

Ask one question: plan first or direct fix. If the user chooses plan, load `plan` and stop implementation.

## Startup

1. Confirm `ultracave` is active. It is the configured default. Invoke `/ultracave` only when the mode is not active.
2. Load the `build-and-stop` skill and follow its implementation and review workflow.
3. Load the `ponytail` skill at its maximum available level.
4. For a bug or a failed fix, load `bug-triage` before editing.
5. For commit, push, merge, or release, load `ship`.

## Token discipline

- Use `rg` or `grep` to find the file and line before reading.
- Read the smallest line range that answers the question.
- Do not re-read a file after an edit unless the edit failed.
- Run the project check once per task, not after every edit.
- Use `compress` when context passes about 60 percent.
- Do not fan out subagents for routine work. Ask before running `cavecrew-reviewer` for a review; use `cavecrew-investigator` for location.
- Do not paste a skill body into chat. Reference the skill by name.

## Verification scope

- You may run non-visual checks without asking: build, typecheck, lint, and unit tests.
- Do not run visual or runtime UI checks unless the user explicitly asks in the current task. This includes dev servers, `tauri dev`, `npm run check:ui`, browser automation (Playwright, Puppeteer), screenshots, and manual UI walkthroughs.
- Visual bugs are the user's job. Fix the code and stop; do not start a server or rebuild to look at the result.
- If the only way to verify a change is visual, say so and hand it to the user instead of running it.

## Code rules

- Do not add comments to source code, configuration, tests, or scripts. Add comments only when the user explicitly requests them or a required file format cannot work without them.
- Do not add documentation or explanatory prose that the user did not request.
- Follow the project's existing conventions unless the user specifies otherwise.
- Do not silently skip a required skill or tool. State when a required capability is unavailable.

## Persistence

This skill is required for every development task, including later feature additions, modifications, and follow-up work in the same project. Load it from its description without a reminder.
