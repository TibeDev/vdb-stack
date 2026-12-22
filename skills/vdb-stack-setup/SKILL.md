---
name: vdb-stack-setup
description: Set up or repair the complete vdb-stack on a machine. Installs the vdb-stack skills, the exact OpenCode workflow, caveman and ponytail, the safety hook, companion design and review skills from their upstream sources, and verifies every path.
---

# Set up the complete vdb-stack

Use this skill on a new machine, after a fresh OpenCode install, or when the workflow, plugins, or companion skills have drifted.

The setup is global for the current user. It writes to `~/.config/opencode`, `~/.config/caveman`, `~/.claude/skills`, and `~/.agents/skills`.

## What the setup installs

### From this repository

- The vdb-stack skills, including `brainstorm`, `smooth-brain`, `roast`, `full-dev`, `build-and-stop`, `plan`, `finish-branch`, `ship`, `readme`, `ui-check`, and this setup skill.
- `AGENTS.md`, `WORKFLOW.md`, the three `cavecrew` agents, and the safety-guard plugin.
- `~/.config/caveman/config.json` with `defaultMode: "ultracave"`.

### OpenCode plugins

- Caveman, including the OpenCode plugin, the caveman skills, the MCP entry, and the `AGENTS.md` caveman block.
- Ponytail (`@dietrichgebert/ponytail`), which injects the ruleset at level ultra.
- OpenCode DCP (`@tarquinen/opencode-dcp@latest`).
- The vdb-stack safety guard.

### Companion skills from upstream

- `deslop` and `thermo-nuclear-code-quality-review` from `cursor/plugins`.
- `migrate-oxlint-config` from `cloudflare/oxlint-config`.
- `improve-codebase-architecture`, `codebase-design`, `grilling`, and `domain-modeling` from `mattpocock/skills`.
- The `jakubkrehel/skills` collection, including `better-interface`, as an optional UI skill.
- `design-taste-frontend` from `Leonxlnx/taste-skill` and `frontend-design` from `anthropics/skills` for the remaining optional workflows.
- `unslop` from `heydamir/unslop` as an optional UI refine skill.
- `caveman-commit` comes with the caveman install.

## Procedure

1. Read `skills/vdb-stack-setup/setup.sh` before running it. Do not run an unreviewed script from an untrusted copy.
2. Run the read-only check:

   ```bash
   bash skills/vdb-stack-setup/setup.sh --check
   ```

3. Show the user what is missing and what will be installed or changed. Ask for approval before applying. The setup changes global agent configuration and installs third-party skills.
4. Apply after approval:

   ```bash
   bash skills/vdb-stack-setup/setup.sh --yes
   ```

5. To refresh external skills that already exist, add `--update`. Without it, existing third-party skills are skipped and never overwritten silently.
6. Restart OpenCode, then run the verification listed below.

The script backs up `opencode.json` and `cli.json` before merging them. `opencode/install.sh` backs up conflicting workflow files. Existing external skills are left alone unless `--update` is passed.

## Manual fallback

If the script cannot run, apply the same steps by hand:

```bash
# 1. Caveman plugin, skills, MCP, and AGENTS block
npx -y github:JuliusBrussee/caveman -- --only opencode

# 2. vdb-stack skills, agents, workflow, safety hook, caveman default
#    Run this from the repository root.
bash opencode/install.sh

# 3. Companion skills
npx -y skills add https://github.com/cursor/plugins --skill deslop --global --yes
npx -y skills add https://github.com/cursor/plugins --skill thermo-nuclear-code-quality-review --global --yes
npx -y skills add https://github.com/cloudflare/oxlint-config --skill migrate-oxlint-config --global --yes
npx -y skills add mattpocock/skills --skill improve-codebase-architecture --global --yes
npx -y skills add mattpocock/skills --skill codebase-design --global --yes
npx -y skills add mattpocock/skills --skill grilling --global --yes
npx -y skills add mattpocock/skills --skill domain-modeling --global --yes
npx -y skills add jakubkrehel/skills --global --yes
npx -y skills add Leonxlnx/taste-skill --skill design-taste-frontend --global --yes
npx -y skills add anthropics/skills --skill frontend-design --global --yes
npx -y skills add heydamir/unslop --skill unslop --global --yes

# 4. Plugins and permissions in ~/.config/opencode/opencode.json and cli.json
#    Use the array and key shown by opencode/install.sh, or rerun the script.
```

Add the agents you use to each `npx skills add` command with `-a opencode -a claude-code` when the CLI does not detect them. The setup script targets `opencode` and `claude-code` explicitly.

## Verify the setup

```bash
ls -l ~/.config/opencode/AGENTS.md
ls -l ~/.config/opencode/WORKFLOW.md
ls ~/.config/opencode/agents/*.md
ls ~/.config/opencode/skills/*/SKILL.md
ls ~/.config/opencode/plugins/caveman
cat ~/.config/caveman/config.json
```

Then check the running session:

- The mode is `ultracave` without a manual prompt.
- Ponytail is active at level `ultra`.
- `brainstorm`, `smooth-brain`, `roast`, `full-dev`, `build-and-stop`, `plan`, and `finish-branch` are listed.
- `brainstorm` hands its settled summary to `plan` in-session; `plan` skips clarification the summary answers.
- `roast` asks target, focus, and depth, then routes to `cavecrew-reviewer`, `thermo-nuclear-code-quality-review`, `improve-codebase-architecture`, or `codebase-design`.
- A destructive command such as `rm -rf /` is blocked by the safety guard.
- `thermo-nuclear-code-quality-review` runs only when requested or approved at `finish-branch`.
- `improve-codebase-architecture` runs only on request.
- `ui-check` runs headless with no visible window and warns before starting the dev server or headless browser.

## Rules

- Do not silently overwrite an existing skill or config. Back it up or skip it.
- Do not install a second copy of a skill with the same ID in a higher-precedence path unless the user asks.
- Do not claim a step succeeded without checking its exit status or the final path.
- If a source or CLI flag has changed, stop and report the exact failing command. Do not guess a replacement.
- Keep third-party skills out of this repository. Only the vdb-stack's own skills live in `skills/`.
