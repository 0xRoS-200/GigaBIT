#!/usr/bin/env bash
# Start, stop and check the whole local setup with one command:
#
#   ./dev.sh            start Judge0 (Docker), the backend and the frontend
#   ./dev.sh stop       stop all three
#   ./dev.sh status     show what is running
#   ./dev.sh restart    stop, then start
#   ./dev.sh logs       follow the backend and frontend logs
#
# Judge0 needs Docker running; without it the app still starts but Run/Submit will not work.
set -uo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
RUN="$ROOT/.dev"
DEPLOY="$ROOT/deploy"
COMPOSE=(docker compose -f docker-compose.yml -f docker-compose.local.yml)
# The compose file requires API_DOMAIN for the HTTPS proxy, which local runs do not start.
export API_DOMAIN="${API_DOMAIN:-localhost}"

JUDGE0_PORT=2358
API_PORT=8000
WEB_PORT=5173

say()  { printf '\033[1m==> %s\033[0m\n' "$*"; }
warn() { printf '\033[33m!!  %s\033[0m\n' "$*"; }
ok()   { printf '\033[32m ok \033[0m %s\n' "$*"; }

port_open() { (exec 3<>"/dev/tcp/127.0.0.1/$1") 2>/dev/null; }
http_ok()   { curl -fsS -o /dev/null --max-time 3 "$1" 2>/dev/null; }

wait_for() { # wait_for URL seconds
  local i
  for ((i = 0; i < $2; i++)); do http_ok "$1" && return 0; sleep 1; done
  return 1
}

kill_tree() {
  local pid="$1" child
  for child in $(pgrep -P "$pid" 2>/dev/null); do kill_tree "$child"; done
  kill "$pid" 2>/dev/null || true
}

stop_proc() { # stop_proc NAME PORT PATTERN
  local name="$1" port="$2" pattern="$3" pidfile="$RUN/$1.pid" pid
  if [ -f "$pidfile" ]; then
    pid="$(cat "$pidfile")"
    kill -0 "$pid" 2>/dev/null && kill_tree "$pid"
    rm -f "$pidfile"
  fi
  # Something started by hand on the same port, but only if it looks like ours.
  if port_open "$port" && command -v lsof >/dev/null; then
    for pid in $(lsof -ti "tcp:$port" -sTCP:LISTEN 2>/dev/null); do
      if ps -o command= -p "$pid" 2>/dev/null | grep -Eq "$pattern"; then kill_tree "$pid"; fi
    done
  fi
}

# Judge0's stock image is 14 GB because it carries ~60 languages. We run a slim image with just the five we
# support (about 3.5 GB). It is built once from the stock image, which is deleted afterwards.
export JUDGE0_IMAGE="${JUDGE0_IMAGE:-playlogix/judge0-slim:cgv2}"

start_judge0() {
  say "Judge0"
  if http_ok "http://localhost:$JUDGE0_PORT/languages"; then ok "already running on :$JUDGE0_PORT"; return; fi
  if ! command -v docker >/dev/null || ! docker info >/dev/null 2>&1; then
    warn "Docker is not running, so Judge0 is skipped. Run/Submit will not work until you start Docker and run ./dev.sh again."
    return
  fi
  [ -f "$DEPLOY/judge0.conf" ] || cp "$DEPLOY/judge0.conf.example" "$DEPLOY/judge0.conf"
  if ! docker image inspect "$JUDGE0_IMAGE" >/dev/null 2>&1; then
    say "Getting the slim Judge0 image (first run only: a published copy if there is one, otherwise a one-time 14 GB download that shrinks to about 3.5 GB)"
    "$DEPLOY/ensure-judge0-image.sh" >"$RUN/judge0-slim.log" 2>&1 \
      || { warn "could not build the slim image, see $RUN/judge0-slim.log"; return; }
  fi
  ( cd "$DEPLOY" && "${COMPOSE[@]}" up -d db redis server workers >"$RUN/judge0.log" 2>&1 ) \
    || { warn "docker compose failed, see $RUN/judge0.log"; return; }
  if wait_for "http://localhost:$JUDGE0_PORT/languages" 90; then ok "Judge0 on :$JUDGE0_PORT"; else warn "Judge0 did not answer yet, check: cd deploy && docker compose logs server"; fi
}

