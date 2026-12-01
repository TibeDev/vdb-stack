#!/bin/sh
# Link the vdb-stack OpenCode workflow into the current user's config.
# Existing files are moved aside with a .bak.<timestamp> suffix.

set -eu

REPO=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)
CONFIG=${XDG_CONFIG_HOME:-$HOME/.config}/opencode
CAVEMAN=${XDG_CONFIG_HOME:-$HOME/.config}/caveman

backup() {
  dest=$1
  src=$2
  if [ -L "$dest" ] && [ "$(readlink "$dest")" = "$src" ]; then
    return
  fi
  if [ -e "$dest" ] || [ -L "$dest" ]; then
    mv "$dest" "$dest.bak.$(date +%s)"
  fi
}

link() {
  src=$1
  dest=$2
  mkdir -p "$(dirname "$dest")"
  backup "$dest" "$src"
  ln -s "$src" "$dest"
}

mkdir -p "$CONFIG/skills" "$CONFIG/agents" "$CONFIG/plugins" "$CAVEMAN"

for dir in "$REPO"/skills/*; do
  [ -d "$dir" ] || continue
  link "$dir" "$CONFIG/skills/$(basename "$dir")"
done

for file in "$REPO"/opencode/agents/*.md; do
  [ -f "$file" ] || continue
  link "$file" "$CONFIG/agents/$(basename "$file")"
done

link "$REPO/opencode/AGENTS.md" "$CONFIG/AGENTS.md"
link "$REPO/opencode/WORKFLOW.md" "$CONFIG/WORKFLOW.md"
link "$REPO/opencode/caveman.json" "$CAVEMAN/config.json"
link "$REPO/opencode/plugins/safety-guard" "$CONFIG/plugins/safety-guard"

cat <<EOF
Linked skills, agents, AGENTS.md, WORKFLOW.md, caveman default, and safety hook.

Still required:
1. Install the caveman plugin at $CONFIG/plugins/caveman.
2. Add this plugin array to $CONFIG/opencode.json:
   ["./plugins/caveman", "./plugins/safety-guard", "@dietrichgebert/ponytail", "@tarquinen/opencode-dcp@latest"]
3. Set "session": { "permissions": "prompt" } in $CONFIG/cli.json.
4. Restart OpenCode.
EOF
