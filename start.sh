#!/bin/bash
cd "$(dirname "$0")"
echo "Starting CT Thread Machine..."
cd backend && uvicorn main:app --host 0.0.0.0 --port 8003 --reload &
cd frontend && npm run dev &
wait
