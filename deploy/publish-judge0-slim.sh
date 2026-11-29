#!/usr/bin/env bash
# Share the slim Judge0 image (about 3.6 GB) with someone, so they skip the 14 GB download and the shrinking.
#
#   ./publish-judge0-slim.sh --file                       # writes ~/judge0-slim-cgv2.tar.gz (a file you can send)
#   ./publish-judge0-slim.sh --file /path/to/out.tar.gz   # choose where
#   ./publish-judge0-slim.sh --push ghcr.io/<user>/judge0-slim:cgv2   # publish to GitHub's container registry
#
# The receiver loads a file with:   gunzip -c judge0-slim-cgv2.tar.gz | docker load
# or pulls a published image with:  docker pull ghcr.io/<user>/judge0-slim:cgv2
# then runs the compose setup with JUDGE0_IMAGE=<that image name> (see docker-compose.yml).
#
# The image is x86 (linux/amd64) and is made from the community Judge0 image, which is GPL-3.0 software with
# many compilers under their own licences. Keep that in mind before publishing it anywhere public.
set -euo pipefail

IMAGE="${JUDGE0_IMAGE:-playlogix/judge0-slim:cgv2}"
HERE="$(cd "$(dirname "$0")" && pwd)"
MODE=""; TARGET=""
while [ $# -gt 0 ]; do
  case "$1" in
    --file) MODE=file; if [ "${2:-}" ] && [ "${2#--}" = "$2" ]; then TARGET="$2"; shift; fi ;;
    --push) MODE=push; TARGET="${2:?--push needs an image name, for example ghcr.io/youruser/judge0-slim:cgv2}"; shift ;;
    *) echo "unknown option: $1"; exit 1 ;;
  esac
  shift
done
[ -n "$MODE" ] || { sed -n '2,13p' "$0" | sed 's/^# \{0,1\}//'; exit 1; }

docker image inspect "$IMAGE" >/dev/null 2>&1 || { echo "Image $IMAGE not found here; building it first."; "$HERE/slim-judge0.sh" "$IMAGE"; }

if [ "$MODE" = file ]; then
  OUT="${TARGET:-$HOME/judge0-slim-cgv2.tar.gz}"
  echo "Writing $OUT (this takes a few minutes)..."
  docker save "$IMAGE" | gzip -c > "$OUT"
  gzip -t "$OUT"
  echo "Done: $OUT ($(du -h "$OUT" | cut -f1))"
  if command -v shasum >/dev/null; then echo "sha256: $(shasum -a 256 "$OUT" | cut -d' ' -f1)"; fi
  echo "The receiver runs:  gunzip -c $(basename "$OUT") | docker load"
  exit 0
fi

# --push
REGISTRY="${TARGET%%/*}"
USER_NAME="$(printf '%s' "$TARGET" | cut -d/ -f2)"
TOKEN="${REGISTRY_TOKEN:-}"
if [ -z "$TOKEN" ]; then
  [ -t 0 ] || { echo "Run this in a real terminal so it can ask for your token, or set REGISTRY_TOKEN."; exit 1; }
  read -r -s -p "Token for $REGISTRY (for GitHub: a classic token with the write:packages permission): " TOKEN; echo
fi
printf '%s' "$TOKEN" | docker login "$REGISTRY" -u "$USER_NAME" --password-stdin
unset TOKEN
docker tag "$IMAGE" "$TARGET"
docker push "$TARGET"
echo "Pushed $TARGET"
echo "On GitHub the package starts private: open github.com/$USER_NAME?tab=packages, choose the package, Package settings, change visibility to Public, so others can pull it without logging in."
