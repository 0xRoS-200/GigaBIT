#!/usr/bin/env bash
# Points a free DuckDNS name at this VM's current public IP. Run it at boot (see docs/DEPLOY.md),
# so a VM that is stopped between uses and gets a new IP each start keeps the same API address.
set -euo pipefail
cd "$(dirname "$0")"
set -a
# shellcheck disable=SC1091
. ./.env
set +a
: "${DUCKDNS_DOMAIN:?set DUCKDNS_DOMAIN in deploy/.env}"
: "${DUCKDNS_TOKEN:?set DUCKDNS_TOKEN in deploy/.env}"
# An empty ip= makes DuckDNS use the address the request came from, i.e. this VM.
result=$(curl -fsS "https://www.duckdns.org/update?domains=${DUCKDNS_DOMAIN}&token=${DUCKDNS_TOKEN}&ip=")
echo "duckdns: ${result}"
[ "${result}" = "OK" ]
