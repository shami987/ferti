@echo off
echo 🔧 Setting up Mobile App Environment...
cd "c:\Users\user\Desktop\Fertitela project\Ferti_Terra_mobile"

echo EXPO_PUBLIC_API_BASE_URL=http://localhost:3001/api > .env
echo EXPO_PUBLIC_ENVIRONMENT=development >> .env

echo ✅ Created .env file with:
type .env

echo.
echo 🚀 Now restart your mobile app:
echo npx expo start --clear
echo.
echo 🎯 Expected Result: No more network errors!
pause
