---
name: plan
description: Turn an idea for a feature or project into a researched, technically grounded implementation plan, save it under the project root plans directory, and optionally hand it to a subagent or a separate coding agent to implement.
---

# Plan a feature or project

Use this skill when the user describes an idea, feature, product, or project and wants help determining feasibility, architecture, tools, technology choices, risks, and an implementation approach before coding.

Planning is the task. Do not begin implementing the feature in this skill.

## 1. Understand the request

1. Read the user's description and inspect the repository, existing architecture, conventions, dependencies, and relevant code before proposing a solution.
2. Separate confirmed requirements from assumptions.
3. Identify missing information that could materially change the architecture, scope, feasibility, or implementation.
4. If clarification is necessary, ask through the agent's native structured question UI, prompt tool, or popup. Do not put a list of questions in an ordinary assistant response when a structured question interface is available.
5. Ask focused questions in small groups. Every question must include an option equivalent to "I don't know" or "Choose for me". When the user selects it, investigate and recommend a reasonable answer.
6. Do not ask questions whose answers can be established by inspecting the repository or researching reliable sources. Make and label reasonable assumptions when a decision is low-risk.
7. If the current agent has no structured question/popup capability, state that limitation and use the least disruptive available clarification method. Do not pretend a popup was displayed.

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

## 4. Save the plan

1. Create a `plans/` directory at the repository root if it does not exist.
2. Save the plan as a descriptive Markdown file, for example `plans/<feature-slug>.md`.
3. Do not overwrite an existing plan. Choose a distinct descriptive filename if the target already exists.
4. Confirm the file exists and that it contains the complete plan.
5. Write the plan in plain prose. Preserve technical precision, code identifiers, commands, and citations. Do not load a UI or style skill unless the user asks for one.
6. Do not install dependencies here.

## 5. Offer implementation with a subagent or a separate CLI session

After the plan is saved, ask these questions through the agent's structured question UI. Ask them before the implementation choice, so the implementation prompt can include the answers.

1. Do you want a full code review after the implementation agent is done? Recommend one review pass for a big feature.
2. Ask only when the plan changes UI: do you want a UI bug check after implementation? State that the check opens the app or browser and may take focus. Recommend yes only when the user wants visual verification.
3. Do you want the agent to run a build or typecheck after implementation? Recommend yes.

Do not ask the UI question when the plan does not change UI. Do not start a UI check without confirmation.

Build or typecheck means the project verification command. A project may include a static UI lint in that command, such as `npm run check:ui` in vdb-ide. That lint scans source files and does not open the app or browser. It is not the visual UI check. The UI question controls the visual check only.

Then ask whether the user wants another agent to implement it. Use the agent's structured question/prompt UI, not an ordinary conversational question when a popup is available.

Offer:
- Start a subagent in this session to implement it, when the harness supports subagents. Recommend this first.
- Start a new session using OpenCode, if its CLI is installed.
- Start a new session using another detected and supported coding-agent CLI.
- Do not start implementation yet.

Do not create an implementation branch during planning. Create it only after the user explicitly chooses to start implementation.

### Prepare the implementation branch

Before starting the implementation agent, create a dedicated feature branch from the development branch:

1. Check the working tree and index. If there are uncommitted or untracked changes, stop and ask the user how to proceed. Never stash, discard, reset, clean, or silently include unrelated work.
2. Fetch the intended remote and inspect local and remote-tracking branches.
3. Prefer `dev-branch` as the base branch. If it does not exist, check `develop-branch`, `dev`, and `develop`. If exactly one candidate exists, use it. If multiple candidates exist, ask the user which development branch to base the feature on.
4. If none of those branches exists, ask the user to name the target development branch. Include an "I don't know" option in the structured question UI when available. Do not guess a branch name or use `main`/`master` as a substitute without explicit user direction.
5. Verify the selected base branch exists on the intended remote or locally and identify the correct remote. If it exists only remotely, use its remote-tracking ref as the branch point. Do not assume a remote name.
6. Derive a concise feature-branch name from the plan slug, for example `feature/<feature-slug>`. Check local and remote names for collisions. If the name is already in use, ask the user for another name or propose a distinct suffix; do not overwrite or reuse an existing branch.
7. Create and check out the new feature branch directly from the latest fetched development branch tip. Do not create it from the current branch if that branch is not the selected development branch.
8. Verify that the new branch points to the selected development branch's fetched tip and that the working tree remains clean.
9. If branch creation or verification fails, stop. Do not launch the implementation agent on an unintended branch.

