@echo off
echo ========================================
echo   Checking Register Account Link Issue
echo ========================================
echo.

echo Checking if register-new.html exists...
if exist "register-new.html" (
    echo ✅ register-new.html EXISTS
) else (
    echo ❌ register-new.html MISSING!
    echo This is why the link doesn't work!
)

echo.
echo Checking if login.html exists...
if exist "login.html" (
    echo ✅ login.html EXISTS
) else (
    echo ❌ login.html MISSING!
)

echo.
echo Checking login.html for register link...
findstr /c:"register-new.html" login.html >nul
if %errorlevel% equ 0 (
    echo ✅ login.html has correct register link
) else (
    echo ❌ login.html has INCORRECT register link
    echo Checking what link it actually has...
    findstr /c:"register" login.html
)

echo.
echo ========================================
echo.
echo SOLUTION:
echo 1. If register-new.html is missing, we need to recreate it
echo 2. If the link is wrong, we need to fix it
echo 3. Try opening register-new.html directly by double-clicking it
echo.
pause
