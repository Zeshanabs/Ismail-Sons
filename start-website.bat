@echo off
cd /d "%~dp0"
if not exist node_modules (
  echo Installing dependencies, please wait...
  call npm install
)
echo Starting Prime Estates Pakistan at http://localhost:5173 ...
call npm run dev -- --open
pause
