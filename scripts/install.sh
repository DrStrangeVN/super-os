#!/usr/bin/env bash
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
SKILL_SRC="$REPO_DIR/skills/super-os"
REAL_HOME="$(python3 -c 'import pwd,os; print(pwd.getpwuid(os.getuid()).pw_dir)' 2>/dev/null || echo "$HOME")"

link_both() {
  local dir="$1"
  local src="$2"
  mkdir -p "$dir"
  ln -sfn "$src" "$dir/super-os"
  ln -sfn "$src" "$dir/super"
}

UNIVERSAL_OS="$REAL_HOME/.agents/skills/super-os"
link_both "$REAL_HOME/.agents/skills" "$SKILL_SRC"
link_both "$REAL_HOME/.gemini/config/skills" "$UNIVERSAL_OS"
link_both "$REAL_HOME/.claude/skills" "$UNIVERSAL_OS"
[ -d "$REAL_HOME/.codex" ] && link_both "$REAL_HOME/.codex/skills" "$UNIVERSAL_OS"
if [ "$HOME" != "$REAL_HOME" ] && [ -d "$HOME/.gemini/config/skills" ]; then
  if [ "$(cd "$HOME/.gemini/config/skills" && pwd -P)" != "$(cd "$REAL_HOME/.gemini/config/skills" && pwd -P)" ]; then
    link_both "$HOME/.gemini/config/skills" "$UNIVERSAL_OS"
  fi
fi
SWITCH_ROOT="$REAL_HOME/Library/Application Support/SwitchAntigravity/profiles"
if [ -d "$SWITCH_ROOT" ]; then
  for prof_skills in "$SWITCH_ROOT"/*/agy-home/.gemini/config/skills; do
    [ -d "$prof_skills" ] || continue
    link_both "$prof_skills" "$UNIVERSAL_OS"
  done
fi

BIN_DIR="$REAL_HOME/.local/bin"
mkdir -p "$BIN_DIR"

cat > "$BIN_DIR/super" <<EOF
#!/usr/bin/env bash
exec node "$REPO_DIR/scripts/super.mjs" "\$@"
EOF

cat > "$BIN_DIR/super-os" <<EOF
#!/usr/bin/env bash
exec node "$REPO_DIR/scripts/super.mjs" "\$@"
EOF

cat > "$BIN_DIR/super-os-doctor" <<EOF
#!/usr/bin/env bash
exec bash "$REPO_DIR/scripts/doctor.sh" "\$@"
EOF

cat > "$BIN_DIR/super-os-update" <<EOF
#!/usr/bin/env bash
exec bash "$REPO_DIR/scripts/update.sh" "\$@"
EOF

chmod +x "$BIN_DIR/super" "$BIN_DIR/super-os" "$BIN_DIR/super-os-doctor" "$BIN_DIR/super-os-update"
bash "$REPO_DIR/scripts/doctor.sh"
