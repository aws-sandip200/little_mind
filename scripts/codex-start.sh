#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PIDS=()

cleanup() {
  for pid in "${PIDS[@]:-}"; do
    kill "$pid" 2>/dev/null || true
  done
}
trap cleanup EXIT INT TERM

if [[ ! -d "$ROOT/frontend/node_modules" ]]; then
  (cd "$ROOT/frontend" && if [[ -f package-lock.json ]]; then npm ci; else npm install; fi)
fi

echo "Starting Angular at http://localhost:4200"
(cd "$ROOT/frontend" && npm start) &
PIDS+=("$!")

if [[ -n "${SUPABASE_DB_URL:-}" && -n "${SUPABASE_DB_USER:-}" && -n "${SUPABASE_DB_PASSWORD:-}" && -n "${LITTLEMIND_JWT_SECRET:-}" ]]; then
  echo "Supabase/JWT variables detected; starting Spring Boot API at http://localhost:8080"
  (cd "$ROOT" && mvn -B -f backend/pom.xml spring-boot:run) &
  PIDS+=("$!")
else
  echo "API not started: configure SUPABASE_DB_URL, SUPABASE_DB_USER, SUPABASE_DB_PASSWORD and LITTLEMIND_JWT_SECRET as Codex Cloud environment variables."
  echo "Frontend remains available at http://localhost:4200."
fi

wait
