---
name: plan
description: Turn an idea for a feature or project, or a prompt with multiple independent tasks, into researched, technically grounded implementation plans, save one plan file per task under the project root plans directory, and optionally hand each task to its own subagent or separate coding agent in an isolated branch and worktree.
---

# Plan a feature or project

Use this skill when the user describes an idea, feature, product, or project and wants help determining feasibility, architecture, tools, technology choices, risks, and an implementation approach before coding.

Planning is the task. Do not begin implementing the feature in this skill.

## 1. Understand the request

When invoked from `brainstorm` with a settled summary, treat its decisions, scope, and non-goals as confirmed requirements. Do not re-ask what the summary already answers or reopen settled decisions. Still inspect the repository for implementation facts, architecture, conventions, and dependencies, and ask only about material gaps or conflicts the summary does not cover. The implementation questions in section 5 still apply.

1. Read the user's description and inspect the repository, existing architecture, conventions, dependencies, and relevant code before proposing a solution.
2. Separate confirmed requirements from assumptions.
3. Identify missing information that could materially change the architecture, scope, feasibility, or implementation.
4. If clarification is necessary, ask through the agent's native structured question UI, prompt tool, or popup. Do not put a list of questions in an ordinary assistant response when a structured question interface is available.
5. Ask focused questions in small groups. Every question must include an option equivalent to "I don't know" or "Choose for me". When the user selects it, investigate and recommend a reasonable answer.
6. Do not ask questions whose answers can be established by inspecting the repository or researching reliable sources. Make and label reasonable assumptions when a decision is low-risk.
7. If the current agent has no structured question/popup capability, state that limitation and use the least disruptive available clarification method. Do not pretend a popup was displayed.
8. Detect multiple independent tasks. Treat the request as multi-task when it asks for two or more separate outcomes that can be planned, implemented, and verified on their own, such as a list of unrelated features, fixes, or checks. Do not split the phases of one feature, or tasks that depend on each other or touch the same files or components. If proposed tasks overlap, group them into one task or sequence them. If the split is ambiguous and would change the plan files or branches, ask one structured question with a recommended option.
9. In multi-task mode, each task gets its own plan file in the main repository and its own implementation branch, worktree, and subagent. Do not put several independent tasks in one plan file.

## 2. Research and assess feasibility

Start with the repository. Research enough to make the plan actionable, but do not repeat general best practices or known patterns. Use current primary documentation only when the answer is not in the repository and the tool, API, framework, or service is unfamiliar or may have changed.

Cover the relevant items:

- Whether the requested outcome is feasible, and what cannot be achieved as described.
- Recommended architecture and how it fits the existing project.
- Recommended language, framework, libraries, services, infrastructure, and development tools.
- Alternatives and why the recommended choices are preferable.
- Required integrations, data flows, APIs, permissions, and external dependencies.
- Implementation stages and dependencies between them.
- Technical risks, edge cases, failure modes, security, privacy, performance, scalability, and operational costs where relevant.
- Testing strategy and measurable acceptance criteria.
- Open questions, assumptions, and decisions the user must make.

Do not add irrelevant sections just to fill a template. Distinguish verified facts from assumptions and recommendations. Cite external sources in the plan when research materially informs a technical decision.

In multi-task mode, research each task separately. Shared repository findings may be reused across tasks.

## 3. Produce the plan

The plan must be specific enough that another coding agent can implement it without having to rediscover the architecture or reinterpret the user's goal.

Include:

- Goal and intended user-visible behavior.
- Scope and explicit non-goals.
- Requirements and acceptance criteria.
- Current-project findings relevant to the change.
- Proposed architecture and technology choices, with reasons.
- Data model, interfaces, integrations, and important flows where applicable.
- Ordered implementation phases with concrete tasks.
- Risks, edge cases, and mitigations.
- Test and verification plan.
- Assumptions and unresolved decisions.

Do not implement the feature while writing the plan.

In multi-task mode, write one plan per task. Each plan covers only its task, and its non-goals name the areas owned by the other tasks. If two plans would edit the same files or depend on each other's changes, merge those tasks or mark them to run in sequence.

## 4. Save the plan

1. Create a `plans/` directory at the repository root if it does not exist.
2. Save the plan as a descriptive Markdown file, for example `plans/<feature-slug>.md`. In multi-task mode, save one file per task, for example `plans/<task-slug>.md`.
3. Do not overwrite an existing plan. Choose a distinct descriptive filename if the target already exists.
4. Confirm each file exists and contains the complete plan.
5. Write the plan in plain prose. Preserve technical precision, code identifiers, commands, and citations. Do not load a UI or style skill unless the user asks for one.
6. Do not install dependencies here.

