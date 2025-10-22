@echo off
echo ========================================
echo   Smart Collection System - Server Mode
echo ========================================
echo.

echo Starting server (no offline mode)...
echo.

:: Use cmd instead of PowerShell to avoid issues
cmd /c "node server-simple.js"

pause
