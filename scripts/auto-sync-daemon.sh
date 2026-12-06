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
PROJECTS_ROOT="$(cd "$REPO_DIR/.." && pwd)"

commit_pure_sync_updates() {
  python3 - "$REPO_DIR/registry.json" "$PROJECTS_ROOT" <<'PY'
import json, pathlib, re, subprocess, sys

reg = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding="utf-8"))
projects_root = pathlib.Path(sys.argv[2])
SYNC_RE = re.compile(
    r"^(skills/[^/]+/engines/|sources\.lock\.json$|UPSTREAM-WATCH\.md$|upstreams\.lock\.json$|vendor/upstreams/)"
)

for hub in reg.get("hubs", []):
    repo = projects_root / hub["repoDir"]
    if not (repo / ".git").exists():
        continue
    st = subprocess.run(["git", "-C", str(repo), "status", "--porcelain"], text=True, capture_output=True)
    lines = [l for l in st.stdout.splitlines() if l.strip()]
    if not lines:
        continue
    paths = []
    non_sync = []
    for line in lines:
        raw = line[3:].strip()
        if " -> " in raw:
            raw = raw.split(" -> ", 1)[1].strip()
        raw = raw.strip('"')
        if SYNC_RE.match(raw):
            paths.append(raw)
        else:
            non_sync.append(raw)
    if non_sync:
        print(f"[SKIP-COMMIT] {hub['id']}: has non-sync local changes ({', '.join(non_sync[:3])})")
        continue
    doc = subprocess.run(["bash", str(repo / hub["doctorScript"])], capture_output=True, text=True)
    if doc.returncode != 0:
        print(f"[SKIP-COMMIT] {hub['id']}: doctor failed; leaving changes uncommitted")
        continue
    subprocess.run(["git", "-C", str(repo), "add", "--", *paths], check=True)
    msg = "chore(sync): auto-sync upstream engines [skip ci]"
    subprocess.run(["git", "-C", str(repo), "commit", "-m", msg], check=True)
    pull = subprocess.run(["git", "-C", str(repo), "pull", "--rebase", "origin", "main"], text=True, capture_output=True)
    if pull.returncode != 0:
        subprocess.run(["git", "-C", str(repo), "rebase", "--abort"], capture_output=True)
        print(f"[WARN] {hub['id']}: rebase conflict during sync; kept local commit")
        continue
    push = subprocess.run(["git", "-C", str(repo), "push", "origin", "main"], text=True, capture_output=True)
    if push.returncode == 0:
        print(f"[SYNC-PUSH] {hub['id']}: committed & pushed pure upstream sync ({len(paths)} paths)")
    else:
        print(f"[WARN] {hub['id']}: committed locally, push failed: {push.stderr.strip()}")
PY
}

EXIT_CODE=0
{
  echo "============================================================"
  echo "[START] $START_ISO mode=$MODE home=$REAL_HOME"
  if [ "$MODE" = "sync" ]; then
    node "$REPO_DIR/scripts/super.mjs" update --sync || EXIT_CODE=$?
    commit_pure_sync_updates || EXIT_CODE=$?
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
