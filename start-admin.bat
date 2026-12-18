@echo off
REM Opens the Ismail Sons Builders admin portal. Changes you save are written to the website files.
cd /d "%~dp0"
if not exist node_modules (
  echo Installing dependencies, please wait...
  call npm install
)
echo.
echo Admin portal: http://localhost:5173/admin
echo Keep this window open while you edit. Close it when you are done.
echo.
call npm run dev -- --open /admin
