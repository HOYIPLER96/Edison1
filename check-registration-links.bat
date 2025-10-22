@echo off
echo ========================================
echo   Checking Registration Page Links
echo ========================================
echo.

echo Checking if register-new.html exists...
if exist "register-new.html" (
    echo ✅ register-new.html exists
) else (
    echo ❌ register-new.html missing!
)

echo.
echo Checking login.html links...
findstr /c:"register-new.html" login.html >nul
if %errorlevel% equ 0 (
    echo ✅ login.html has correct register link
) else (
    echo ❌ login.html has incorrect register link
)

echo.
echo Checking dashboard-en.html links...
findstr /c:"register-new.html" dashboard-en.html >nul
if %errorlevel% equ 0 (
    echo ✅ dashboard-en.html has correct register link
) else (
    echo ❌ dashboard-en.html has incorrect register link
)

echo.
echo Checking verify-new.html links...
findstr /c:"register-new.html" verify-new.html >nul
if %errorlevel% equ 0 (
    echo ✅ verify-new.html has correct register link
) else (
    echo ❌ verify-new.html has incorrect register link
)

echo.
echo ========================================
echo Link check completed!
echo ========================================
echo.
echo To test the registration page:
echo 1. Open login.html
echo 2. Click "Register New Account"
echo 3. Should open register-new.html
echo.
pause
