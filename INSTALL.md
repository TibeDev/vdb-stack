# Installing vdb-stack

This guide installs the ten skills in this repository into AI coding agents. Most agents read the same open `SKILL.md` format, so one installation method covers all of them.

- [How agent skills are installed](#how-agent-skills-are-installed)
- [Requirements](#requirements)
- [Install with the skills CLI](#install-with-the-skills-cli)
- [Install manually](#install-manually)
- [Copy the exact OpenCode workflow to another machine](#copy-the-exact-opencode-workflow-to-another-machine)
- [Skill paths by agent](#skill-paths-by-agent)
- [Agent-specific notes](#agent-specific-notes)
- [Agents without skill discovery](#agents-without-skill-discovery)
- [Companion skills](#companion-skills)
- [Verify the installation](#verify-the-installation)
- [Update and remove](#update-and-remove)
- [Troubleshooting](#troubleshooting)
- [Security](#security)

## How agent skills are installed

A skill is a directory containing a `SKILL.md` file. The frontmatter `name` and `description` let the agent decide when to load it; supporting files stay in the same directory.

```
skills/full-dev/
└── SKILL.md
```

Installation means making that directory visible to the agent, either per project or per user:

- **Project scope** — committed with the repository. Everyone working on the project gets the same skills.
- **Global scope** — available in every project for the current user. Not shared through the repository.

Never rename the skill directories. Most agents use the directory name as the skill ID, and duplicate IDs from different sources override each other.

## Requirements

- Git, to clone this repository.
- Node.js 22.20 or later if you use the optional `skills` CLI. Manual copying needs no Node.js.
- An agent with Agent Skills support. If the agent does not support skills, see [Agents without skill discovery](#agents-without-skill-discovery).
- **Companion skills listed in [Companion skills](#companion-skills). `full-dev` needs the ultracave and ponytail plugins active.**

For manual installation, clone the repository once:

```bash
git clone https://github.com/TibeDev/vdb-stack.git ~/src/vdb-stack
```

## Install with the skills CLI

The [skills CLI](https://github.com/vercel-labs/skills) installs a skill directory into the correct path for each agent and detects which agents are present. It can read this repository directly from GitHub, so no clone is required.

List the available skills:

```bash
npx skills add TibeDev/vdb-stack --list
```

Install all ten skills into selected agents, project scope:

```bash
npx skills add TibeDev/vdb-stack --skill '*' \
  -a opencode -a claude-code -a codex -a cursor -a gemini-cli
```

Install for the current user in all projects:

```bash
npx skills add TibeDev/vdb-stack --skill '*' \
  -a opencode -a claude-code -a codex -a cursor -a gemini-cli -g
```

Install into every supported agent:

```bash
npx skills add TibeDev/vdb-stack --skill '*' -a '*' -g -y
```

To install from a local clone instead, for example while testing unpublished changes, pass its path:

```bash
npx skills add ~/src/vdb-stack --skill '*' -a opencode -a claude-code -a codex
```

Useful flags:

| Flag | Meaning |
| --- | --- |
| `-g`, `--global` | Install for the user instead of the current project. |
| `-a`, `--agent` | Target one or more agents. Omit it to choose interactively. `'*'` targets all. |
| `-s`, `--skill` | Install named skills. `'*'` installs all. |
| `--copy` | Copy files instead of symlinking. |
| `-y`, `--yes` | Skip confirmation prompts. |

By default the CLI symlinks each agent directory to a canonical copy under the project or home directory. Symlinks keep one source of truth; re-run the install command to update a GitHub install, or run `git pull` when installing from a local clone. Use `--copy` when the agent, a container, or a Windows setup cannot follow symlinks.

The CLI is interactive when `-a` is omitted. Non-interactive installs should always pass both `--skill` and `--agent`.

To install a single skill:

```bash
npx skills add TibeDev/vdb-stack --skill full-dev -a claude-code
```

## Install manually

Manual installation is a directory copy. Choose the destination for each agent from [Skill paths by agent](#skill-paths-by-agent).

Project scope for agents that read `.agents/skills/` (Codex, Cursor, Amp, Gemini CLI, GitHub Copilot, Kilo Code, and others):

```bash
mkdir -p .agents/skills
cp -R ~/src/vdb-stack/skills/* .agents/skills/
```

Project scope for OpenCode's native directory:

```bash
mkdir -p .opencode/skills
cp -R ~/src/vdb-stack/skills/* .opencode/skills/
```

Project scope for Claude Code:

```bash
mkdir -p .claude/skills
cp -R ~/src/vdb-stack/skills/* .claude/skills/
```

Global scope for the shared `.agents/skills` directory:

```bash
mkdir -p ~/.agents/skills
cp -R ~/src/vdb-stack/skills/* ~/.agents/skills/
```

Global scope for OpenCode and Claude Code:

```bash
mkdir -p ~/.config/opencode/skills ~/.claude/skills
cp -R ~/src/vdb-stack/skills/* ~/.config/opencode/skills/
cp -R ~/src/vdb-stack/skills/* ~/.claude/skills/
```

To keep the clone as the single source of truth, symlink instead of copying:

```bash
mkdir -p ~/.claude/skills
ln -s ~/src/vdb-stack/skills/full-dev ~/.claude/skills/full-dev
ln -s ~/src/vdb-stack/skills/build-and-stop ~/.claude/skills/build-and-stop
ln -s ~/src/vdb-stack/skills/bug-triage ~/.claude/skills/bug-triage
ln -s ~/src/vdb-stack/skills/plan ~/.claude/skills/plan
ln -s ~/src/vdb-stack/skills/ship ~/.claude/skills/ship
ln -s ~/src/vdb-stack/skills/finish-branch ~/.claude/skills/finish-branch
ln -s ~/src/vdb-stack/skills/github-release ~/.claude/skills/github-release
ln -s ~/src/vdb-stack/skills/ui-check ~/.claude/skills/ui-check
ln -s ~/src/vdb-stack/skills/ui-design ~/.claude/skills/ui-design
ln -s ~/src/vdb-stack/skills/vdb-stack-setup ~/.claude/skills/vdb-stack-setup
```

Copy every skill directory, not only `SKILL.md`. Future support files must travel with the skill.

On Windows, use the same layout under `%USERPROFILE%` (for example `%USERPROFILE%\.claude\skills`) or use the CLI, which handles paths itself.

## Copy the exact OpenCode workflow to another machine

Installing the skills alone does not copy the full workflow. The global reflexes, subagents, safety hook, and default mode live in separate OpenCode paths. This repository keeps canonical copies in `opencode/`.

On the new machine:

1. Install OpenCode, git, Node.js 22.20 or later, and the caveman plugin. Confirm that `~/.config/opencode/plugins/caveman` exists after the caveman install.
2. Clone the repository.
3. Run the installer.
4. Merge the plugin list into the OpenCode config.
5. Set permissions to prompt.
6. Restart OpenCode and verify.

```bash
git clone https://github.com/TibeDev/vdb-stack.git ~/src/vdb-stack
~/src/vdb-stack/opencode/install.sh
```

The installer symlinks the ten skills, the three `cavecrew` agents, `AGENTS.md`, `WORKFLOW.md`, the caveman default, and the safety guard. It moves conflicting files aside with a `.bak.<timestamp>` suffix. It does not overwrite silently.

For the complete setup, including the caveman plugin, ponytail, OpenCode DCP, and every companion skill from its upstream source, load `vdb-stack-setup` or run `bash skills/vdb-stack-setup/setup.sh --check` first. The setup skill covers the manual steps below and verifies every path.

Merge this `plugin` array into `~/.config/opencode/opencode.json`. Keep any existing `provider` and `mcp` settings.

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": [
    "./plugins/caveman",
    "./plugins/safety-guard",
    "@dietrichgebert/ponytail",
    "@tarquinen/opencode-dcp@latest"
  ]
}
```

Merge this key into `~/.config/opencode/cli.json`. Keep the existing theme and display settings.

```json
{
  "$schema": "https://opencode.ai/v2/cli.json",
  "session": {
    "permissions": "prompt"
  }
}
```

Restart OpenCode. Then verify the paths and the running workflow.

```bash
ls -l ~/.config/opencode/AGENTS.md
ls -l ~/.config/opencode/WORKFLOW.md
ls ~/.config/opencode/agents/*.md
ls ~/.config/opencode/skills/full-dev/SKILL.md
```

Start a session and ask "What mode are you in?" The answer should be `ultracave`. Ask "Is ponytail active?" The answer should be level `ultra`.

To let the laptop agent perform the install, send this prompt:

```text
Clone https://github.com/TibeDev/vdb-stack.git to ~/src/vdb-stack.
Read INSTALL.md, section "Copy the exact OpenCode workflow to another machine", and apply it.
Back up existing config files first. Ask before overwriting anything.
Install the caveman plugin if it is missing.
Then verify the skills, agents, AGENTS.md, WORKFLOW.md, plugin list, and permissions. Report what is missing.
```

`opencode/install.sh` is a POSIX shell script. On Windows, use WSL or copy the same files into the matching OpenCode paths without symlinks.

## Skill paths by agent

These are the paths used by the skills CLI. Some agents also read compatibility directories; those are noted below the table.

| Agent | `--agent` | Project path | Global path |
| --- | --- | --- | --- |
| AiderDesk | `aider-desk` | `.aider-desk/skills/` | `~/.aider-desk/skills/` |
| Amp, Replit, Universal | `amp`, `replit`, `universal` | `.agents/skills/` | `~/.config/agents/skills/` |
| Antigravity, Antigravity CLI | `antigravity`, `antigravity-cli` | `.agents/skills/` | `~/.gemini/config/skills/` |
| AstrBot | `astrbot` | `data/skills/` | `~/.astrbot/data/skills/` |
| Autohand Code CLI | `autohand-code` | `.autohand/skills/` | `~/.autohand/skills/` |
| Augment | `augment` | `.augment/skills/` | `~/.augment/skills/` |
| IBM Bob | `bob` | `.bob/skills/` | `~/.bob/skills/` |
| Claude Code | `claude-code` | `.claude/skills/` | `~/.claude/skills/` |
| OpenClaw | `openclaw` | `skills/` | `~/.openclaw/skills/` |
| Cline | `cline` | `.agents/skills/` | `~/.agents/skills/` |
| Codex | `codex` | `.agents/skills/` | `~/.agents/skills/` |
| Dexto | `dexto` | `.agents/skills/` | `~/.agents/skills/` |
| fx | `fx` | `.agents/skills/` | `~/.agents/skills/` |
| Kimi Code CLI | `kimi-code-cli` | `.agents/skills/` | `~/.agents/skills/` |
| Loaf | `loaf` | `.agents/skills/` | `~/.agents/skills/` |
| Pi | `pi` | `.agents/skills/` | `~/.agents/skills/` |
| Sarvam Code | `sarvam-code` | `.agents/skills/` | `~/.agents/skills/` |
| Warp | `warp` | `.agents/skills/` | `~/.agents/skills/` |
| Zed | `zed` | `.agents/skills/` | `~/.agents/skills/` |
| CodeArts Agent | `codearts-agent` | `.codeartsdoer/skills/` | `~/.codeartsdoer/skills/` |
| CodeBuddy | `codebuddy` | `.codebuddy/skills/` | `~/.codebuddy/skills/` |
| Codemaker | `codemaker` | `.codemaker/skills/` | `~/.codemaker/skills/` |
| Code Studio | `codestudio` | `.codestudio/skills/` | `~/.codestudio/skills/` |
| Command Code | `command-code` | `.commandcode/skills/` | `~/.commandcode/skills/` |
| Continue | `continue` | `.continue/skills/` | `~/.continue/skills/` |
| Cortex Code | `cortex` | `.cortex/skills/` | `~/.snowflake/cortex/skills/` |
| Crush | `crush` | `.crush/skills/` | `~/.config/crush/skills/` |
| Cursor | `cursor` | `.agents/skills/` | `~/.cursor/skills/` |
| Deep Agents | `deepagents` | `.agents/skills/` | `~/.deepagents/agent/skills/` |
| Devin for Terminal | `devin` | `.devin/skills/` | `~/.config/devin/skills/` |
| Droid | `droid` | `.agents/skills/` | `~/.factory/skills/` |
| Eve | `eve` | `agent/skills/` | Project only |
| Firebender | `firebender` | `.agents/skills/` | `~/.firebender/skills/` |
| ForgeCode | `forgecode` | `.forge/skills/` | `~/.forge/skills/` |
| Gemini CLI | `gemini-cli` | `.agents/skills/` | `~/.gemini/skills/` |
| GitHub Copilot | `github-copilot` | `.agents/skills/` | `~/.copilot/skills/` |
| Goose | `goose` | `.goose/skills/` | `~/.config/goose/skills/` |
| Grok Build | `grok` | `.grok/skills/` | `~/.grok/skills/` |
| Hermes Agent | `hermes-agent` | `.hermes/skills/` | `~/.hermes/skills/` |
| inference.sh | `inference-sh` | `.inferencesh/skills/` | `~/.inferencesh/skills/` |
| Jazz | `jazz` | `.jazz/skills/` | `~/.jazz/skills/` |
| Junie | `junie` | `.junie/skills/` | `~/.junie/skills/` |
| iFlow CLI | `iflow-cli` | `.iflow/skills/` | `~/.iflow/skills/` |
| Kilo Code | `kilo` | `.agents/skills/` | `~/.kilo/skills/` |
| Kimchi | `kimchi` | `.kimchi/skills/` | `~/.config/kimchi/harness/skills/` |
| Kiro CLI | `kiro-cli` | `.kiro/skills/` | `~/.kiro/skills/` |
| Kode | `kode` | `.kode/skills/` | `~/.kode/skills/` |
| Lingma | `lingma` | `.lingma/skills/` | `~/.lingma/skills/` |
| MCPJam | `mcpjam` | `.mcpjam/skills/` | `~/.mcpjam/skills/` |
| MiniMax Code | `minimax-code` | `.minimax/skills/` | `~/.minimax/skills/` |
| Mistral Vibe | `mistral-vibe` | `.vibe/skills/` | `~/.vibe/skills/` |
| Moxby | `moxby` | `.moxby/skills/` | `~/.moxby/skills/` |
| Mux | `mux` | `.mux/skills/` | `~/.mux/skills/` |
| OpenCode | `opencode` | `.agents/skills/` | `~/.config/opencode/skills/` |
| OpenHands | `openhands` | `.openhands/skills/` | `~/.openhands/skills/` |
| Ona | `ona` | `.ona/skills/` | `~/.ona/skills/` |
| Posit Assistant | `posit-assistant` | `.posit/assistant/skills/` | `~/.posit/assistant/skills/` |
| Qoder | `qoder` | `.qoder/skills/` | `~/.qoder/skills/` |
| Qoder CN | `qoder-cn` | `.qoder/skills/` | `~/.qoder-cn/skills/` |
| Qwen Code | `qwen-code` | `.qwen/skills/` | `~/.qwen/skills/` |
| Reasonix | `reasonix` | `.reasonix/skills/` | `~/.reasonix/skills/` |
| Rovo Dev | `rovodev` | `.rovodev/skills/` | `~/.rovodev/skills/` |
| Roo Code | `roo` | `.roo/skills/` | `~/.roo/skills/` |
| Tabnine CLI | `tabnine-cli` | `.tabnine/agent/skills/` | `~/.tabnine/agent/skills/` |
| Terramind | `terramind` | `.terramind/skills/` | `~/.terramind/skills/` |
| Tinycloud | `tinycloud` | `.tinycloud/skills/` | `~/.tinycloud/skills/` |
| Trae | `trae` | `.trae/skills/` | `~/.trae/skills/` |
| Trae CN | `trae-cn` | `.trae/skills/` | `~/.trae-cn/skills/` |
| Windsurf | `windsurf` | `.windsurf/skills/` | `~/.codeium/windsurf/skills/` |
| ZCode | `zcode` | `.zcode/skills/` | `~/.zcode/skills/` |
| Zencoder, Zenflow | `zencoder`, `zenflow` | `.zencoder/skills/` | `~/.zencoder/skills/` |
| Neovate | `neovate` | `.neovate/skills/` | `~/.neovate/skills/` |
| Pochi | `pochi` | `.pochi/skills/` | `~/.pochi/skills/` |
| PromptScript | `promptscript` | `.agents/skills/` | Project only |
| AdaL | `adal` | `.adal/skills/` | `~/.adal/skills/` |

The table above is the skills CLI's agent table, checked on 2026-11-29. The current list and any newly supported agents are in [`vercel-labs/skills/docs/agents.md`](https://github.com/vercel-labs/skills/blob/main/docs/agents.md).

## Agent-specific notes

### OpenCode

OpenCode has native directories plus compatibility paths:

| Scope | Paths |
| --- | --- |
| Global | `~/.config/opencode/skills/` |
| Global compatibility | `~/.claude/skills/`, `~/.agents/skills/` |
| Project | `.opencode/skills/` |
| Project compatibility | `.claude/skills/`, `.agents/skills/` |

Prefer `.opencode/skills/` or `~/.config/opencode/skills/` when installing manually. OpenCode gives the native paths higher precedence, so the same skill in `.agents/skills/` is overridden by an edited copy in `.opencode/skills/`.

OpenCode derives the skill ID from the path. Invoke a skill by mentioning it as `@full-dev`, or ask the agent to load it.

### Claude Code

```bash
mkdir -p ~/.claude/skills
cp -R ~/src/vdb-stack/skills/* ~/.claude/skills/
```

Claude Code uses `.claude/skills/` in the project and `~/.claude/skills/` globally. It does not read `.agents/skills/` from this repository's table. Invoke a skill by typing `/` followed by its name, for example `/full-dev`.

### Codex

The skills CLI installs Codex project skills to `.agents/skills/` and global skills to `~/.agents/skills/`. Codex also keeps skills under its own home directory. If `CODEX_HOME` is set, install there as well:

```bash
mkdir -p "${CODEX_HOME:-$HOME/.codex}/skills"
cp -R ~/src/vdb-stack/skills/* "${CODEX_HOME:-$HOME/.codex}/skills/"
```

### Cursor

Cursor reads `.agents/skills/` and `.cursor/skills/` in the project, and `~/.agents/skills/` or `~/.cursor/skills/` globally. It also reads `.claude/skills/` and `.codex/skills/` for compatibility. Cursor walks nested directories, so grouping skills by category is safe.

### Gemini CLI

Use `.agents/skills/` in the project or `~/.gemini/skills/` globally. Gemini CLI also reads `GEMINI.md` for general context; that file does not replace skill discovery.

### GitHub Copilot

The skills CLI writes `.agents/skills/` and `~/.copilot/skills/`. VS Code and Copilot CLI also recognize `.github/skills/`. In Copilot CLI, run `/skills reload` after installing; in VS Code chat, type `/` and check the skill name.

### Windsurf

Use `.windsurf/skills/` in the project or `~/.codeium/windsurf/skills/` globally. Windsurf is also documented as reading `.agents/skills/`.

### Cline

Cline's native locations include `.cline/skills/`, `.clinerules/skills/`, and `.claude/skills/`; the skills CLI writes `.agents/skills/`. Global installs use `~/.cline/skills/`. If Cline does not show a skill installed with the CLI, copy it into `.cline/skills/`.

### Roo Code

Use `.roo/skills/` in the project or `~/.roo/skills/` globally. Roo Code also reads `.agents/skills/`.

### Amp

Project skills go in `.agents/skills/`; global skills go in `~/.config/agents/skills/`. Replit and Universal use the same layout.

### Continue

Use `.continue/skills/` in the project or `~/.continue/skills/` globally.

### Droid

Factory Droid reads `.agents/skills/` in the project and `~/.factory/skills/` globally.

### Kiro CLI

The default agent loads `.kiro/skills/` and `~/.kiro/skills/` automatically. A custom agent needs the skills path in its resources:

```json
{
  "resources": ["skill://.kiro/skills/**/SKILL.md"]
}
```

### Qwen Code

Use `.qwen/skills/` in the project or `~/.qwen/skills/` globally.

### OpenHands

Use `.openhands/skills/` in the project or `~/.openhands/skills/` globally.

### Goose

Use `.goose/skills/` in the project or `~/.config/goose/skills/` globally.

### Crush

Use `.crush/skills/` in the project or `~/.config/crush/skills/` globally.

### Antigravity

Project skills go in `.agents/skills/`; global skills go in `~/.gemini/config/skills/`.

### Devin for Terminal

Use `.devin/skills/` in the project or `~/.config/devin/skills/` globally.

### Warp, Zed, Trae, Augment, Junie, Qoder, Tabnine CLI, Neovate, Pochi, Zencoder

These agents follow the shared table above. Run the CLI with their `--agent` ID, or copy the skill directories into the listed paths.

## Agents without skill discovery

Some agents use a single instruction file instead of a skills directory. They can still use the workflow, but discovery is manual and automatic invocation is not available.

| Agent | Context file | How to use vdb-stack |
| --- | --- | --- |
| Aider | `CONVENTIONS.md` | Add a line telling Aider to read `skills/full-dev/SKILL.md` before development tasks, then the skill it references. Launch with `aider --read CONVENTIONS.md` or keep the file in the repository root. |
| Amazon Q Developer | `.amazonq/rules/` or workspace instructions | Add a rule that points at `skills/full-dev/SKILL.md`, or paste the relevant skill body into the rule. |
| JetBrains AI Assistant | Project instructions | Add a project instruction that points at the skill files. |

Keep the pointer short. The agent must open the skill file and follow it; copying the skill body into a context file is the fallback when the agent cannot read arbitrary files.

## Companion skills

The workflows in this repository call other skills. Install them before using the dependent skill.

| Required by | Skill | Install |
| --- | --- | --- |
| `full-dev` | `ultracave` (caveman) | Run `npx -y github:JuliusBrussee/caveman -- --only opencode`, or install the caveman plugin so it injects the mode every turn. |
| `full-dev` | `ponytail` | Add `@dietrichgebert/ponytail` to the OpenCode plugin array. |
| `build-and-stop` | `deslop` | `npx skills add https://github.com/cursor/plugins --skill deslop -g` |
| `finish-branch` | `thermo-nuclear-code-quality-review` | `npx skills add https://github.com/cursor/plugins --skill thermo-nuclear-code-quality-review -g`. Optional. Offered in a subagent before commit; never automatic. |
| `ui-design` | `impeccable` | `npx impeccable install`, or `npx skills add pbakaus/impeccable --skill impeccable -g`. Use for a new direction or full redesign. |
| `ui-design` | `better-interface` | `npx skills add jakubkrehel/skills -g`. Use for improving the current UI, then load a targeted `better-*` skill. |
| `ui-design` | `unslop` | `npx skills add heydamir/unslop --skill unslop -g`. Use for refining the current UI. |
| `ui-check` | Browser tool or Playwright | Optional. Without one, `ui-check` offers a code and layout review. |
| `ship`, `finish-branch` | `caveman-commit` | Comes with the caveman install. Verify `/caveman-commit` is available. |
| Optional maintenance | `migrate-oxlint-config` | `npx skills add https://github.com/cloudflare/oxlint-config --skill migrate-oxlint-config -g`. JS/TS only. |
| Optional maintenance | `improve-codebase-architecture` | `npx skills add mattpocock/skills --skill improve-codebase-architecture -g`. Also install `codebase-design`, `grilling`, and `domain-modeling` from the same source. |
| Optional | `design-taste-frontend`, `frontend-design` | `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend -g` and `npx skills add anthropics/skills --skill frontend-design -g`. New-build design skills. |
| Optional UI refine | `unslop` | `npx skills add heydamir/unslop --skill unslop -g`. Use for refining the current UI on the `ui-design` refine path. |

Use global scope for companions, because `full-dev` may run in any project. `unslop` is a UI refine skill; do not load it for writing tasks or code-task summaries.

The `vdb-stack-setup` skill automates this table, backs up conflicting config, skips existing external skills unless `--update` is passed, and verifies every path.

## Verify the installation

Check the files first:

```bash
ls ~/.claude/skills/full-dev/SKILL.md
ls ~/.config/opencode/skills/full-dev/SKILL.md
```

Then check that the agent sees the skill:

- **OpenCode** — start a session and ask it to list available skills, or mention `@full-dev`.
- **Claude Code** — type `/full-dev`; the skill should load. If it does not, check the folder name and frontmatter.
- **Codex** — run `/skills` where supported, or ask the agent to list its skills.
- **Cursor** — open Customize > Skills and confirm the ten skills are listed.
- **GitHub Copilot CLI** — run `/skills reload`, then list the skills. In VS Code chat, type `/`.
- **Other agents** — ask "Which skills are available?" and confirm `full-dev`, `build-and-stop`, `plan`, `finish-branch`, and `github-release` appear.

The most common failure is installing only `SKILL.md` without the skill directory, or letting the directory name differ from the frontmatter `name`. Both break discovery or invocation.

## Update and remove

If you installed with the CLI's default symlinks, update the clone and every agent sees the change:

```bash
git -C ~/src/vdb-stack pull
```

If you used `--copy` or manual copies, repeat the install command or copy again.

To remove a skill, delete its directory from each agent's skills path. For a CLI install, remove the symlink in the agent directory; the canonical copy remains in the clone. There is no repository-level uninstall state to clean up unless the CLI created a `skills-lock.json`, in which case remove the entry with the CLI or delete the lock file after removing the directories.

## Troubleshooting

**Skill is not listed.**

- Confirm the path ends in `skills/<skill-name>/SKILL.md`, with `SKILL.md` spelled exactly.
- Confirm the frontmatter has `name` and `description`.
- Restart the agent or reload its skills.
- Check for a duplicate skill ID from another source. Project skills usually override global ones, and native agent directories usually override compatibility directories.

**Skill loads but the agent ignores it.**

- The description controls auto-invocation. Invoke the skill explicitly by name.
- Some agents only advertise skills at session start. Start a new session after installing.
- If a routed companion skill is missing, `full-dev` should report it. Install the companion or use the fallback path.

**`npx skills` fails.**

- Check `node --version`; the CLI needs Node.js 22.20 or later.
- Run from the clone or pass its absolute path.
- Use `--copy` if the environment cannot create symlinks.

**Windows.**

- Prefer the CLI, which resolves per-agent paths.
- Manual paths live under `%USERPROFILE%`, for example `%USERPROFILE%\.claude\skills`.
- Symlinks require Developer Mode or elevated permissions; use `--copy` otherwise.

## Security

Skills are instructions that can direct an agent to read files, run commands, and change a repository. Review `SKILL.md` and any supporting files before installing a skill from an untrusted source. Prefer pinned commits or tags for shared installations, and keep agent permission rules in place for shell, file, and network access.

This repository contains no executable code. Its skills do instruct agents to run development, git, and package-manager commands, so the usual review applies.
