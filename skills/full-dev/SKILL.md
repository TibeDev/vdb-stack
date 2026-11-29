---
name: full-dev
description: Mandatory development skill for every feature, project, coding, debugging, refactoring, configuration, and implementation task. Apply automatically without requiring the user to recall or invoke it.
---

# Full development workflow

This is the parent skill for all development work. Load and apply it automatically whenever the task involves building, changing, debugging, or maintaining software. Do not wait for the user to mention this skill.

## Mandatory unslop prerequisite gate

Before enabling development modes, loading other development skills, inspecting the project for implementation, or making any code or configuration changes:

1. Check whether the pstack `unslop` skill is installed and available to invoke in the current agent environment. Check both the current project and global skill locations supported by the agent.
2. If `unslop` is available, continue to Startup.
3. If `unslop` is missing, stop the development workflow. Do not inspect or modify project implementation files, plan or begin implementation, run development commands, or silently proceed without it.
4. Ask the user to choose the installation scope using the agent's native question or popup UI when available:
   - **Global** — install for all supported projects and agents.
   - **Local** — install only for the current project.
   - **Cancel** — do not install; leave the development task stopped.
5. Install only after the user chooses a scope:
   - Global: `npx skills add cursor/plugins --skill unslop --global --agent '*' -y`
   - Local: `npx skills add cursor/plugins --skill unslop --agent '*' -y`
6. Verify that the skill is actually installed and can be invoked in the selected scope. A successful-looking command or exit status alone is not sufficient if the skill cannot be discovered or invoked.
7. If installation fails or verification fails, report the error and keep the development workflow stopped. Do not fall back to another scope without asking.
8. If the agent has no native question/popup UI, ask the same single scope question conversationally. Never claim that a popup was displayed when it was not.

Do not continue until `unslop` is confirmed available. If the user cancels, explain that development has not started because the required skill is missing.

## Startup

After the prerequisite gate passes:

1. Enable `/ultracave` mode before doing development work. Keep it enabled for the full task. If the command is unavailable, report that instead of claiming the mode is active.
2. Load the `build-and-stop` skill and follow its implementation and review workflow.
3. Load the `ponytail` skill and use it at its maximum available level. If it is unavailable, report that instead of claiming it was loaded.
4. Apply the rules in this skill throughout the task.

## Code rules

- Do not add comments to source code, configuration, tests, or scripts. This includes inline comments, block comments, and explanatory comments. Add comments only when the user explicitly requests them or when a required file format cannot function correctly without them.
- Do not add documentation or explanatory prose that the user did not request.
- Follow the project's existing conventions unless the user specifies otherwise.
- Do not silently skip a required skill or tool. State when a required capability is unavailable.

## Shared skill dependencies

- `full-dev` owns dependency setup for skills used by the workflows it coordinates.
- `build-and-stop` and `plan` may explicitly request `/unslop`; invoke it when requested. Do not assume it runs automatically.
- The upstream pstack skill disables automatic model invocation, so invoke `/unslop` explicitly whenever a dependent workflow requests it.
- Do not duplicate the installation procedure in child skills. This skill owns the prerequisite gate and installation.

## Persistence and invocation

- This skill is required for every development task, including later feature additions, modifications, and follow-up work in the same project.
- Load it proactively from its description and the agent's skill-discovery mechanism. The user must not have to remind the agent to use it.
- Do not copy the implementation/review procedure from `build-and-stop` into this skill. `build-and-stop` owns that procedure.
