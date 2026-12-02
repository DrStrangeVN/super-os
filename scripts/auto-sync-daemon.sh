#!/usr/bin/env bash
set -euo pipefail

REAL_HOME="$(python3 -c 'import pwd,os; print(pwd.getpwuid(os.getuid()).pw_dir)' 2>/dev/null || echo "/Users/steven")"
export HOME="$REAL_HOME"
export PATH="/opt/homebrew/bin:/usr/local/bin:$REAL_HOME/.local/bin:/Library/Frameworks/Python.framework/Versions/3.12/bin:/usr/bin:/bin:/usr/sbin:/sbin:$PATH"

LOG_DIR="$REAL_HOME/Library/Logs"
LOG_FILE="$LOG_DIR/super-os-sync.log"
STATE_DIR="$REAL_HOME/.config/super-os"
STATE_FILE="$STATE_DIR/last-sync.json"
LOCK_DIR="/tmp/super-os-sync.lock"
MODE="sync"

for arg in "$@"; do
  case "$arg" in
    --pull-only) MODE="pull-only" ;;
    --sync) MODE="sync" ;;
  esac
done

mkdir -p "$LOG_DIR" "$STATE_DIR"

# Rotate log if > 2MB
if [ -f "$LOG_FILE" ]; then
  LOG_SIZE=$(stat -f%z "$LOG_FILE" 2>/dev/null || stat -c%s "$LOG_FILE" 2>/dev/null || echo 0)
  if [ "$LOG_SIZE" -gt 2097152 ]; then
    mv -f "$LOG_FILE" "$LOG_FILE.1"
  fi
fi

# Non-overlapping lock with stale PID recovery
if ! mkdir "$LOCK_DIR" 2>/dev/null; then
  OLD_PID="$(cat "$LOCK_DIR/pid" 2>/dev/null || true)"
  if [ -n "$OLD_PID" ] && kill -0 "$OLD_PID" 2>/dev/null; then
    echo "[$(date -Iseconds)] Skipping run: lock held by active PID $OLD_PID" >> "$LOG_FILE"
    exit 0
  fi
  rm -rf "$LOCK_DIR"
  mkdir -p "$LOCK_DIR"
fi
echo "$$" > "$LOCK_DIR/pid"
trap 'rm -rf "$LOCK_DIR"' EXIT

START_TS=$(python3 -c 'import time; print(int(time.time()*1000))')
START_ISO=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

EXIT_CODE=0
{
  echo "============================================================"
  echo "[START] $START_ISO mode=$MODE home=$REAL_HOME"
  if [ "$MODE" = "sync" ]; then
    node "$REPO_DIR/scripts/super.mjs" update --sync || EXIT_CODE=$?
  else
    node "$REPO_DIR/scripts/super.mjs" update || EXIT_CODE=$?
  fi
  node "$REPO_DIR/scripts/super.mjs" doctor || EXIT_CODE=$?
  END_ISO=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
  echo "[END]   $END_ISO exit=$EXIT_CODE"
} >> "$LOG_FILE" 2>&1

END_TS=$(python3 -c 'import time; print(int(time.time()*1000))')
DURATION_MS=$((END_TS - START_TS))

cat > "$STATE_FILE" <<EOF
{
  "lastRunAt": "$START_ISO",
  "mode": "$MODE",
  "exitCode": $EXIT_CODE,
  "durationMs": $DURATION_MS,
  "logFile": "$LOG_FILE"
}
EOF

exit $EXIT_CODE
