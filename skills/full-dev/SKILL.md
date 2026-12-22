---
name: full-dev
description: Mandatory development workflow for every feature, project, coding, debugging, refactoring, configuration, and implementation task. Apply automatically without requiring the user to recall or invoke it.
---

# Full development workflow

This is the parent skill for all development work. Load and apply it automatically whenever the task involves building, changing, debugging, or maintaining software. Do not wait for the user to mention this skill.

## Task triage

Before the first edit, classify the task. Ask before editing when the target file or component, the scope, or the expected result has more than one reasonable reading. Ask at most three short questions, each with a recommended option. Do not ask when the repository or the request already answers it. Do not ask about low-risk implementation details you can decide.

Small task when all are true:

- Three files or fewer.
- No new dependency.
- No API, schema, data-model, or build-config change.
- The expected result is clear.

Small path: edit, self-review the diff once, stop. Do not load `build-and-stop`, run a build, run a UI check, or start a reviewer subagent.

Medium task when the task spans four or more files or changes a build config, but stays in one subsystem and does not change an API, schema, or data model. Implement through `build-and-stop`, which runs `deslop` before the build, runs the project build or typecheck once, self-reviews the diff, and stops.

Big task when any are true:

- New feature.
- Multiple subsystems.
- API, schema, data-model, dependency, security, or migration change.
- The expected result is still unclear after one round of questions.

Big path: load `plan` and do not implement.

Small fix on a clean development branch: create `fix/<slug>` before editing. Dirty tree or another branch: stay put unless the user asks for a branch.

Multiple small tasks: create `task/<slug>` from a clean development branch. If the tree is dirty or the current branch is not a development branch, ask before branching. Make one commit per logical item. Self-review the full diff once at the end. If the batch grows past the small limits, stop and suggest `plan`.

Multi-task worktrees come from `plan`: each task has its own branch and linked worktree, and only the worktree-aware `finish-branch` flow merges or removes them.

## Startup

1. Ultracave is the configured default and the caveman plugin re-asserts it. Do not re-check it or reload its skill. If a message starts with the mode off, invoke `/ultracave` once.
2. Load `build-and-stop` for medium and big tasks only. Small tasks follow the small path above.
3. Ponytail is already injected. Do not load its skill.
4. For a bug or a failed fix, load `bug-triage` before editing.
5. For a big feature, load `plan` and stop implementation.
6. For commit, push, merge, release, or a finished task, load `ship`. Feature branches in linked worktrees finish through the same worktree-aware `finish-branch` flow.
7. Route UI work:
   - UI check: load `ui-check`. It verifies the UI is not broken in a headless browser and warns before starting the dev server or headless browser.
   - Read `DESIGN_SYSTEM.md` when the project has one and reuse its tokens and components.

## Token discipline

- Use `rg` or `grep` to find the file and line before reading.
- Read the smallest line range that answers the question.
- Do not re-read a file after an edit unless the edit failed.
- Run the project check once per task, not after every edit.
- Do not load `build-and-stop`, `plan`, or a UI skill for a small task that does not need it.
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
