@echo off
echo ========================================
echo   Smart Collection System - FIXED VERSION
echo ========================================
echo.

echo Step 1: Using compatible server...
copy package-simple.json package.json
copy server-simple.js server.js

echo.
echo Step 2: Installing dependencies...
npm install

echo.
echo Step 3: Starting server...
echo Keep this window open!
echo Server will run at: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

node server.js
