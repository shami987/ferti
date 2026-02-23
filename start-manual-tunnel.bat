@echo off
echo ========================================
echo FertiTerra - Manual Tunnel Setup
echo ========================================
echo.

REM Kill existing processes
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8081') do taskkill /F /PID %%a 2>nul

echo Step 1: Starting Expo...
echo.
start "Expo" cmd /k "set REACT_NATIVE_PACKAGER_HOSTNAME=localhost && npx expo start --port 8081"

echo.
echo Step 2: Wait 10 seconds for Expo to start...
timeout /t 10 /nobreak

echo.
echo Step 3: Open a NEW terminal and run:
echo    cloudflared tunnel --url http://localhost:8081
echo.
echo Step 4: Copy the tunnel URL (e.g., https://xxx.trycloudflare.com)
echo.
echo Step 5: In Expo Go app, enter the URL manually
echo.

pause
