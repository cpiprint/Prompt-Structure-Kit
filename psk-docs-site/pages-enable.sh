#!/usr/bin/env bash
set -e
OWNER="mrterrycarson"
REPO="Prompt-Structure-Kit"
gh auth status || gh auth login
# Set Pages to 'Deploy from a branch' with /docs path
gh api -X PUT "repos/$OWNER/$REPO/pages" -f build_type="legacy" >/dev/null || true
gh api -X POST "repos/$OWNER/$REPO/pages" -f source[branch]="main" -f source[path]="/docs" >/dev/null || true
echo "✅ GitHub Pages configured: https://$OWNER.github.io/$REPO/"