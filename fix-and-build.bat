@echo off
echo ========================================
echo Fixing Project and Building APK
echo ========================================
echo.

echo Step 1: Configuring new EAS project...
call eas build:configure

echo.
echo Step 2: Building production APK...
call eas build --platform android --profile production

echo.
echo ========================================
echo Build Complete!
echo ========================================
pause