## 5. Offer implementation with a subagent or a separate CLI session

After the plan or plans are saved, ask these questions through the agent's structured question UI. Ask once for the batch; if a task needs a different answer, record it per task. Ask them before the implementation choice, so the implementation prompt can include the answers.

1. Ask only when at least one task changes UI: do you want a UI bug check after implementation? State that the check starts the dev server and runs a headless browser with no visible window or focus change. Recommend yes only when the user wants visual verification.
2. Do you want the agent to run a build or typecheck after implementation? Recommend yes.

Do not ask the UI question when no task changes UI. Do not start a UI check without confirmation.

Build or typecheck means the project verification command. A project may include a static UI lint in that command, such as `npm run check:ui` in vdb-ide. That lint scans source files and does not start a dev server or headless browser. It is not the visual UI check. The UI question controls the visual check only.

Then ask whether the user wants another agent to implement it. Use the agent's structured question/prompt UI, not an ordinary conversational question when a popup is available.

Offer:
- Start a subagent in this session to implement it, when the harness supports subagents. Recommend this first. In multi-task mode, start one subagent per task.
- Start a new session using OpenCode, if its CLI is installed. In multi-task mode, start one session per task.
- Start a new session using another detected and supported coding-agent CLI. In multi-task mode, start one session per task.
- Do not start implementation yet.

Do not create an implementation branch or worktree during planning. Create them only after the user explicitly chooses to start implementation.

### Prepare the implementation branches and worktrees

Before starting any implementation agent, prepare a dedicated feature branch from the development branch:

1. Check the working tree and index. If there are uncommitted or untracked changes, stop and ask the user how to proceed. Never stash, discard, reset, clean, or silently include unrelated work. The plan files this skill just saved are not unrelated work; include or commit them only as the user directs.
2. Fetch the intended remote and inspect local and remote-tracking branches.
3. Prefer `dev-branch` as the base branch. If it does not exist, check `develop-branch`, `dev`, and `develop`. If exactly one candidate exists, use it. If multiple candidates exist, ask the user which development branch to base the feature on.
4. If none of those branches exists, ask the user to name the target development branch. Include an "I don't know" option in the structured question UI when available. Do not guess a branch name or use `main`/`master` as a substitute without explicit user direction.
5. Verify the selected base branch exists on the intended remote or locally and identify the correct remote. If it exists only remotely, use its remote-tracking ref as the branch point. Do not assume a remote name.
6. Derive a concise feature-branch name from the plan slug, for example `feature/<feature-slug>`. In multi-task mode, derive one per task slug. Check local and remote names for collisions. If a name is already in use, ask the user for another name or propose a distinct suffix; do not overwrite or reuse an existing branch.
7. Single task: create and check out the new feature branch directly from the latest fetched development branch tip. Do not create it from the current branch if that branch is not the selected development branch.
8. Multi-task: leave the main checkout on its current branch. For each task, create its own branch at the fetched development branch tip and its own git worktree outside the repository root, for example `../<repo-name>-<task-slug>`. Use the harness worktree tool when one exists; otherwise run `git worktree add <worktree-path> -b <branch> <base-ref>`. Use a unique path and do not overwrite an existing directory.
9. Verify that each new branch points to the selected development branch's fetched tip. Verify that the single-task working tree or each multi-task worktree is clean.
10. Record the absolute worktree path and current branch for every task. Subagents and terminals may inherit the planning session's working directory (the main checkout). Do not assume a spawned agent runs inside its worktree; every implementation prompt must set the working directory explicitly as described below.
11. If branch or worktree creation or verification fails, stop. Report which tasks have valid isolation and which do not. Do not launch implementation agents until every selected task has its own valid branch and worktree.

### Start a subagent

If the user chooses a subagent:

