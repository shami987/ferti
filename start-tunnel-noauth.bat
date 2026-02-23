@echo off
echo ========================================
echo FertiTerra - Tunnel (NO AUTH REQUIRED)
echo ========================================
echo.

REM Kill existing processes
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8081') do taskkill /F /PID %%a 2>nul

echo Starting Expo...
start /B npx expo start --port 8081

echo Waiting 10 seconds for Expo to start...
timeout /t 10 /nobreak >nul

echo.
echo Creating tunnel (no authentication needed)...
echo Your tunnel URL will appear below:
echo.
npx localtunnel --port 8081

pause
