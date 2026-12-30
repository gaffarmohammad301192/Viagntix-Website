#!/bin/sh
# Pull newest main for the static marketing site. No Docker rebuild.
set -eu
cd "$(dirname "$0")/.."
BRANCH="${DEPLOY_BRANCH:-main}"
exec 9>"${TMPDIR:-/tmp}/website-deploy.lock"
flock -n 9 || { echo "a deploy is already running"; exit 0; }
git fetch --quiet origin "$BRANCH"
current=$(git rev-parse HEAD)
target=$(git rev-parse "origin/$BRANCH")
[ "$current" = "$target" ] && exit 0
echo "deploying $(git log -1 --format="%h %s" "$target")"
git reset --hard --quiet "$target"
echo "live: $(git rev-parse --short HEAD)"
