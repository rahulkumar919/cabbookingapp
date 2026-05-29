@echo off
echo ========================================
echo   JoinCab - Build FIXED APK
echo ========================================
echo.
echo FIXES APPLIED:
echo   - Faster splash screen (2.5s instead of 5.3s)
echo   - Non-blocking initialization
echo   - 5-second fallback timeout
echo   - Better error handling
echo   - Network permissions added
echo.
echo This APK should open within 5 seconds!
echo.
pause

echo.
echo Step 1: Checking EAS CLI...
call eas --version
if errorlevel 1 (
    echo ERROR: EAS CLI not found!
    echo Install: npm install -g eas-cli
    pause
    exit /b 1
)

echo.
echo Step 2: Logging in...
call eas whoami
if errorlevel 1 (
    echo Please login...
    call eas login
)

echo.
echo Step 3: Canceling any running builds...
call eas build:cancel
echo (Ignore error if no builds running)

echo.
echo Step 4: Building FIXED APK with cache cleared...
echo.
echo This will take 10-20 minutes...
echo.
pause

call eas build --platform android --profile preview --clear-cache

if errorlevel 1 (
    echo.
    echo ========================================
    echo   Build Failed!
    echo ========================================
    echo.
    echo Check the error above and try again.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Build Started Successfully!
echo ========================================
echo.
echo Your FIXED APK is building...
echo.
echo Track progress:
echo https://expo.dev/accounts/xyzrajabhai/projects/joincab/builds
echo.
echo After download:
echo   1. Install on Android device
echo   2. App should open within 5 seconds
echo   3. Test login with: 9999999999
echo.
echo If it still doesn't work, check:
echo   - Device logs: adb logcat
echo   - Build logs in Expo dashboard
echo   - APK_CRASH_FIX_SUMMARY.md
echo.
pause
