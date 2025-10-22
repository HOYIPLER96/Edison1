@echo off
echo ========================================
echo   Starting Server - Simple Method
echo ========================================
echo.

echo Checking Node.js...
node -v
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found!
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

echo.
echo Installing dependencies...
if not exist "node_modules" (
    npm install
)

echo.
echo Starting server...
echo Keep this window open!
echo Server will run at: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

node server.js
