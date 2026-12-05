#!/usr/bin/env bash
# Set up the complete vdb-stack for the current user.
# Usage: setup.sh [--check] [--yes] [--update]

set -euo pipefail

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
REPO_ROOT=$(CDPATH= cd -- "$SCRIPT_DIR/../.." && pwd)
CONFIG=${XDG_CONFIG_HOME:-$HOME/.config}/opencode
CAVEMAN_CONFIG_DIR=${XDG_CONFIG_HOME:-$HOME/.config}/caveman

CHECK_ONLY=0
ASSUME_YES=0
UPDATE=0
FAILURES=0

usage() {
  cat <<'EOF'
Usage: setup.sh [--check] [--yes] [--update]

  --check   Report what is missing. Change nothing.
  --yes     Apply without the confirmation prompt.
  --update  Refresh external skills that already exist.
            Without it, existing external skills are skipped.

The setup writes global agent configuration under ~/.config and ~/.claude.
It backs up opencode.json and cli.json before merging.
EOF
}

while [ $# -gt 0 ]; do
  case "$1" in
    --check) CHECK_ONLY=1 ;;
    --yes) ASSUME_YES=1 ;;
    --update) UPDATE=1 ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown option: $1" >&2; usage >&2; exit 2 ;;
  esac
  shift
done

say() { printf '%s\n' "$*"; }
warn() { printf 'WARN: %s\n' "$*" >&2; FAILURES=$((FAILURES + 1)); }

need() {
  command -v "$1" >/dev/null 2>&1 || {
    echo "Missing required command: $1" >&2
    exit 1
  }
}

need node
need npx
need git

node -e 'const [a,b]=process.versions.node.split(".").map(Number); process.exit(a>22||(a===22&&b>=20)?0:1)' || {
  echo "Node.js 22.20 or later is required. Found $(node --version)." >&2
  exit 1
}

[ -f "$REPO_ROOT/skills/full-dev/SKILL.md" ] || {
  echo "Cannot find the vdb-stack repository from $SCRIPT_DIR" >&2
  exit 1
}

skill_present() {
  local name=$1
  local base
  for base in "$CONFIG/skills" "$HOME/.agents/skills" "$HOME/.claude/skills"; do
    [ -f "$base/$name/SKILL.md" ] && return 0
  done
  return 1
}

install_skill() {
  local source=$1
  local name=$2
  if skill_present "$name"; then
    if [ "$UPDATE" -eq 1 ]; then
      say "Updating $name"
      if ! npx -y skills add "$source" --skill "$name" --global --yes -a opencode -a claude-code; then
        warn "could not update $name from $source"
      fi
    else
      say "Skipping $name (already present; use --update to refresh)"
    fi
    return
  fi
  say "Installing $name"
  if ! npx -y skills add "$source" --skill "$name" --global --yes -a opencode -a claude-code; then
    warn "could not install $name from $source"
  fi
}

install_impeccable() {
  if [ -f "$CONFIG/skills/impeccable/SKILL.md" ] || [ -f "$HOME/.agents/skills/impeccable/SKILL.md" ]; then
    if [ "$UPDATE" -eq 1 ]; then
      say "Updating impeccable"
      if ! npx -y impeccable@latest update; then
        warn "could not update impeccable; run: npx impeccable update"
      fi
    else
      say "Skipping impeccable (already present; use --update to refresh)"
    fi
    return
  fi
  say "Installing impeccable"
  if ! npx -y impeccable@latest install --providers=opencode --scope=global; then
    warn "impeccable installer failed; trying the skills CLI"
    if ! npx -y skills add pbakaus/impeccable --skill impeccable --global --yes -a opencode -a claude-code; then
      warn "could not install impeccable"
    fi
  fi
}

backup() {
  local file=$1
  [ -e "$file" ] || [ -L "$file" ] || return 0
  local target="$file.bak.$(date +%s)"
  mv "$file" "$target"
  say "Backed up $file to $target"
}

