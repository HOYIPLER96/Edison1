@echo off
echo ========================================
echo   Creating Minimal Deployment Package
echo ========================================
echo.

echo Creating deployment folder...
mkdir debt-collection-system 2>nul

echo Copying essential files...

:: Core backend files
copy server.js debt-collection-system\ 2>nul
copy package.json debt-collection-system\ 2>nul
copy vercel.json debt-collection-system\ 2>nul

:: Essential frontend files
copy login.html debt-collection-system\ 2>nul
copy register-new.html debt-collection-system\ 2>nul
copy verify-new.html debt-collection-system\ 2>nul
copy dashboard-en.html debt-collection-system\ 2>nul

:: Documentation
copy README.md debt-collection-system\ 2>nul
copy .gitignore debt-collection-system\ 2>nul

echo.
echo ========================================
echo   Minimal Package Created!
echo ========================================
echo.
echo Files in debt-collection-system folder:
dir debt-collection-system /b
echo.
echo Total files: 
dir debt-collection-system /b | find /c /v ""
echo.
echo This package is ready for GitHub upload!
echo Upload the entire 'debt-collection-system' folder.
echo ========================================
echo.
pause
