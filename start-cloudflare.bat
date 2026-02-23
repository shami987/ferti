@echo off
echo ========================================
echo FertiTerra - Starting with Cloudflare Tunnel
echo ========================================
echo.

REM Kill any existing processes on port 8081 and 19000
echo Cleaning up ports...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8081') do taskkill /F /PID %%a 2>nul
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :19000') do taskkill /F /PID %%a 2>nul

echo.
echo Starting Expo Metro Bundler...
start "Expo Metro" cmd /k "npx expo start --port 8081"

echo Waiting for Metro to start...
timeout /t 10 /nobreak >nul

echo.
echo Creating Cloudflare Tunnel...
echo Your tunnel URL will appear below:
echo.
cloudflared tunnel --url http://localhost:8081

pause
