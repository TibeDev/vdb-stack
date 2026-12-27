# Workflow

Efficient setup for OpenCode on this machine. Read this once. Use the reflexes and skills when the matching task appears.

This file, `AGENTS.md`, the `cavecrew` agents, the safety hook, and the default mode are versioned in the vdb-stack `opencode/` directory. `opencode/install.sh` links them into `~/.config/opencode`.

## What changed

- Ultracave is the default mode. Config: `~/.config/caveman/config.json` with `defaultMode: "ultracave"`. The caveman plugin still injects the ruleset each session.
- Ponytail runs at level ultra. Its plugin injects the ruleset every turn, so no skill load is needed.
- Safety hook: `~/.config/opencode/plugins/safety-guard/index.js`. It blocks recursive deletes of root, home, or the current directory, force pushes without `--force-with-lease`, hard resets, `git clean -f`, filesystem writes, and fork bombs.
- Task sizes now change the workflow. Small tasks do not load `build-and-stop`, do not build, and do not run a UI check or reviewer.
- `full-dev` asks a short question when the target or result is ambiguous. It does not over-ask.
- `brainstorm` interviews in frontier rounds through the question UI (short, plain-language questions with recommended options), looks up facts itself, confirms the settled summary, then hands it to `plan` in-session. `plan` skips clarification the summary answers.
- `smooth-brain` explains to a total beginner: zero assumed knowledge, plain words, defined terms, analogy, concrete example.
- `roast` asks what to check, then routes to `cavecrew-reviewer`, `thermo-nuclear-code-quality-review`, `improve-codebase-architecture`, or `codebase-design`.
- Medium and big tasks load `deslop` after implementing and before verification. It cleans the branch diff against the development branch. Small tasks skip it.
- `plan` asks about a UI check when UI changed and verification before starting the implementation subagent. It uses light research.
- `ship` handles the done flow. Development branch: commit and push. Feature, fix, task, or integration branch, including a linked worktree: commit, push, merge with `finish-branch` from the worktree holding the development branch, ask before removing the finished worktree, delete. `main` or `master`: stop and ask.
- `finish-branch` offers a `thermo-nuclear-code-quality-review` in a subagent before committing. It runs only when approved and never twice. It handles linked worktrees without checking out the development branch in a second worktree.
- `ui-check` checks for broken UI in a headless browser. It warns before starting the dev server or headless browser, then screenshots, checks console and responsive layout, and reports.
- `migrate-oxlint-config` and `improve-codebase-architecture` are on-request maintenance skills, not part of feature work.
- `unslop` (from `heydamir/unslop`) is an optional UI refine skill. It is not a writing or code-task skill.

## Daily use

### Small fix

Say what to change. The agent loads `full-dev` and stays on the light path. It asks only if the component or expected result is unclear. It edits, self-reviews the diff once, and stops. No build, no UI check, no reviewer.

A small fix on a clean development branch gets a `fix/<slug>` branch.

### Medium change

Four or more files, or a build-config change, but one subsystem. The agent loads `build-and-stop`, implements, runs `deslop` on the branch diff, runs one build or typecheck, self-reviews the diff, and stops.

### Big feature

Say what you want. The agent loads `plan`, inspects the repository, does light research only where needed, and saves `plans/<feature>.md`. It does not implement.

Before starting the implementation subagent, it asks:

1. UI bug check, only when UI changed? It warns that this starts the dev server and a headless browser with no visible window.
2. Build or typecheck after implementation?

Then it offers a subagent, an OpenCode session, or another CLI. The subagent implements all phases in one run unless you ask it to stop per phase.

For multiple independent tasks, `plan` creates one plan, branch, worktree, and subagent per task, then merges the task branches into an integration branch/worktree with a separate merge agent. It runs approved verification, asks before merging the integration branch into the development branch, and asks before removing worktrees.

### Brainstorm an idea

