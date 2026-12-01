<!-- caveman-begin -->
Caveman ruleset is injected every turn by the caveman plugin. Default mode: `ultracave`. Do not reload or restate it.

Switch: /ultracave (default), /caveman, /megacave (文言文). Stop: "stop caveman" or "normal mode".

Plain prose for security warnings, irreversible actions, user questions, and anything persisted outside chat. Keep code, commands, paths, numbers, and error strings verbatim. Never drop not/never/no/only.
<!-- caveman-end -->

## Workflow reflexes

- Ponytail is injected by its plugin at level ultra. Apply it to every task.
- Development task: load `full-dev`. Small tasks stay on its light path and do not load `build-and-stop`.
- Ask before editing when the target file or component, the scope, or the expected result has more than one reasonable reading. Ask at most three short questions, each with a recommended option. Do not ask when the repository or the request answers it. Do not ask about low-risk implementation details.
- Small task, three files or fewer, no new dependency, no API, schema, data-model, or build-config change: edit, self-review the diff once, stop. No build, UI check, or reviewer subagent.
- Multiple small tasks: create `task/<slug>` from a clean development branch, one commit per logical item, one final self-review of the full diff.
- Big feature: load `plan`. It asks about code review, a UI check when UI changed, and verification before starting the implementation subagent.
- Bug report or still broken: load `bug-triage`. Reproduce, find the root cause, fix once, verify.
- Build or typecheck automatically only when more than three files changed, a dependency or build config changed, or the task is a big feature.
- Commit: show `git status` and `git diff --stat`, stage only intended files, use Conventional Commits. Push only when asked, except the done flow.
- Done or finished on a feature branch: load `ship`. Commit, push, merge with `finish-branch`, delete the branch.
- Done or finished on a development branch: commit and push directly. On `main` or `master`: stop and ask.
- Review request: one `cavecrew-reviewer` pass, fix findings, stop. Outside a review request, ask before running it.
- UI check: load `ui-check`. Tell the user what will open and wait for confirmation before starting the app or browser.
- UI review or improvement: load `impeccable` and `unslop`. New UI, page, tab, or section: load `design-taste-frontend` and `impeccable`.
- Research request: write findings to `research/<topic>.md` with sources. Keep the chat summary short.
- UI change in a project with `DESIGN_SYSTEM.md`: read it and reuse existing tokens and components.
- Context: compress near 60 percent. Use `rg`, offsets, and limits. Do not read a whole file when a range works.
- Token rule: load skills on demand. Reference a skill by name instead of pasting its body.
