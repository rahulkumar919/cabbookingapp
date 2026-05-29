@echo off
echo ========================================
echo Building APK for JoinCab
echo ========================================
echo.

echo Step 1: Checking EAS login status...
call eas whoami
if %errorlevel% neq 0 (
    echo.
    echo You are not logged in. Please login with your Expo account.
    echo Username: rahul914251
    echo Password: rahul@9142517255
    echo.
    call eas login
    if %errorlevel% neq 0 (
        echo Login failed! Please try again.
        pause
        exit /b 1
    )
)

echo.
echo Step 2: Building production APK...
echo This will take several minutes...
echo.
call eas build --platform android --profile production

echo.
echo ========================================
echo Build process completed!
echo ========================================
echo.
echo Your APK will be available in your Expo dashboard:
echo https://expo.dev/accounts/rahul914251/projects/joincab/builds
echo.
pause
