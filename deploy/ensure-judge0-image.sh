#!/usr/bin/env bash
# Make sure the slim Judge0 image exists on this machine, using the cheapest route:
#   1. already here                      -> nothing to do
#   2. published in a registry           -> pull it (about 1 GB download)
#   3. otherwise                         -> build it from the stock image (about 14 GB download, then shrink)
#
# Publish the image once with ./publish-judge0-slim.sh --push <registry/name:tag> and set JUDGE0_SLIM_REMOTE to that name.
set -euo pipefail

IMAGE="${JUDGE0_IMAGE:-playlogix/judge0-slim:cgv2}"
REMOTE="${JUDGE0_SLIM_REMOTE:-ghcr.io/techwros-200/judge0-slim:cgv2}"
HERE="$(cd "$(dirname "$0")" && pwd)"

if docker image inspect "$IMAGE" >/dev/null 2>&1; then
  echo "Slim Judge0 image $IMAGE is already here."
  exit 0
fi

echo "Looking for a published slim image: $REMOTE"
if docker pull --platform linux/amd64 "$REMOTE" >/dev/null 2>&1; then
  docker tag "$REMOTE" "$IMAGE"
  echo "Pulled $REMOTE and tagged it $IMAGE."
  exit 0
fi

echo "No published slim image found; building it from the stock Judge0 image (one-time, about 14 GB)."
exec "$HERE/slim-judge0.sh" --prune-source "$IMAGE"
