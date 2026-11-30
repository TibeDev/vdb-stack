# vdb-stack

Agent skills for disciplined AI-assisted software development. The skills use the open [Agent Skills](https://agentskills.io) format (`SKILL.md` with YAML frontmatter), so they work with OpenCode, Claude Code, Codex, Cursor, Gemini CLI, GitHub Copilot, Windsurf, Cline, Roo Code, Amp, and many other agents.

## Skills

| Skill | Use it when |
| --- | --- |
| [`full-dev`](skills/full-dev/SKILL.md) | Any feature, fix, refactor, debugging, configuration, or implementation task. Parent skill that activates the rest of the workflow. |
| [`build-and-stop`](skills/build-and-stop/SKILL.md) | Implementing and reviewing development work. Build to completion, verify, review once, fix findings, stop. |
| [`bug-triage`](skills/bug-triage/SKILL.md) | A bug report, a regression, or a fix that still fails. Reproduce, find the root cause, fix once, verify. |
| [`ship`](skills/ship/SKILL.md) | Completed work that needs a commit, push, merge, or release. Orchestrates the commit and release skills. |
| [`plan`](skills/plan/SKILL.md) | Turning an idea into a researched implementation plan under `plans/`, then optionally handing it to a subagent or a separate CLI session. |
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

The CLI symlinks skills by default and detects installed agents when `-a` is omitted. See [INSTALL.md](INSTALL.md) for manual installation, per-agent paths, companion skills, and verification.

## Requirements

The skills are plain Markdown. Some workflows call companion skills:

- `full-dev` requires `/unslop`, `/ultracave` (caveman), and `ponytail`.
- `build-and-stop` and `plan` require `/unslop` for their final prose pass.
- `ship` requires `/caveman-commit` and, when merging, `finish-branch`.
- `finish-branch` requires `/caveman-commit`.

Install those separately before using the dependent workflow. `full-dev` treats a missing `unslop` as a hard stop.

## Layout

```
skills/
├── bug-triage/SKILL.md
├── build-and-stop/SKILL.md
├── finish-branch/SKILL.md
├── full-dev/SKILL.md
├── github-release/SKILL.md
├── plan/SKILL.md
└── ship/SKILL.md
```

Each directory is one skill. Supporting scripts, references, and assets belong beside its `SKILL.md`.
