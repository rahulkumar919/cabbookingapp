@echo off
cd /d "%~dp0"
echo ========================================
echo Building JoinCab APK
echo ========================================
echo.
echo Project ID: b329d456-f683-4c5d-b114-7416a47c863a
echo Account: rahul914251
echo.
echo Starting build...
echo.
call eas build --platform android --profile production
echo.
echo ========================================
echo Build submitted successfully!
echo ========================================
echo.
echo Check your build status at:
echo https://expo.dev/accounts/rahul914251/projects/joincab/builds
echo.
pause
