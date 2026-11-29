#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT/frontend"
if [[ ! -d node_modules ]]; then
  if [[ -f package-lock.json ]]; then npm ci; else npm install; fi
fi
echo "Starting LittleMind frontend in MOCK mode."
echo "No Spring Boot API or Supabase connection will be started."
echo "Open the forwarded frontend preview on port 4200."
exec npm start
