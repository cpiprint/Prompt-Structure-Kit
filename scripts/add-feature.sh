#!/usr/bin/env bash
set -euo pipefail
FEATURE_NAME="${1:-}"
if [ -z "$FEATURE_NAME" ]; then
  echo "Usage: ./scripts/add-feature.sh "feature name""
  exit 1
fi
node "$(dirname "$0")/add-feature.mjs" "$FEATURE_NAME"
