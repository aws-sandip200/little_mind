#!/usr/bin/env bash
set -euo pipefail

echo "== LittleMind environment =="
java -version
mvn -version
node --version
npm --version

echo "== Installing Angular dependencies =="
cd frontend
if [[ -f package-lock.json ]]; then
  npm ci
else
  npm install
fi
cd ..

echo "== Warming Maven dependency cache =="
mvn -B -f backend/pom.xml -DskipTests dependency:go-offline

echo "Environment dependencies are installed."
echo "Run: bash scripts/codex-test.sh"
echo "Run: bash scripts/codex-start.sh"
