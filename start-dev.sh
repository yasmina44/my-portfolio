#!/bin/bash
set -e

ROOT="$(cd "$(dirname "$0")" && pwd)"

echo "Starting portfolio backend on :4000 ..."
cd "$ROOT/backend"
npm run dev &
BACKEND_PID=$!

# Give MongoDB + Express a moment before Vite starts fetching /api
sleep 1

echo "Starting portfolio frontend on :3000 ..."
cd "$ROOT"
npm run dev -- --port 3000 --host 127.0.0.1 &
FRONTEND_PID=$!

cleanup() {
  echo ""
  echo "Stopping servers..."
  kill $BACKEND_PID $FRONTEND_PID 2>/dev/null || true
  exit 0
}

trap cleanup INT TERM

echo ""
echo "Backend:  http://localhost:4000"
echo "API docs: http://localhost:4000/api-docs"
echo "Frontend: http://127.0.0.1:3000"
echo "Tip: run 'npm run seed' once if the database is empty."
echo "Press Ctrl+C to stop both."
echo ""

wait
