#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "== Angular production build =="
cd "$ROOT/frontend"
if [[ ! -d node_modules ]]; then
  if [[ -f package-lock.json ]]; then npm ci; else npm install; fi
fi
npm run build

echo "== Spring Boot backend tests =="
cd "$ROOT"
mvn -B -f backend/pom.xml test

echo "All configured build/test commands completed."
