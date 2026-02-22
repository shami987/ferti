@echo off
echo Starting FertiTerra with LocalTunnel...
echo.

REM Kill any existing processes on port 8081
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8081') do taskkill /F /PID %%a 2>nul

echo Starting Expo on port 8081...
start /B npx expo start --port 8081

timeout /t 5 /nobreak >nul

echo Creating tunnel...
lt --port 8081 --subdomain fertiterra

pause
