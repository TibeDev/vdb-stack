# vdb-stack

Agent skills for disciplined AI-assisted software development. The skills use the open [Agent Skills](https://agentskills.io) format (`SKILL.md` with YAML frontmatter), so they work with OpenCode, Claude Code, Codex, Cursor, Gemini CLI, GitHub Copilot, Windsurf, Cline, Roo Code, Amp, and many other agents.

## Skills

| Skill | Use it when |
| --- | --- |
| [`plan`](skills/plan/SKILL.md) | Turning an idea into a researched implementation plan under `plans/`; multi-task mode gives each task its own branch/worktree and merges through an integration worktree. |
| [`brainstorm`](skills/brainstorm/SKILL.md) | Brainstorming an idea or feature through simple frontier-round question UI prompts with recommended answers, confirming shared understanding, then handing the settled summary to `plan`. |
| [`smooth-brain`](skills/smooth-brain/SKILL.md) | Explaining something to a total beginner: zero assumed knowledge, plain words, defined terms, one analogy, one concrete example. |
| [`roast`](skills/roast/SKILL.md) | Reviewing code, a diff, a branch, a PR, a module interface, or the codebase architecture. Asks target, focus, and depth, then routes to the right review skill. |
| [`full-dev`](skills/full-dev/SKILL.md) | Any feature, fix, refactor, debugging, configuration, or implementation task. Parent skill that activates the rest of the workflow. |
| [`build-and-stop`](skills/build-and-stop/SKILL.md) | Implementing and reviewing medium and large development work. Verify once when warranted, review once when asked, fix findings, stop. |
| [`bug-triage`](skills/bug-triage/SKILL.md) | A bug report, a regression, or a fix that still fails. Reproduce, find the root cause, fix once, verify. |
| [`ship`](skills/ship/SKILL.md) | Completed work that needs a commit, push, merge, or release. Handles development branches, feature branches, and linked worktrees. |
| [`ui-check`](skills/ui-check/SKILL.md) | A requested headless UI check. Warn first, start the dev server and headless browser, screenshot changed screens, check console and responsive states, report, stop. |
| [`finish-branch`](skills/finish-branch/SKILL.md) | Committing a feature, fix, task, or integration branch, merging it into `dev`/`develop` from the worktree holding the target branch, asking before removing the finished worktree, pushing, and deleting the branch locally and remotely. Offers an optional structural review before committing. |
| [`github-release`](skills/github-release/SKILL.md) | Creating and publishing GitHub releases. Inspects the project and its GitHub Actions workflows, creates or validates `RELEASE_GUIDE.md`, asks for the release channel, then prepares, publishes, and verifies the release. |
| [`readme`](skills/readme/SKILL.md) | Writing or rewriting a repository README. Inspects the repo, asks about optional visuals and sections, then builds a short, screenshot-friendly README from a template. |
| [`vdb-design`](skills/vdb-design/SKILL.md) | Creating, reviewing or improving distinctive websites and interfaces. Enforces art-directed composition, typography and visual identity, and bans generic AI design patterns. |
| [`vdb-stack-setup`](skills/vdb-stack-setup/SKILL.md) | Setting up or repairing the complete vdb-stack on a machine. Installs the skills, OpenCode workflow, plugins, and companion skills from their upstream sources, then verifies every path. |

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

## Origins and credits

Several skills in vdb-stack were inspired by other open agent skill projects:

- [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan (poteto): engineering workflow and skill structure ideas.
- [Matt Pocock's skills](https://github.com/mattpocock/skills): interview, architecture review, domain modeling and codebase design ideas. For example, `brainstorm` adapts the `grilling` procedure.
- [Taste Skill](https://github.com/Leonxlnx/taste-skill): frontend art direction, design review and typography ideas, including the font pairing and token approach in `vdb-design`.

Thanks to pstack, Matt Pocock and Taste Skill for the inspiration. The skills here are independently maintained adaptations, not official releases of those projects.

## Requirements

The skills are plain Markdown. Some workflows call companion skills:

- `full-dev` requires the `ultracave` (caveman) and `ponytail` plugins to be installed and active.
- `build-and-stop` uses `deslop` for medium and big implementation, after the change and before verification.
- `ship` requires `/caveman-commit` and, when merging, `finish-branch`.
- `finish-branch` requires `/caveman-commit`. It offers a review through `roast` in a subagent before committing; the review runs only when approved.
- `ui-check` needs a headless browser tool or Playwright (headless Chromium). Without one, it offers a code and layout review instead.
- `unslop` (from `heydamir/unslop`) and `better-interface` (from `jakubkrehel/skills`) are optional UI skills. Do not load `unslop` for writing tasks or code-task summaries.
- `vdb-stack-setup` installs every companion above from its upstream source and verifies the result.

Install the commit skill before using `finish-branch`. Run `vdb-stack-setup` for the complete machine setup.

## Layout

```
skills/
├── brainstorm/SKILL.md
├── build-and-stop/SKILL.md
├── bug-triage/SKILL.md
├── finish-branch/SKILL.md
├── full-dev/SKILL.md
├── github-release/SKILL.md
├── plan/SKILL.md
├── readme/
│   ├── SKILL.md
│   └── assets/README.template.md
├── roast/SKILL.md
├── ship/SKILL.md
├── smooth-brain/SKILL.md
├── ui-check/SKILL.md
├── vdb-design/
│   ├── SKILL.md
│   ├── assets/fonts/       # bundled OFL fonts: woff2, font.css, OFL.txt
│   ├── library/type.json   # type pairing catalogue
│   └── scripts/fonts.mjs   # deal, list and emit font links + tokens
└── vdb-stack-setup/
    ├── SKILL.md
    └── setup.sh
opencode/
├── AGENTS.md
├── WORKFLOW.md
├── caveman.json
├── install.sh
├── agents/
└── plugins/safety-guard/
```

Each skill directory is one skill. Supporting scripts, references, and assets belong beside its `SKILL.md`. The `opencode/` directory holds the exact OpenCode workflow and its installer.
