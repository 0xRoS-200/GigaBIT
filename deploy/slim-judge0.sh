#!/usr/bin/env bash
# Build a much smaller Judge0 image that keeps only what PlayLogix runs: Python 3.8, JavaScript (Node 12),
# C and C++ (GCC 9.2), Java 13, plus Judge0's own Ruby. The stock image carries ~60 languages (about 14 GB).
#
#   ./slim-judge0.sh                       # builds playlogix/judge0-slim:cgv2
#   ./slim-judge0.sh my/repo:tag           # choose the name (for example to push it to a registry)
#   ./slim-judge0.sh --prune-source        # also delete the 14 GB original image afterwards
#
# How it works: deleting files in a Docker build only hides them in a later layer, so the script removes
# the unused compilers inside a container and then flattens that container into a fresh single-layer image.
# Other languages (Ruby, PHP, Go, ...) stop working in the slim image; the five above are unaffected.
# Use it by setting JUDGE0_IMAGE=<name> for docker compose (see docker-compose.yml).
set -euo pipefail

SRC="${JUDGE0_SOURCE_IMAGE:-mrkushalsm/judge0:cgv2}"
OUT="playlogix/judge0-slim:cgv2"
PRUNE_SOURCE=0
for arg in "$@"; do
  case "$arg" in
    --prune-source) PRUNE_SOURCE=1 ;;
    *) OUT="$arg" ;;
  esac
done
PLATFORM="linux/amd64"   # the Judge0 image is x86 only; on Apple Silicon it runs under emulation
WORK="judge0-slim-build-$$"

# Languages we do NOT need, under /usr/local, plus their system libraries.
DELETE=(
  /usr/local/bash-5.0 /usr/local/clojure-1.10.1 /usr/local/d-2.089.1 /usr/local/dotnet-sdk /usr/local/elixir-1.9.4
  /usr/local/erlang-22.2 /usr/local/fbc-1.07.1 /usr/local/fpc-3.0.4 /usr/local/gcc-7.4.0 /usr/local/gcc-8.3.0
  /usr/local/ghc-8.8.1 /usr/local/gnucobol-2.2 /usr/local/go-1.13.5 /usr/local/gprolog-1.4.5 /usr/local/groovy-3.0.3
  /usr/local/kotlin-1.3.70 /usr/local/lua-5.3.5 /usr/local/mono-6.6.0.161 /usr/local/nasm-2.14.02
  /usr/local/ocaml-4.09.0 /usr/local/octave-5.1.0 /usr/local/php-7.4.1 /usr/local/python-2.7.17 /usr/local/r-4.0.0
  /usr/local/rust-1.40.0 /usr/local/sbcl-2.0.0 /usr/local/scala-2.13.2 /usr/local/swift-5.2.3 /usr/local/bin/erl
  /usr/lib/mono /usr/lib/jvm /usr/share/doc /usr/share/man /usr/share/locale /var/lib/apt/lists /var/cache/apt
)

cleanup() { docker rm -f "$WORK" >/dev/null 2>&1 || true; }
trap cleanup EXIT

command -v python3 >/dev/null || { echo "python3 is needed to read the image settings."; exit 1; }
docker image inspect "$SRC" >/dev/null 2>&1 || docker pull --platform "$PLATFORM" "$SRC"
before="$(docker image inspect "$SRC" --format '{{.Size}}')"
echo "Source image: $SRC ($((before / 1000000)) MB)"

echo "Removing unused languages inside a temporary container..."
docker run --name "$WORK" --platform "$PLATFORM" --user root --entrypoint sh "$SRC" -c "rm -rf ${DELETE[*]} && echo removed"

# docker import drops the image settings, so read them from the source and pass them back as --change flags.
CHANGES="$(docker image inspect "$SRC" --format '{{json .Config}}' | python3 -c '
import json, sys
c = json.load(sys.stdin)
if c.get("Entrypoint"): print("ENTRYPOINT " + json.dumps(c["Entrypoint"]))
if c.get("Cmd"): print("CMD " + json.dumps(c["Cmd"]))
if c.get("WorkingDir"): print("WORKDIR " + c["WorkingDir"])
if c.get("User"): print("USER " + c["User"])
for port in (c.get("ExposedPorts") or {}): print("EXPOSE " + port)
for env in c.get("Env") or []:
    key, _, value = env.partition("=")
    print("ENV " + key + "=" + json.dumps(value))
')"
ARGS=()
while IFS= read -r line; do [ -n "$line" ] && ARGS+=(--change "$line"); done <<< "$CHANGES"

echo "Flattening into $OUT ..."
# The ${ARGS[@]+...} form keeps an empty list from tripping `set -u` on macOS's old bash.
docker export "$WORK" | docker import --platform "$PLATFORM" ${ARGS[@]+"${ARGS[@]}"} - "$OUT" >/dev/null

after="$(docker image inspect "$OUT" --format '{{.Size}}')"
echo "Done: $OUT is $((after / 1000000)) MB (was $((before / 1000000)) MB)."
if [ "$PRUNE_SOURCE" = 1 ] && [ "$SRC" != "$OUT" ]; then
  cleanup   # the temporary container still points at the source image, which would block deleting it
  if docker rmi "$SRC" >/dev/null 2>&1; then echo "Removed the original image $SRC."; else echo "Kept $SRC: containers are still using it."; fi
fi
echo "Use it with:  JUDGE0_IMAGE=$OUT docker compose up -d   (from the deploy folder)"