1. Confirm the harness exposes a subagent tool. If it does not, say so and offer the CLI option instead. Do not pretend a subagent started.
2. Use the implementation branch created and verified above. In multi-task mode, use each task's own branch and worktree.
3. Spawn one subagent per planned task, in parallel when the harness supports background subagents. Single task: spawn exactly one subagent for the repository root. Multi-task: spawn one subagent per task, with each prompt targeting that task's worktree root. Prefer a coding or implementation agent type when one exists; otherwise use the general agent. Each subagent starts with fresh context, so each prompt must be self-contained.
4. Each subagent prompt must include:
   - Single task: the repository root and the implementation branch. Multi-task: that task's worktree root, implementation branch, and the absolute path of the main repository so it can read its plan file.
   - Working directory rules: the subagent may inherit the planning session's directory, so it must not rely on its default working directory. In multi-task mode it must use the assigned worktree's absolute path for every file operation and set the worktree root as the working directory for every shell command (the harness `workdir` option or `cd <worktree-root> && ...`). Before changing anything, it must confirm `git -C <worktree-root> branch --show-current` equals its assigned branch and `git -C <worktree-root> status --short` is clean. It must never run git commands or edit files in the main checkout. In single-task mode it must confirm the repository root is on the implementation branch before changing anything.
   - The saved plan path, treated as the specification. In multi-task mode, give only that task's plan as its specification.
   - The user's answers about UI check and verification, including any per-task override.
   - An instruction to read and follow the `full-dev` skill before changing anything, with `/ultracave`, `ponytail` at maximum capability, and the `build-and-stop` workflow through `full-dev`.
   - An instruction to inspect the repository, follow existing conventions, and ask about material conflicts between the plan and the codebase.
   - An instruction to implement all phases in the saved plan. Do not stop after each phase unless the user asks.
   - An instruction to work only on the created branch, not to switch, merge, or push unless asked.
   - Multi-task isolation: work only inside the assigned worktree and task scope. Other tasks run in parallel. Do not edit another task's files, worktree, branch, or plan. If the task needs a shared file or conflicts with another task, stop and report the conflict instead of editing across scopes.
   - An instruction to verify with the project build, typecheck, or test command when the user approved it, and report the commands and results.
   - An instruction to warn the user before starting the dev server or headless browser when a UI check was approved.
   - A request to report what landed, any deviation from the plan, the verification results, and what remains.
5. Do not implement the feature in the planning session as a substitute for the subagent.
6. If the harness runs subagents in the background, report each subagent's label, session, branch, and worktree, then continue only with non-overlapping work or end the turn. Do not poll or wait for completion.
7. If any subagent fails to start, report the exact error and which tasks started. Offer the CLI option for tasks that did not start. Do not claim a failed task was started.

### Launch the implementation CLI

If the user chooses a CLI instead:

1. Check that the selected CLI is installed and inspect its help or documented invocation syntax. Do not guess command-line flags.
2. After the implementation branch or branches and worktrees are created and verified, open a new interactive terminal window per task. Single task: use the repository root. Multi-task: use each task's worktree root. The user must be able to watch and interact with the implementation session while it runs.
3. Do not use a non-interactive `run`, `exec`, or detached headless mode for implementation. The user cannot attach to that session while it owns the work, so it hides the agent. Use the CLI's normal interactive TUI or interactive session mode.
4. OpenCode example: launch `opencode --prompt "<implementation prompt>"` from the repository root or task worktree root. Do not pass `--auto`; the user should see and approve permission requests.
5. Detect a terminal to open. Prefer `$TERMINAL`, then `xdg-terminal-exec`, then an installed emulator such as `foot`, `ghostty`, `kitty`, `alacritty`, `wezterm`, `konsole`, `gnome-terminal`, or `xterm`.
6. Start the terminal with its working-directory option when one exists. Otherwise start a shell in the repository root or task worktree root and run the agent command there. Give the window a clear title such as `Implement <plan-slug>`.
7. Detach only the terminal window, for example with `setsid -f`, so the planning shell does not block. Keep the agent itself attached to that terminal.
8. Do not assume a window-manager dispatch command accepts a plain command string. If the dispatch fails, launch the terminal emulator directly.
9. Verify that each terminal and agent process is running. If a window does not open or an agent exits immediately, report the exact error and the command the user can run. Do not claim a session was started unless it was actually launched and is visible.
10. If no graphical terminal is available, stop and provide the exact interactive command per task for the user to run in the repository root or task worktree root.
11. The implementation prompt must tell the new agent to read and follow the `full-dev` skill before changing anything. It must explicitly require `/ultracave`, `ponytail` at maximum capability, and the `build-and-stop` workflow through `full-dev`.
12. Include the user's answers about UI check and verification, including any per-task override.
13. Tell the implementation agent to implement all phases in that task's saved plan, on that task's newly created feature branch and worktree. It treats the saved plan as the specification, inspects the repository, follows existing conventions, and asks about material conflicts between the plan and the current codebase. In multi-task mode, tell it other tasks run in parallel, to stay inside its worktree and task scope, and to stop and report a conflict instead of editing another task's files. It must warn the user before starting the dev server or headless browser when a UI check was approved. Also give it the explicit working directory rules from the subagent prompt: use the worktree's absolute path for every file operation and shell command, verify the worktree branch and clean status before changing anything, and never run git or edit files in the main checkout.
14. Do not implement the feature in the planning session as a substitute for the separate agent.
15. If the selected CLI cannot be launched in an interactive terminal from the available environment, report the exact limitation and provide the command per task for the user to run. Do not claim a session was started unless it was actually launched.

