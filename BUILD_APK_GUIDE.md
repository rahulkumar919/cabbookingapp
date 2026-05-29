# 📱 JoinCab APK Build Guide

## Prerequisites
- Expo account (already created: rahulkumar99)
- EAS CLI installed ✅

## Method 1: EAS Build (Recommended - Cloud Build)

### Step 1: Login to EAS
```bash
cd C:\Desktop\cabjoin\cabjoin\taxi-bazar
eas login
```
Enter your Expo credentials

### Step 2: Build APK
```bash
eas build --platform android --profile preview
```

This will:
- Upload your code to Expo servers
- Build APK in the cloud (takes 10-15 minutes)
- Give you a download link

### Step 3: Download APK
- Check terminal for download link
- Or visit: https://expo.dev/accounts/rahulkumar99/projects/joincab/builds

---

## Method 2: Local Build (Requires Android Studio)

### Prerequisites
- Install Android Studio
- Install Java JDK
- Set ANDROID_HOME environment variable

### Steps:
```bash
npx expo prebuild
npx expo run:android --variant release
```

APK location: `android/app/build/outputs/apk/release/app-release.apk`

---

## Method 3: Expo Go (For Testing Only)

### Steps:
1. Install Expo Go app on your Android phone
2. Run: `npx expo start`
3. Scan QR code with Expo Go app

**Note:** This is NOT a standalone APK, requires Expo Go app.

---

## Troubleshooting

### "Not logged in" error
```bash
eas logout
eas login
```

### "Project not configured" error
```bash
eas build:configure
```

### Build failed
- Check expo.dev dashboard for error logs
- Ensure all dependencies are installed: `npm install`

---

## Current Configuration

- **App Name:** JoinCab
- **Package:** com.rahulkumar.joincab
- **Version:** 1.0.0
- **Backend API:** https://joincabbackend.onrender.com/api

---

## After Build Success

1. Download APK from link provided
2. Transfer to Android phone
3. Enable "Install from Unknown Sources"
4. Install APK
5. Test the app!

---

## Support

If build fails, check:
- https://expo.dev/accounts/rahulkumar99/projects
- Build logs in terminal
- Expo documentation: https://docs.expo.dev/build/setup/
