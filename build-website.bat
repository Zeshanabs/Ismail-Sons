@echo off
REM Builds the final website (with all admin changes) into the "dist" folder for uploading to hosting.
cd /d "%~dp0"
if not exist node_modules (
  echo Installing dependencies, please wait...
  call npm install
)
call npm run build
echo.
echo Done. Upload everything inside the "dist" folder to your hosting.
pause
