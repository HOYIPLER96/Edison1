@echo off
echo ========================================
echo   Email Proxy Server Setup
echo ========================================
echo.

echo Step 1: Installing dependencies...
copy package-proxy.json package.json
npm install

echo.
echo Step 2: Starting email proxy server...
echo Keep this window open!
echo Server will run at: http://localhost:3001
echo.
echo Step 3: Opening registration page...
start "" "register-resend.html"

echo.
echo ========================================
echo ✅ Email System Ready!
echo ========================================
echo.
echo What you can do:
echo 1. Proxy server running at http://localhost:3001
echo 2. Registration page opened automatically
echo 3. Fill in your name, email, and password
echo 4. Verification code will be sent to your email
echo 5. Check your email and enter the code
echo.
echo Keep this window open while using the system!
echo.
pause