### Start a subagent

If the user chooses a subagent:

1. Confirm the harness exposes a subagent tool. If it does not, say so and offer the CLI option instead. Do not pretend a subagent started.
2. Use the implementation branch created and verified above.
3. Spawn exactly one subagent in the repository root. Prefer a coding or implementation agent type when one exists; otherwise use the general agent. The subagent starts with fresh context, so the prompt must be self-contained.
4. The subagent prompt must include:
   - The repository root and the implementation branch.
   - The saved plan path, treated as the specification.
   - The user's answers about code review, UI check, and verification.
   - An instruction to read and follow the `full-dev` skill before changing anything, with `/ultracave`, `ponytail` at maximum capability, and the `build-and-stop` workflow through `full-dev`.
   - An instruction to inspect the repository, follow existing conventions, and ask about material conflicts between the plan and the codebase.
   - An instruction to implement all phases in the saved plan. Do not stop after each phase unless the user asks.
   - An instruction to work only on the created branch, not to switch, merge, or push unless asked.
   - An instruction to verify with the project build, typecheck, or test command when the user approved it, and report the commands and results.
   - An instruction to warn the user before opening the app or browser when a UI check was approved.
   - A request to report what landed, any deviation from the plan, the verification results, and what remains.
5. Do not implement the feature in the planning session as a substitute for the subagent.
6. If the harness runs subagents in the background, report the subagent label and session, then continue only with non-overlapping work or end the turn. Do not poll or wait for completion.
7. If the subagent fails to start, report the exact error and offer the CLI option.

### Launch the implementation CLI

If the user chooses a CLI instead:

1. Check that the selected CLI is installed and inspect its help or documented invocation syntax. Do not guess command-line flags.
2. After the implementation branch is created and verified, open a new interactive terminal window in the repository root. The user must be able to watch and interact with the implementation session while it runs.
3. Do not use a non-interactive `run`, `exec`, or detached headless mode for implementation. The user cannot attach to that session while it owns the work, so it hides the agent. Use the CLI's normal interactive TUI or interactive session mode.
4. OpenCode example: launch `opencode --prompt "<implementation prompt>"` from the repository root. Do not pass `--auto`; the user should see and approve permission requests.
5. Detect a terminal to open. Prefer `$TERMINAL`, then `xdg-terminal-exec`, then an installed emulator such as `foot`, `ghostty`, `kitty`, `alacritty`, `wezterm`, `konsole`, `gnome-terminal`, or `xterm`.
6. Start the terminal with its working-directory option when one exists. Otherwise start a shell in the repository root and run the agent command there. Give the window a clear title such as `Implement <plan-slug>`.
7. Detach only the terminal window, for example with `setsid -f`, so the planning shell does not block. Keep the agent itself attached to that terminal.
8. Do not assume a window-manager dispatch command accepts a plain command string. If the dispatch fails, launch the terminal emulator directly.
9. Verify that the terminal and agent processes are running. If the window does not open or the agent exits immediately, report the exact error and the command the user can run. Do not claim a session was started unless it was actually launched and is visible.
10. If no graphical terminal is available, stop and provide the exact interactive command for the user to run in the repository root.
11. The implementation prompt must tell the new agent to read and follow the `full-dev` skill before changing anything. It must explicitly require `/ultracave`, `ponytail` at maximum capability, and the `build-and-stop` workflow through `full-dev`.
12. Include the user's answers about code review, UI check, and verification.
13. Tell the implementation agent to implement all phases in the saved plan, on the newly created feature branch. It treats the saved plan as the specification, inspects the repository, follows existing conventions, and asks about material conflicts between the plan and the current codebase. It must warn the user before opening the app or browser when a UI check was approved.
14. Do not implement the feature in the planning session as a substitute for the separate agent.
15. If the selected CLI cannot be launched in an interactive terminal from the available environment, report the exact limitation and provide the command the user can run. Do not claim a session was started unless it was actually launched.

## Output

Give the saved plan path and a concise summary of the key decisions. Then present the implementation choice through the structured UI. Do not repeat the entire plan in the response unless the user asks for it. After starting a subagent, name its label and session. After launching a CLI, name the visible terminal window and session so the user can follow it.
