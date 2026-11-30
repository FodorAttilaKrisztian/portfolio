#!/usr/bin/env bash
# =============================================================================
# start.sh -- run your portfolio on this computer
# -----------------------------------------------------------------------------
#   ./start.sh          start it, and open it in your browser
#   ./start.sh --stop   stop it
#
# On Windows, or if this script will not run, use the equivalent npm command
# instead -- it does the same thing:
#   npm install
#   npm start
# =============================================================================

set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT=5173

BOLD=$'\033[1m'; DIM=$'\033[2m'; GREEN=$'\033[32m'; RED=$'\033[31m'
AMBER=$'\033[33m'; RESET=$'\033[0m'

say()  { printf '%s\n' "$*"; }
ok()   { printf '  %s✓%s %s\n' "$GREEN" "$RESET" "$*"; }
warn() { printf '  %s!%s %s\n' "$AMBER" "$RESET" "$*"; }
fail() { printf '  %s✗%s %s\n' "$RED" "$RESET" "$*"; }

if [[ "${1:-}" == "--stop" ]]; then
  pids=$(lsof -ti "tcp:$PORT" -sTCP:LISTEN 2>/dev/null || true)
  if [[ -n "$pids" ]]; then
    echo "$pids" | xargs kill 2>/dev/null || true
    ok "stopped"
  else
    say "  nothing was running on port $PORT"
  fi
  exit 0
fi

cd "$ROOT" || exit 1

printf '\n%sStarting your portfolio%s\n\n' "$BOLD" "$RESET"

# --- 1. is Node installed, and new enough? ----------------------------------
if ! command -v node >/dev/null 2>&1; then
  fail "Node.js is not installed."
  say  ""
  say  "  Install the LTS version from https://nodejs.org"
  say  "  Then CLOSE this terminal, open a new one, and run ./start.sh again."
  say  "  (A terminal opened before you installed Node will not see it.)"
  exit 1
fi

NODE_VER="$(node -v 2>/dev/null || echo 'broken')"
if [[ "$NODE_VER" == "broken" ]]; then
  fail "Node is installed but will not run."
  say  ""
  say  "  On a Mac this is usually a broken Homebrew install. Try:"
  say  "      brew reinstall node"
  exit 1
fi

NODE_MAJOR="$(printf '%s' "$NODE_VER" | sed 's/^v\([0-9]*\).*/\1/')"
if [[ "$NODE_MAJOR" -lt 20 ]]; then
  fail "Node $NODE_VER is too old. This project needs 20.19 or newer."
  say  "  Install the current LTS from https://nodejs.org"
  exit 1
fi
ok "Node $NODE_VER"

# --- 2. dependencies --------------------------------------------------------
if [[ ! -d node_modules ]]; then
  warn "installing dependencies -- this happens once and takes about a minute"
  if ! npm install; then
    fail "npm install failed."
    say  ""
    say  "  Try deleting these and running again:"
    say  "      rm -rf node_modules package-lock.json && ./start.sh"
    exit 1
  fi
  ok "dependencies installed"
else
  ok "dependencies already installed"
fi

# --- 3. free the port -------------------------------------------------------
existing=$(lsof -ti "tcp:$PORT" -sTCP:LISTEN 2>/dev/null || true)
if [[ -n "$existing" ]]; then
  warn "port $PORT was busy, stopping the old server"
  echo "$existing" | xargs kill 2>/dev/null || true
  sleep 1
fi

# --- 4. go ------------------------------------------------------------------
printf '\n'
ok "starting the server"
printf '\n  %sYour portfolio: %shttp://127.0.0.1:%s%s\n' "$DIM" "$BOLD" "$PORT" "$RESET"
printf '  %sEdit any file in src/content/ and the page updates when you save.%s\n' "$DIM" "$RESET"
printf '  %sPress Ctrl+C to stop.%s\n\n' "$DIM" "$RESET"

# --host 127.0.0.1 is deliberate: left to itself the server can bind to IPv6
# only, and then the browser shows a blank page. --open launches your browser.
exec npx vite --host 127.0.0.1 --port "$PORT" --open