start_backend() {
  say "Backend"
  if port_open "$API_PORT"; then ok "already running on :$API_PORT"; return; fi
  cd "$ROOT/backend" || return
  [ -f .env ] || { cp .env.example .env; warn "created backend/.env from the example, fill in your Supabase values"; }
  if [ ! -x .venv/bin/uvicorn ]; then
    say "Creating the Python environment (first run only)"
    python3 -m venv .venv && .venv/bin/pip install -q -r requirements.txt || { warn "pip install failed"; return; }
  fi
  nohup .venv/bin/uvicorn main:app --reload --port "$API_PORT" >"$RUN/backend.log" 2>&1 &
  echo $! >"$RUN/backend.pid"
  if wait_for "http://127.0.0.1:$API_PORT/docs" 40; then ok "API on :$API_PORT"; else warn "API did not start, see $RUN/backend.log"; fi
}

start_frontend() {
  say "Frontend"
  if port_open "$WEB_PORT"; then ok "already running on :$WEB_PORT"; return; fi
  cd "$ROOT/frontend" || return
  [ -f .env ] || { cp .env.example .env; warn "created frontend/.env from the example, fill in your Supabase values"; }
  if [ ! -d node_modules ]; then say "Installing frontend packages (first run only)"; npm install --no-audit --no-fund >"$RUN/npm.log" 2>&1 || { warn "npm install failed, see $RUN/npm.log"; return; }; fi
  nohup npm run dev -- --host 127.0.0.1 --port "$WEB_PORT" --strictPort >"$RUN/frontend.log" 2>&1 &
  echo $! >"$RUN/frontend.pid"
  if wait_for "http://127.0.0.1:$WEB_PORT/" 40; then ok "Web on :$WEB_PORT"; else warn "Frontend did not start, see $RUN/frontend.log"; fi
}

status() {
  say "Status"
  http_ok "http://localhost:$JUDGE0_PORT/languages" && ok "Judge0   http://localhost:$JUDGE0_PORT" || warn "Judge0   not running (Run/Submit will not work)"
  http_ok "http://127.0.0.1:$API_PORT/docs"         && ok "Backend  http://localhost:$API_PORT/docs" || warn "Backend  not running"
  http_ok "http://127.0.0.1:$WEB_PORT/"             && ok "Frontend http://localhost:$WEB_PORT"      || warn "Frontend not running"
}

start_all() {
  mkdir -p "$RUN"
  start_judge0
  start_backend
  start_frontend
  echo
  status
  echo
  echo "Open http://localhost:$WEB_PORT   (stop everything with: ./dev.sh stop)"
}

stop_all() {
  mkdir -p "$RUN"
  say "Stopping"
  stop_proc frontend "$WEB_PORT" "vite|npm run dev"
  stop_proc backend  "$API_PORT" "uvicorn"
  if command -v docker >/dev/null && docker info >/dev/null 2>&1; then
    ( cd "$DEPLOY" && "${COMPOSE[@]}" down >"$RUN/judge0.log" 2>&1 ) && ok "Judge0 stopped" || warn "could not stop Judge0, see $RUN/judge0.log"
  fi
  ok "done"
}

case "${1:-start}" in
  start)   start_all ;;
  stop)    stop_all ;;
  restart) stop_all; start_all ;;
  status)  status ;;
  logs)    mkdir -p "$RUN"; touch "$RUN/backend.log" "$RUN/frontend.log"; tail -f "$RUN/backend.log" "$RUN/frontend.log" ;;
  *) echo "usage: ./dev.sh [start|stop|restart|status|logs]"; exit 1 ;;
esac
