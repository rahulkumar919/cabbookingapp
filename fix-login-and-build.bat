@echo off
echo ========================================
echo   Fix Expo Login and Build APK
echo ========================================
echo.
echo PROBLEM: Wrong Expo account logged in
echo SOLUTION: Logout and login with correct account
echo.
pause

echo.
echo Step 1: Checking current user...
call eas whoami
echo.
echo If the username above is NOT "xyzrajabhai", you need to login again.
echo.
pause

echo.
echo Step 2: Logging out...
call eas logout
echo.

echo.
echo Step 3: Logging in with correct account...
echo.
echo Please enter credentials for: xyzrajabhai
echo.
call eas login

if errorlevel 1 (
    echo.
    echo ERROR: Login failed!
    echo.
    echo Solutions:
    echo   1. Check username: xyzrajabhai
    echo   2. Reset password at: https://expo.dev/login
    echo   3. Or use your own account (see FIX_EXPO_LOGIN.md)
    echo.
    pause
    exit /b 1
)

echo.
echo Step 4: Verifying login...
call eas whoami
echo.
echo The username above should be: xyzrajabhai
echo.
pause

echo.
echo Step 5: Building APK with correct account...
echo.
call eas build --platform android --profile preview --clear-cache

if errorlevel 1 (
    echo.
    echo ========================================
    echo   Build Failed!
    echo ========================================
    echo.
    echo Check the error above.
    echo.
    echo Common issues:
    echo   - Still wrong account (run: eas whoami)
    echo   - Network error (check internet)
    echo   - Project not found (check project ID in app.json)
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Build Started Successfully!
echo ========================================
echo.
echo Your APK is building with the correct account.
echo.
echo Track progress:
echo https://expo.dev/accounts/xyzrajabhai/projects/joincab/builds
echo.
pause
