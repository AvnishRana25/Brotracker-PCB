#!/usr/bin/env bash
# Push every non-empty var from .env into Vercel as Production env vars.
# Requires: `vercel login` done, and the project linked (run `vercel link` first).
# Re-running: removes the existing var, then re-adds it (idempotent).
set -euo pipefail

ENV_FILE="${1:-.env}"
TARGET="${2:-production}"

if [ ! -f "$ENV_FILE" ]; then
  echo "No $ENV_FILE found" >&2
  exit 1
fi

while IFS= read -r line || [ -n "$line" ]; do
  # skip blanks and comments
  case "$line" in ''|\#*) continue;; esac
  # match  KEY="value"  or  KEY=value  (ignore trailing inline comment)
  if [[ "$line" =~ ^([A-Za-z_][A-Za-z0-9_]*)=\"([^\"]*)\" ]]; then
    key="${BASH_REMATCH[1]}"; val="${BASH_REMATCH[2]}"
  elif [[ "$line" =~ ^([A-Za-z_][A-Za-z0-9_]*)=([^#[:space:]]+) ]]; then
    key="${BASH_REMATCH[1]}"; val="${BASH_REMATCH[2]}"
  else
    continue
  fi
  # skip empty values
  [ -z "$val" ] && { echo "skip  $key (empty)"; continue; }
  # skip DB vars — provided by the Vercel<->Neon integration, don't clobber
  case "$key" in DATABASE_URL|DIRECT_DATABASE_URL) echo "skip  $key (Neon integration owns this)"; continue;; esac

  # remove if present (ignore failure), then add
  vercel env rm "$key" "$TARGET" -y >/dev/null 2>&1 || true
  printf '%s' "$val" | vercel env add "$key" "$TARGET" >/dev/null
  echo "set   $key -> $TARGET"
done < "$ENV_FILE"

echo "Done. Verify with: vercel env ls"
