@echo off
cd /d "%~dp0"
echo.
echo ========================================
echo JoinCab APK Builder
echo ========================================
echo.
echo Starting build process...
echo.
call eas build --platform android --profile production --non-interactive
echo.
echo Build submitted! Check your Expo dashboard for progress.
echo https://expo.dev/accounts/rahul914251/projects/joincab/builds
echo.
pause
