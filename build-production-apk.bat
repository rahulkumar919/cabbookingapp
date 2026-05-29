@echo off
echo ========================================
echo   JoinCab - Build Production APK
echo ========================================
echo.
echo This script will build your APK for production testing.
echo.
echo Prerequisites:
echo   - EAS CLI installed (npm install -g eas-cli)
echo   - Expo account credentials ready
echo   - Internet connection
echo.
pause

echo.
echo Step 1: Checking EAS CLI installation...
call eas --version
if errorlevel 1 (
    echo.
    echo ERROR: EAS CLI not found!
    echo Please install it first: npm install -g eas-cli
    pause
    exit /b 1
)

echo.
echo Step 2: Checking login status...
call eas whoami
if errorlevel 1 (
    echo.
    echo You are not logged in. Please login now...
    echo Username: xyzrajabhai
    echo.
    call eas login
    if errorlevel 1 (
        echo.
        echo ERROR: Login failed!
        pause
        exit /b 1
    )
)

echo.
echo Step 3: Verifying project configuration...
if not exist "app.json" (
    echo ERROR: app.json not found! Are you in the correct directory?
    pause
    exit /b 1
)

if not exist "eas.json" (
    echo ERROR: eas.json not found! Are you in the correct directory?
    pause
    exit /b 1
)

echo Configuration files found!

echo.
echo Step 4: Initializing EAS project...
call eas init --id 7a01e9a9-c38d-43f7-b97c-40a6915cc339
if errorlevel 1 (
    echo.
    echo Warning: Project initialization had issues, but continuing...
)

echo.
echo ========================================
echo   Starting APK Build
echo ========================================
echo.
echo Build Profile: preview (APK for testing)
echo Platform: Android
echo.
echo This will take 10-20 minutes...
echo You can close this window and check progress at:
echo https://expo.dev/accounts/xyzrajabhai/projects/joincab/builds
echo.
pause

echo.
echo Building APK...
call eas build --platform android --profile preview

if errorlevel 1 (
    echo.
    echo ========================================
    echo   Build Failed!
    echo ========================================
    echo.
    echo Please check the error messages above.
    echo.
    echo Common solutions:
    echo   1. Clear cache: eas build --clear-cache --platform android --profile preview
    echo   2. Check build logs: https://expo.dev/accounts/xyzrajabhai/projects/joincab/builds
    echo   3. Verify all dependencies: npm install
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Build Started Successfully!
echo ========================================
echo.
echo Your build is now in progress on Expo servers.
echo.
echo To check status:
echo   1. Visit: https://expo.dev/accounts/xyzrajabhai/projects/joincab/builds
echo   2. Or run: eas build:list
echo.
echo When complete, you'll receive a download link for your APK.
echo.
echo Next steps after download:
echo   1. Transfer APK to your Android device
echo   2. Enable "Install from Unknown Sources"
echo   3. Install the APK
echo   4. Test the app!
echo.
pause
