@echo off
echo ========================================
echo   JoinCab - Login and Build APK
echo ========================================
echo.
echo IMPORTANT: You need to login with the correct account!
echo.
echo Project Owner: xyzrajabhai
echo Project ID: 7a01e9a9-c38d-43f7-b97c-40a6915cc339
echo.
echo If you don't have the password for xyzrajabhai,
echo you need to either:
echo   1. Reset password at https://expo.dev/login
echo   2. Transfer project ownership to your account
echo   3. Get added as a collaborator
echo.
pause

echo.
echo Step 1: Logging out current user...
call eas logout

echo.
echo Step 2: Please login with: xyzrajabhai
echo.
call eas login

if errorlevel 1 (
    echo.
    echo Login failed! Please check your credentials.
    echo.
    echo Options:
    echo   1. Reset password: https://expo.dev/login
    echo   2. Contact project owner
    echo   3. Transfer project to your account
    echo.
    pause
    exit /b 1
)

echo.
echo Step 3: Verifying login...
call eas whoami

echo.
echo Step 4: Building APK...
echo.
pause

call eas build --platform android --profile preview --clear-cache

if errorlevel 1 (
    echo.
    echo Build failed! Check the error above.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Build Started Successfully!
echo ========================================
echo.
pause
