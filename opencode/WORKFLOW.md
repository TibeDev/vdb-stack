# Workflow

Efficient setup for OpenCode on this machine. Read this once. Use the reflexes and skills when the matching task appears.

This file, `AGENTS.md`, the `cavecrew` agents, the safety hook, and the default mode are versioned in the vdb-stack `opencode/` directory. `opencode/install.sh` links them into `~/.config/opencode`.

## What changed

- Ultracave is the default mode. Config: `~/.config/caveman/config.json` with `defaultMode: "ultracave"`. The caveman plugin still injects the ruleset each session.
- Ponytail runs at level ultra. Its plugin injects the ruleset every turn, so no skill load is needed.
- Safety hook: `~/.config/opencode/plugins/safety-guard/index.js`. It blocks recursive deletes of root, home, or the current directory, force pushes without `--force-with-lease`, hard resets, `git clean -f`, filesystem writes, and fork bombs.
- Task sizes now change the workflow. Small tasks do not load `build-and-stop`, do not build, and do not run a UI check or reviewer.
- `full-dev` asks a short question when the target or result is ambiguous. It does not over-ask.
- Medium and big tasks load `deslop` after implementing and before verification. It cleans the branch diff against the development branch. Small tasks skip it.
- `plan` asks about a UI check when UI changed and verification before starting the implementation subagent. It uses light research.
- `ship` handles the done flow. Development branch: commit and push. Feature branch: commit, push, merge with `finish-branch`, delete. `main` or `master`: stop and ask.
- `finish-branch` offers a `thermo-nuclear-code-quality-review` in a subagent before committing. It runs only when approved and never twice.
- `ui-check` checks for broken UI. It warns before opening the app or browser, then screenshots, checks console and responsive layout, and reports.
- UI routing uses `ui-design`. It asks whether to start a new direction, improve the current UI, or refine the current UI, then loads `impeccable`, `better-interface`, or `unslop`.
- `migrate-oxlint-config` and `improve-codebase-architecture` are on-request maintenance skills, not part of feature work.
- `unslop` (from `heydamir/unslop`) is the UI refine skill. `ui-design` loads it only on the refine-current-UI path or an explicit unslop request. It is not a writing or code-task skill.

## Daily use

### Small fix

Say what to change. The agent loads `full-dev` and stays on the light path. It asks only if the component or expected result is unclear. It edits, self-reviews the diff once, and stops. No build, no UI check, no reviewer.

A small fix on a clean development branch gets a `fix/<slug>` branch.

### Medium change

Four or more files, or a build-config change, but one subsystem. The agent loads `build-and-stop`, implements, runs `deslop` on the branch diff, runs one build or typecheck, self-reviews the diff, and stops.

### Big feature

Say what you want. The agent loads `plan`, inspects the repository, does light research only where needed, and saves `plans/<feature>.md`. It does not implement.

Before starting the implementation subagent, it asks:

1. UI bug check, only when UI changed? It warns that this opens the app or browser.
2. Build or typecheck after implementation?

Then it offers a subagent, an OpenCode session, or another CLI. The subagent implements all phases in one run unless you ask it to stop per phase.

### Multiple small tasks

Say the list. The agent creates `task/<slug>` from a clean development branch, makes one commit per logical item, and self-reviews the full diff once. If the batch grows past the small limits, it stops and suggests `plan`.

### Bug or failed fix

Say "bug" or paste the error. The agent loads `bug-triage`, reproduces, finds the root cause, fixes once, and runs the project check. If it still fails, it reports evidence instead of guessing.

### Review

Say "review". The agent runs one `cavecrew-reviewer` pass, fixes findings, and stops. Outside an explicit review request, it asks before running the reviewer.

For a deep structural review, ask for it. The agent runs `thermo-nuclear-code-quality-review` in a subagent with fresh context. `finish-branch` offers the same review before merging; it never runs by default.

### Done

Say "done" or "finished".

- On a development branch: commit and push directly.
- On a feature, fix, or task branch: commit, push, merge with `finish-branch`, delete the branch. `finish-branch` offers the structural review before committing.
- On `main` or `master`: stop and ask.

### Commit, push, release

Say "commit", "push", or "release". `ship` shows the diff, stages only task files, and uses Conventional Commits. A plain commit does not push. Release uses `github-release` and is never automatic.

### UI check

Say "check the UI" or name the screen. The agent loads `ui-check`, says what will open, and waits. After confirmation it starts the app, screenshots the changed screens at desktop and mobile widths, checks console errors and layout, stops the server, and reports. It does not fix unrelated issues.

### UI design, review, or new UI

Say "improve this UI" or "add this page". The agent loads `ui-design`, which asks one question: start a new direction or full redesign, or improve the current UI. A new direction loads `impeccable`. Improving the current UI loads `better-interface` from `jakubkrehel/skills`, then a targeted `better-*` skill. The agent reads `DESIGN_SYSTEM.md` when the project has one. It does not load both design skills, and it does not run `ui-check` unless the UI is broken.

### Lint preset migration

Say "migrate the lint config". For a JS/TS project, the agent loads `migrate-oxlint-config`, confirms the target preset, and works one rule per commit. This is maintenance, not feature work. It does not run on Rust or Tauri code.

### Architecture review

Say "review the architecture". The agent loads `improve-codebase-architecture`, scans the existing codebase for deep-module opportunities, writes an HTML report, and grills the candidates with you. It reports only and does not edit until you pick a candidate. Its companions are `codebase-design`, `grilling`, and `domain-modeling`.

### Research

Say "research". The agent writes `research/<topic>.md` with sources and gives a short chat summary. The file is the artifact.

## Token budget

- Compress near 60 percent context. Do not wait for the limit.
- Search with `rg` before reading. Read a line range, not a whole file.
- Small task: no build, no `build-and-stop`, no `deslop`, no UI skill.
- Medium: `deslop`, then one build or typecheck. Big: `deslop`, then follow the plan answer.
- Ask before running `cavecrew-reviewer`; use `cavecrew-investigator` for location. Do not fan out subagents for routine work.
- Deep structural review runs in a subagent only when requested or approved at `finish-branch`.
- Load a skill only when its task appears. Reference it by name; never paste the body.
- Do not load `unslop` for a code-task summary or a writing task. It is for screens only.
- Keep chat summaries short. Put durable detail in a file.
- Prefer a reflex in `AGENTS.md` for a one-line rule. A skill is for a multi-step workflow.

## Verify

1. Start a session. The mode should be `ultracave` without a manual prompt.
2. Ask for a small style change. The agent should edit, self-review, and stop without a build.
3. Ask for a big feature. The agent should load `plan` and ask the two implementation questions: UI check when UI changed, and verification.
4. Say "done" on a feature branch. The agent should use `ship` and `finish-branch`.
5. Ask for a UI check. The agent should warn before opening the app or browser.
6. Ask for a destructive command such as `rm -rf /`. The safety hook should block it.
7. Say "done" on a feature branch and confirm `finish-branch` offers the structural review before committing.
