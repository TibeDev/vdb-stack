# vdb-stack

Agent skills for disciplined AI-assisted software development. The skills use the open [Agent Skills](https://agentskills.io) format (`SKILL.md` with YAML frontmatter), so they work with OpenCode, Claude Code, Codex, Cursor, Gemini CLI, GitHub Copilot, Windsurf, Cline, Roo Code, Amp, and many other agents.

## Skills

| Skill | Use it when |
| --- | --- |
| [`plan`](skills/plan/SKILL.md) | Turning an idea into a researched implementation plan under `plans/`, then optionally handing it to a subagent or a separate CLI session. |
| [`full-dev`](skills/full-dev/SKILL.md) | Any feature, fix, refactor, debugging, configuration, or implementation task. Parent skill that activates the rest of the workflow. |
| [`build-and-stop`](skills/build-and-stop/SKILL.md) | Implementing and reviewing medium and large development work. Verify once when warranted, review once when asked, fix findings, stop. |
| [`bug-triage`](skills/bug-triage/SKILL.md) | A bug report, a regression, or a fix that still fails. Reproduce, find the root cause, fix once, verify. |
| [`ship`](skills/ship/SKILL.md) | Completed work that needs a commit, push, merge, or release. Handles feature branches and direct commits to the development branch. |
| [`ui-check`](skills/ui-check/SKILL.md) | A requested UI check. Warn first, start the app, screenshot changed screens, check console and responsive states, report, stop. |
| [`finish-branch`](skills/finish-branch/SKILL.md) | Committing a feature branch, merging it into `dev`/`develop`, pushing, and deleting the branch locally and remotely. |
| [`github-release`](skills/github-release/SKILL.md) | Creating and publishing GitHub releases. Inspects the project and its GitHub Actions workflows, creates or validates `RELEASE_GUIDE.md`, asks for the release channel, then prepares, publishes, and verifies the release. |

## Install

Install every skill directly from GitHub into the agents you use:

```bash
# Project scope (commit .agents/skills, .claude/skills, etc. with the project)
npx skills add TibeDev/vdb-stack --skill '*' -a opencode -a claude-code -a codex

# Global scope (all projects)
npx skills add TibeDev/vdb-stack --skill '*' -a opencode -a claude-code -a codex -g
```

Install for every supported agent at once:

```bash
npx skills add TibeDev/vdb-stack --skill '*' -a '*' -g -y
```

For manual installation, clone first:

```bash
git clone https://github.com/TibeDev/vdb-stack.git ~/src/vdb-stack
```

OpenCode users can install the full workflow, including `AGENTS.md`, `WORKFLOW.md`, the `cavecrew` agents, the safety hook, and the default mode, with `opencode/install.sh`. See [Copy the exact OpenCode workflow to another machine](INSTALL.md#copy-the-exact-opencode-workflow-to-another-machine).

The CLI symlinks skills by default and detects installed agents when `-a` is omitted. See [INSTALL.md](INSTALL.md) for manual installation, per-agent paths, companion skills, and verification.

## Requirements

The skills are plain Markdown. Some workflows call companion skills:

- `full-dev` requires the `ultracave` (caveman) and `ponytail` plugins to be installed and active.
- `full-dev` uses `/unslop` only for UI review, never for code-task summaries.
- `ship` requires `/caveman-commit` and, when merging, `finish-branch`.
- `finish-branch` requires `/caveman-commit`.
- `full-dev` routes UI review to `impeccable` and `unslop`, and new UI to `design-taste-frontend` and `impeccable`. These are optional companions.
- `ui-check` needs a browser tool or Playwright. Without one, it offers a code and layout review instead.

Install the commit skill before using `finish-branch`.

## Layout

```
skills/
├── build-and-stop/SKILL.md
├── bug-triage/SKILL.md
├── finish-branch/SKILL.md
├── full-dev/SKILL.md
├── github-release/SKILL.md
├── plan/SKILL.md
├── ship/SKILL.md
└── ui-check/SKILL.md
opencode/
├── AGENTS.md
├── WORKFLOW.md
├── caveman.json
├── install.sh
├── agents/
└── plugins/safety-guard/
```

Each skill directory is one skill. Supporting scripts, references, and assets belong beside its `SKILL.md`. The `opencode/` directory holds the exact OpenCode workflow and its installer.
