@echo off
cd /d "%~dp0"
echo Starting BAI502 DCN Interactive Study Guide...
start "" "http://localhost:5173"
npm run dev