link_claude_skills() {
  local claude_skills="$HOME/.claude/skills"
  mkdir -p "$claude_skills"
  local dir dest
  for dir in "$REPO_ROOT"/skills/*; do
    [ -d "$dir" ] || continue
    dest="$claude_skills/$(basename "$dir")"
    if [ -L "$dest" ] && [ "$(readlink "$dest")" = "$dir" ]; then
      continue
    fi
    if [ -e "$dest" ] || [ -L "$dest" ]; then
      backup "$dest"
    fi
    ln -s "$dir" "$dest"
    say "Linked $(basename "$dir") into $claude_skills"
  done
}

merge_opencode_json() {
  local file="$CONFIG/opencode.json"
  local tmp="$file.vdb-stack.tmp"
  node - "$file" "$tmp" <<'NODE'
const fs = require('fs');
const [src, dst] = process.argv.slice(2);
let config = {};
if (fs.existsSync(src)) {
  config = JSON.parse(fs.readFileSync(src, 'utf8'));
}
config.plugin = Array.isArray(config.plugin) ? config.plugin : [];
for (const entry of [
  './plugins/caveman',
  './plugins/safety-guard',
  '@dietrichgebert/ponytail',
  '@tarquinen/opencode-dcp@latest',
]) {
  if (!config.plugin.includes(entry)) config.plugin.push(entry);
}
const cavemanMcp = process.env.HOME + '/.caveman/bin/caveman-mcp';
if (fs.existsSync(cavemanMcp)) {
  config.mcp = config.mcp || {};
  if (!config.mcp.caveman) {
    config.mcp.caveman = { type: 'local', command: [cavemanMcp], enabled: true };
  }
}
fs.writeFileSync(dst, JSON.stringify(config, null, 2) + '\n');
NODE
  if [ -f "$file" ] && cmp -s "$file" "$tmp"; then
    rm -f "$tmp"
    say "opencode.json already has the required plugins"
  else
    backup "$file"
    mv "$tmp" "$file"
    say "Merged the plugin list into $file"
  fi
}

merge_cli_json() {
  local file="$CONFIG/cli.json"
  local tmp="$file.vdb-stack.tmp"
  node - "$file" "$tmp" <<'NODE'
const fs = require('fs');
const [src, dst] = process.argv.slice(2);
let config = {};
if (fs.existsSync(src)) {
  config = JSON.parse(fs.readFileSync(src, 'utf8'));
}
config.session = config.session || {};
config.session.permissions = 'prompt';
fs.writeFileSync(dst, JSON.stringify(config, null, 2) + '\n');
NODE
  if [ -f "$file" ] && cmp -s "$file" "$tmp"; then
    rm -f "$tmp"
    say "cli.json already prompts for permissions"
  else
    backup "$file"
    mv "$tmp" "$file"
    say "Set session.permissions to prompt in $file"
  fi
}

check_path() {
  local label=$1
  local path=$2
  if [ -e "$path" ] || [ -L "$path" ]; then
    say "  ok   $label"
  else
    say "  MISS $label -> $path"
    FAILURES=$((FAILURES + 1))
  fi
}

check_skill() {
  local name=$1
  if skill_present "$name"; then
    say "  ok   skill: $name"
  else
    say "  MISS skill: $name"
    FAILURES=$((FAILURES + 1))
  fi
}

verify() {
  say "Verifying the vdb-stack setup"
  check_path "AGENTS.md" "$CONFIG/AGENTS.md"
  check_path "WORKFLOW.md" "$CONFIG/WORKFLOW.md"
  check_path "caveman plugin" "$CONFIG/plugins/caveman"
  check_path "safety guard" "$CONFIG/plugins/safety-guard"

  for file in "$REPO_ROOT"/opencode/agents/*.md; do
    [ -f "$file" ] || continue
    check_path "agent $(basename "$file")" "$CONFIG/agents/$(basename "$file")"
  done

  for dir in "$REPO_ROOT"/skills/*; do
    [ -d "$dir" ] || continue
    check_skill "$(basename "$dir")"
  done

  for name in deslop thermo-nuclear-code-quality-review migrate-oxlint-config \
    improve-codebase-architecture codebase-design grilling domain-modeling \
    impeccable better-interface design-taste-frontend frontend-design \
    no-ai-slop unslop caveman-commit; do
    check_skill "$name"
  done

  if [ -f "$CAVEMAN_CONFIG_DIR/config.json" ] && \
    node -e 'const c=require(process.argv[1]); process.exit(c.defaultMode==="ultracave"?0:1)' \
      "$CAVEMAN_CONFIG_DIR/config.json" 2>/dev/null; then
    say "  ok   caveman defaultMode ultracave"
  else
    say "  MISS caveman defaultMode ultracave"
    FAILURES=$((FAILURES + 1))
  fi

  if [ -f "$CONFIG/opencode.json" ] && \
    node -e '
      const c=require(process.argv[1]);
      const need=["./plugins/caveman","./plugins/safety-guard","@dietrichgebert/ponytail","@tarquinen/opencode-dcp@latest"];
      process.exit(need.every(x=>(c.plugin||[]).includes(x))?0:1);
    ' "$CONFIG/opencode.json" 2>/dev/null; then
    say "  ok   opencode plugin list"
  else
    say "  MISS opencode plugin list"
    FAILURES=$((FAILURES + 1))
  fi

  if [ -f "$CONFIG/opencode.json" ] && \
    node -e 'const c=require(process.argv[1]); process.exit(c.mcp&&c.mcp.caveman?0:1)' \
      "$CONFIG/opencode.json" 2>/dev/null; then
    say "  ok   caveman MCP entry"
  else
    say "  MISS caveman MCP entry"
    FAILURES=$((FAILURES + 1))
  fi

  if [ -f "$CONFIG/cli.json" ] && \
    node -e 'const c=require(process.argv[1]); process.exit(c.session&&c.session.permissions==="prompt"?0:1)' \
      "$CONFIG/cli.json" 2>/dev/null; then
    say "  ok   session permissions prompt"
  else
    say "  MISS session permissions prompt"
    FAILURES=$((FAILURES + 1))
  fi
}

if [ "$CHECK_ONLY" -eq 1 ]; then
  FAILURES=0
  verify
  if [ "$FAILURES" -gt 0 ]; then
    say ""
    say "$FAILURES item(s) missing or incomplete."
    exit 1
  fi
  say ""
  say "The complete vdb-stack setup is present."
  exit 0
fi

cat <<EOF
This will set up the complete vdb-stack for $USER:

  Repository: $REPO_ROOT
  OpenCode config: $CONFIG
  Caveman config: $CAVEMAN_CONFIG_DIR

It installs or links:
  - vdb-stack skills, agents, AGENTS.md, WORKFLOW.md, safety guard
  - caveman plugin, skills, MCP, and ultracave default
  - ponytail and opencode-dcp
  - deslop, thermo-nuclear-code-quality-review, migrate-oxlint-config
  - improve-codebase-architecture, codebase-design, grilling, domain-modeling
  - impeccable, jakubkrehel/skills, design-taste-frontend
  - frontend-design, no-ai-slop, unslop

Existing files are backed up. Existing third-party skills are skipped unless --update is passed.
EOF

if [ "$ASSUME_YES" -ne 1 ]; then
  printf 'Apply this setup? [y/N] '
  read -r answer
  case "$answer" in
    y|Y|yes|YES) ;;
    *) say "Aborted."; exit 1 ;;
  esac
fi

mkdir -p "$CONFIG/skills" "$CONFIG/agents" "$CONFIG/plugins" "$CAVEMAN_CONFIG_DIR"

if [ ! -d "$CONFIG/plugins/caveman" ]; then
  say "Installing the caveman OpenCode plugin"
  if ! npx -y github:JuliusBrussee/caveman -- --only opencode; then
    warn "caveman installer failed; install it manually, then rerun this script"
  fi
elif [ "$UPDATE" -eq 1 ]; then
  say "Updating the caveman OpenCode plugin"
  if ! npx -y github:JuliusBrussee/caveman -- --only opencode; then
    warn "caveman update failed; run: npx -y github:JuliusBrussee/caveman -- --only opencode"
  fi
else
  say "Skipping the caveman plugin (already present; use --update to refresh)"
fi

say "Linking the vdb-stack skills, agents, workflow, and safety guard"
bash "$REPO_ROOT/opencode/install.sh"

say "Linking the vdb-stack skills for Claude Code"
link_claude_skills

merge_opencode_json
merge_cli_json

install_skill "https://github.com/cursor/plugins" deslop
install_skill "https://github.com/cursor/plugins" thermo-nuclear-code-quality-review
install_skill "https://github.com/cloudflare/oxlint-config" migrate-oxlint-config
install_skill "https://github.com/mattpocock/skills" improve-codebase-architecture
install_skill "https://github.com/mattpocock/skills" codebase-design
install_skill "https://github.com/mattpocock/skills" grilling
install_skill "https://github.com/mattpocock/skills" domain-modeling
install_skill "https://github.com/Leonxlnx/taste-skill" design-taste-frontend
install_skill "https://github.com/anthropics/skills" frontend-design
install_skill "https://github.com/petergyang/no-ai-slop" no-ai-slop
install_skill "https://github.com/heydamir/unslop" unslop

if skill_present better-interface; then
  if [ "$UPDATE" -eq 1 ]; then
    say "Updating jakubkrehel/skills"
    if ! npx -y skills add jakubkrehel/skills --global --yes -a opencode -a claude-code; then
      warn "could not update jakubkrehel/skills"
    fi
  else
    say "Skipping jakubkrehel/skills (already present; use --update to refresh)"
  fi
else
  say "Installing jakubkrehel/skills"
  if ! npx -y skills add jakubkrehel/skills --global --yes -a opencode -a claude-code; then
    warn "could not install jakubkrehel/skills"
  fi
fi

install_impeccable

say ""
FAILURES=0
verify
say ""

if [ "$FAILURES" -gt 0 ]; then
  say "$FAILURES item(s) still missing. Read the warnings above, then rerun with --check."
  exit 1
fi

cat <<'EOF'
Setup complete.

Restart OpenCode. Then verify:
  1. The mode is ultracave without a manual prompt.
  2. Ponytail is active at level ultra.
  3. full-dev, build-and-stop, plan, ui-design, and finish-branch are listed.
  4. rm -rf / is blocked by the safety guard.
EOF
