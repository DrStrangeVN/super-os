#!/usr/bin/env bash
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
SELF_ONLY=0
PASS_ARGS=()
for arg in "$@"; do
  case "$arg" in
    -h|--help)
      echo "Usage: super-os-update [--sync] [--hub <id>] [--self-only]"
      exit 0
      ;;
    --self-only) SELF_ONLY=1 ;;
    *) PASS_ARGS+=("$arg") ;;
  esac
done
if [ -d "$REPO_DIR/.git" ] && [ -z "$(git -C "$REPO_DIR" status --porcelain)" ]; then
  git -C "$REPO_DIR" remote get-url origin >/dev/null 2>&1 && git -C "$REPO_DIR" pull --ff-only
fi
if [ "$SELF_ONLY" -eq 1 ]; then
  bash "$REPO_DIR/scripts/doctor.sh"
  exit 0
fi
exec node "$REPO_DIR/scripts/super.mjs" update "${PASS_ARGS[@]}"
