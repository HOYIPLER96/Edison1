@echo off
echo ========================================
echo   Smart Collection System - Quick Fix
echo ========================================
echo.

echo Step 1: Checking Node.js...
node -v > nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js not found!
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)
echo ✅ Node.js is installed

echo.
echo Step 2: Installing dependencies...
if not exist "node_modules" (
    echo Installing npm packages...
    npm install
    if %errorlevel% neq 0 (
        echo ❌ Failed to install dependencies!
        pause
        exit /b 1
    )
)
echo ✅ Dependencies ready

echo.
echo Step 3: Starting server...
echo Server will run at: http://localhost:3000
echo.
echo IMPORTANT: Keep this window open while using the system!
echo Press Ctrl+C to stop the server when done.
echo ========================================
echo.

start "" "diagnostic-test.html"

node server.js
