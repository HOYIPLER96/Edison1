@echo off
echo ========================================
echo   Smart Collection System - Complete Fix
echo ========================================
echo.

echo Step 1: Starting server...
echo.

:: Start server in background
start "Server" cmd /k "node server.js"

echo Waiting for server to start...
timeout /t 3 /nobreak > nul

echo.
echo Step 2: Opening registration page...
start "" "register-simple.html"

echo.
echo Step 3: Opening login page...
start "" "login.html"

echo.
echo ========================================
echo ✅ System Started!
echo ========================================
echo.
echo What should happen:
echo 1. Server window opened (keep it open)
echo 2. Registration page opened
echo 3. Login page opened
echo.
echo Now try clicking "Register New Account" on login page
echo.
pause
