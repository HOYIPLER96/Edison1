@echo off
echo ========================================
echo   Smart Collection System - Server Mode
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
echo Step 4: Opening registration page...
start "" "register-server.html"

echo.
echo ========================================
echo ✅ System Started (Server Mode)
echo ========================================
echo.
echo What you can do:
echo 1. Server is running at http://localhost:3000
echo 2. Registration page opened automatically
echo 3. Click "Register New Account" on login page
echo 4. Fill registration form and get verification code
echo 5. Enter verification code to complete registration
echo.
echo No offline mode - server required!
echo.
pause
