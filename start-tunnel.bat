@echo off
echo Starting FertiTerra with Tunnel...
echo.

REM Kill any existing processes on port 8081
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8081') do taskkill /F /PID %%a 2>nul

REM Set environment variables for tunnel
set EXPO_TUNNEL_TIMEOUT=120000
set REACT_NATIVE_PACKAGER_HOSTNAME=127.0.0.1

REM Clear cache and start with tunnel
echo Clearing cache and starting Metro Bundler...
npx expo start --clear --tunnel

pause