Say "brainstorm", "think through an idea", "interview me", or "grill me". The agent loads `brainstorm` and interviews you one frontier round at a time through the question UI. Each round asks every currently unblocked question in short, plain words, with a recommended option. The agent looks up facts in the repository or with a subagent instead of asking you.

When the frontier is empty, the agent shows the settled summary. After you confirm it, the agent loads `plan` and passes the summary in-session as confirmed requirements. `plan` skips clarification the summary answers, still inspects the repository, and still asks its implementation questions. No separate brainstorm file is saved; `plan` owns `plans/<slug>.md`.

### Plain explanation

Say "explain like I'm five", "ELI5", "dumb it down", "smooth brain", or "I don't understand". The agent loads `smooth-brain`: it answers in one plain sentence, defines every term, gives one everyday analogy and one concrete example, and ends with a short recap. It assumes zero prior knowledge and inspects the project when the question is about the project.

### Multiple small tasks

Say the list. The agent creates `task/<slug>` from a clean development branch, makes one commit per logical item, and self-reviews the full diff once. If the batch grows past the small limits, it stops and suggests `plan`.

### Bug or failed fix

Say "bug" or paste the error. The agent loads `bug-triage`, reproduces, finds the root cause, fixes once, and runs the project check. If it still fails, it reports evidence instead of guessing.

### Review

Say "review", "roast my code", or name a target. The agent loads `roast`, checks the git state, and asks what to check: target, focus, and depth. It then routes to the right review skill:

- Diff bugs, risks, regressions, security: one `cavecrew-reviewer` subagent pass.
- Deep maintainability of a branch diff: `thermo-nuclear-code-quality-review` in a fresh-context subagent.
- Whole codebase or subsystem architecture: `improve-codebase-architecture`.
- Module interface or seam design: `codebase-design`.
- Diff cleanup, not findings: `deslop`.

The agent presents findings first and edits only when the user asks for cleanup or approves fixes. Outside an explicit review request, it asks before running a review.

### Done

Say "done" or "finished".

- On a development branch: commit and push directly.
- On a feature, fix, task, or integration branch, including a branch in a linked worktree: commit, push, merge with `finish-branch`, ask before removing a finished worktree, delete the branch. `finish-branch` offers a review through `roast` before committing.
- On `main` or `master`: stop and ask.

### Commit, push, release

Say "commit", "push", or "release". `ship` shows the diff, stages only task files, and uses Conventional Commits. A plain commit does not push. Release uses `github-release` and is never automatic.

### UI check

Say "check the UI" or name the screen. The agent loads `ui-check`, says which dev server and headless browser commands will start with no visible window, and waits. After confirmation it starts them, screenshots the changed screens at desktop and mobile widths, checks console errors and layout, stops the server, and reports. It does not fix unrelated issues.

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
- `roast` picks one review route after asking target, focus, and depth; do not run several unless the user asks.
- Load a skill only when its task appears. Reference it by name; never paste the body.
- Keep chat summaries short. Put durable detail in a file.
- Prefer a reflex in `AGENTS.md` for a one-line rule. A skill is for a multi-step workflow.

## Verify

1. Start a session. The mode should be `ultracave` without a manual prompt.
2. Ask for a small style change. The agent should edit, self-review, and stop without a build.
3. Ask for a big feature. The agent should load `plan` and ask the two implementation questions: UI check when UI changed, and verification.
4. Say "done" on a feature branch. The agent should use `ship` and `finish-branch`; in a linked worktree it should merge from the development worktree and ask before removing the feature worktree.
5. Ask for a UI check. The agent should warn before starting the dev server or headless browser, and run it headless with no visible window.
6. Ask for a destructive command such as `rm -rf /`. The safety hook should block it.
7. Say "done" on a feature branch and confirm `finish-branch` offers a review through `roast` before committing and handles linked worktrees.
8. Say "review" and confirm `roast` asks target, focus, and depth, then picks one review route.
9. Say "explain like I'm five" and confirm `smooth-brain` answers with plain words, an analogy, and an example.
