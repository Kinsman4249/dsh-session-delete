#!/usr/bin/env bash
#
# Refresh @xrn1997/dsh-session-delete from a new pristine npm package.
# Run only when a DSH update causes an incompatibility.
#
# Usage:
#   scripts/refresh-npm.sh <new-version>
#
set -euo pipefail

if [ $# -ne 1 ]; then
  echo "Usage: scripts/refresh-npm.sh <new-version>" >&2
  exit 1
fi
NEW_VERSION="$1"
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_DIR"

if [ -n "$(git status --porcelain)" ]; then
  echo "ERROR working tree is dirty; commit or stash first" >&2
  exit 1
fi

PKG="$(jq -r .name package.json)"
OLD_VERSION="$(git describe --tags --abbrev=0 --match 'upstream/*' | sed 's|^upstream/||')"
TMP="$(mktemp -d)"
cleanup() { rm -rf "$TMP" "$TMP/keep"; }
trap cleanup EXIT
mkdir -p "$TMP/keep"

KEEP_PATHS=(AGENTS.md UPSTREAM.md CHANGELOG.md patches scripts .gitignore pnpm-workspace.yaml)

npm pack "$PKG@$NEW_VERSION" --pack-destination "$TMP"
TGZ="$(ls "$TMP"/*.tgz)"
tar -xzf "$TGZ" -C "$TMP"

for p in "${KEEP_PATHS[@]}"; do
  if [ -e "$p" ]; then
    mkdir -p "$TMP/keep/$(dirname "$p")"
    cp -a "$p" "$TMP/keep/$p"
  fi
done

for entry in $(ls -A); do
  case "$entry" in
    .git|AGENTS.md|UPSTREAM.md|CHANGELOG.md|patches|scripts|.gitignore|pnpm-workspace.yaml) ;;
    *) rm -rf "$entry" ;;
  esac
done

cp -a "$TMP/package/." .

for p in "${KEEP_PATHS[@]}"; do
  if [ -e "$TMP/keep/$p" ]; then
    mkdir -p "$(dirname "$p")"
    cp -a "$TMP/keep/$p" "$p"
  fi
done

python3 -c '
import re, sys
p, old, new = sys.argv[1:4]
text = open(p, encoding="utf-8").read()
text = re.sub(r"Pinned version: `[^`]*`", f"Pinned version: `{new}`", text)
text = re.sub(r"Baseline tag: `upstream/[^`]*`", f"Baseline tag: `upstream/{new}`", text)
open(p, "w", encoding="utf-8").write(text)
' UPSTREAM.md "$OLD_VERSION" "$NEW_VERSION"

git add -A
git commit -m "Import npm package $PKG@$NEW_VERSION"
git tag -a "upstream/$NEW_VERSION" -m "upstream/$NEW_VERSION"

for patch in patches/*.patch; do
  [ -e "$patch" ] || continue
  git apply --check "$patch"
  git apply "$patch"
done
if ! git diff --quiet; then
  git add -A
  git commit -m "Reapply local patches for $NEW_VERSION"
fi

echo "Baseline updated to $PKG@$NEW_VERSION (tag upstream/$NEW_VERSION)."
echo "Next: pnpm install, upstream build/test steps when source changes, update compatibility fields, then commit/push."