## 6. Merge completed task branches

This section applies only in multi-task mode. Do not merge task branches from the planning session, and do not ask the task agents to merge them.

1. Wait until every task agent has finished and reported success. If any task failed, did not finish, or left uncommitted changes, stop. Report each task's state and every running agent, branch, and worktree; do not start the merge.
2. Create a dedicated integration branch from the same fetched development branch tip used for the task branches, plus a clean integration worktree using the same rules as section 5. Check the name for local and remote collisions. Leave the task branches and worktrees untouched.
3. Spawn one separate merge agent, with fresh context, in the integration worktree root. Do not reuse any task agent.
4. The merge agent prompt must include:
   - The repository root, the integration worktree root, the integration branch, the development branch base, every task branch, every task plan path, and every task agent's report.
   - Working directory rules: the merge agent may inherit the planning session's directory, so it must not rely on its default working directory. It must use the integration worktree's absolute path for every file operation and set the integration worktree root as the working directory for every shell command, including `git -C <integration-worktree-root>`. Before changing anything, it must confirm `git -C <integration-worktree-root> branch --show-current` equals the integration branch and `git -C <integration-worktree-root> status --short` is clean. It must never run git commands or edit files in the main checkout.
   - An instruction to read and follow the `full-dev` skill before changing anything, with `/ultracave`, `ponytail` at maximum capability, and the `build-and-stop` workflow through `full-dev`.
   - An instruction to merge each task branch into the integration branch one at a time, preserving every task's changes.
   - An instruction to resolve conflicts by reading the task plans and affected code, keep every task's intended behavior, and never discard a change to make a conflict disappear. If a conflict or behavioral interaction is ambiguous, stop and report it instead of guessing.
   - The user's answers about verification and UI check. After each merge and on the final integrated branch, run the project build, typecheck, and test command the user approved. If a merge breaks verification, fix the integration on the integration branch without rewriting or editing task branches; if it cannot be fixed, stop, report the failure, and leave the integration branch unmerged.
   - An instruction not to switch or modify the task branches or worktrees, not to push, and not to merge into the development branch unless asked.
   - A request to report every merged branch, every conflict and how it was resolved, the exact verification commands and results, and anything unresolved.
5. If no project verification command exists, tell the user the integrated branch is unverified. Do not claim it breaks nothing.
6. Verify that the integration branch contains the merged task branches, and that the main checkout is still on its original branch and clean. If the main checkout changed or is dirty, stop and report before any cleanup. Do not merge the integration branch into the development branch or clean up worktrees without the user's explicit approval. Report the integration branch and verification results, then ask. After approval, load `ship` and treat the integration branch as a feature branch for the worktree-aware `finish-branch` workflow.

## 7. Clean up finished worktrees

For the feature or integration branch currently being finished, the worktree-aware merge and cleanup live in `finish-branch`; it still requires explicit approval before removing the worktree. This section covers remaining multi-task, integration, or abandoned worktrees.

Worktrees consume full checkouts and build artifacts. Clean them up after the work is merged or abandoned so they do not accumulate. Cleanup requires the user's explicit approval.

1. List every worktree with `git worktree list --porcelain` and match each one to its task, branch, and status.
2. Remove a worktree only when its branch is merged into the development branch, or the user confirms the task is abandoned. Never remove the main checkout or the integration worktree while it is still needed.
3. Before removing, check the worktree for uncommitted and untracked changes with `git status --short`. If any exist, stop and ask the user. Never discard unmerged work without explicit confirmation.
4. If the current session is inside the worktree being removed, move the session to the main worktree first.
5. Remove each finished worktree with the harness worktree tool when one exists, otherwise `git worktree remove <worktree-path>`. If removal fails because of untracked build artifacts, ask before using `git worktree remove --force`.
6. Run `git worktree prune` to drop stale metadata.
7. Delete task branches that are merged and no longer needed, with `git branch -d <branch>`. Remove the worktree first; Git refuses to delete a branch checked out in a worktree. Never use `-D` without explicit confirmation.
8. Report every removed worktree and branch, and every worktree left in place with the reason.

## Output

Give every saved plan path and a concise summary of the task split and key decisions. If tasks were grouped or serialized, say why. Then present the implementation choice once through the structured UI. Do not repeat the entire plan or plans in the response unless the user asks for them. After starting subagents, name each task's label, session, branch, and worktree. After launching a CLI, name each visible terminal window and session so the user can follow it. In multi-task mode, once every task agent has reported success, proceed to section 6.
