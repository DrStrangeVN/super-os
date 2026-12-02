#!/usr/bin/env bash
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
REAL_HOME="$(python3 -c 'import pwd,os; print(pwd.getpwuid(os.getuid()).pw_dir)' 2>/dev/null || echo "$HOME")"
ERRORS=0
for name in super-os super; do
  for base in "$REAL_HOME/.agents/skills" "$REAL_HOME/.gemini/config/skills" "$REAL_HOME/.claude/skills"; do
    p="$base/$name"
    [ -L "$p" ] && [ -f "$p/SKILL.md" ] && echo "[OK] link: $p" || { echo "[MISSING] $p"; ERRORS=$((ERRORS+1)); }
  done
done
[ -s "$REPO_DIR/skills/super-os/SKILL.md" ] || { echo "[MISSING] SKILL.md"; ERRORS=$((ERRORS+1)); }
SIZE=$(wc -c < "$REPO_DIR/skills/super-os/SKILL.md" | tr -d ' ')
[ "$SIZE" -le 8192 ] && echo "[OK] SKILL.md size=$SIZE bytes <= 8192" || { echo "[ERR] SKILL.md too large: $SIZE"; ERRORS=$((ERRORS+1)); }
node --check "$REPO_DIR/scripts/super.mjs" || ERRORS=$((ERRORS+1))
bash -n "$REPO_DIR/scripts/auto-sync-daemon.sh" || ERRORS=$((ERRORS+1))
node "$REPO_DIR/scripts/super.mjs" --self-test || ERRORS=$((ERRORS+1))
[ "$ERRORS" -eq 0 ] && echo "Doctor finished cleanly." || exit 1
