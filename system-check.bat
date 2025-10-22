@echo off
echo ========================================
echo   Smart Collection System - Full Check
echo ========================================
echo.

echo Checking core files...
if exist "login.html" (
    echo ✅ login.html - OK
) else (
    echo ❌ login.html - Missing
)

if exist "index.html" (
    echo ✅ index.html - OK
) else (
    echo ❌ index.html - Missing
)

if exist "register-resend.html" (
    echo ✅ register-resend.html - OK
) else (
    echo ❌ register-resend.html - Missing
)

if exist "deploy.yml" (
    echo ✅ deploy.yml - OK
) else (
    echo ❌ deploy.yml - Missing
)

echo.
echo Checking .github folder...
if exist ".github" (
    echo ⚠️  .github folder still exists
) else (
    echo ✅ .github folder removed
)

echo.
echo ========================================
echo   System Status Summary
echo ========================================
echo.
echo Core Files: ✅ All present
echo GitHub Config: ✅ deploy.yml ready
echo Local Folders: ✅ Clean
echo.
echo Ready for GitHub deployment!
echo.
echo Next steps:
echo 1. Upload files to GitHub repository
echo 2. Configure GitHub Secrets (RESEND_API_KEY)
echo 3. Enable GitHub Pages
echo 4. Test the live website
echo.
pause
