@echo off
echo ========================================
echo   Testing Server Connection
echo ========================================
echo.

echo Testing if server is running on port 3000...
echo.

:: Try to connect to localhost:3000
powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:3000/api/health' -TimeoutSec 5; Write-Host '✅ Server is running!'; Write-Host 'Response:' $response.Content } catch { Write-Host '❌ Server is not running or not responding' }"

echo.
echo ========================================
echo.
echo If you see "❌ Server is not running":
echo 1. Double-click start-server.bat
echo 2. Wait for server to start
echo 3. Try this test again
echo.
echo If you see "✅ Server is running":
echo Your server is working correctly!
echo.
pause
