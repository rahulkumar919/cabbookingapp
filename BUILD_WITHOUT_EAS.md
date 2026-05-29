# Build APK Without EAS (Alternative Method)

## Prerequisites
1. Install Android Studio: https://developer.android.com/studio
2. Install Java JDK 17: https://www.oracle.com/java/technologies/downloads/

## Setup Android Environment

### Step 1: Install Android Studio
- Download and install Android Studio
- Open Android Studio → More Actions → SDK Manager
- Install:
  - Android SDK Platform 34
  - Android SDK Build-Tools
  - Android SDK Command-line Tools

### Step 2: Set Environment Variables
Add to System Environment Variables:

```
ANDROID_HOME=C:\Users\YourUsername\AppData\Local\Android\Sdk
JAVA_HOME=C:\Program Files\Java\jdk-17
```

Add to PATH:
```
%ANDROID_HOME%\platform-tools
%ANDROID_HOME%\tools
%JAVA_HOME%\bin
```

## Build APK

### Step 1: Generate Android Project
```bash
cd C:\Desktop\cabjoin\cabjoin\taxi-bazar
npx expo prebuild --platform android
```

### Step 2: Build Release APK
```bash
cd android
.\gradlew assembleRelease
```

### Step 3: Find Your APK
Location: `android\app\build\outputs\apk\release\app-release.apk`

## Quick Build Script

Save as `build-apk-local.bat`:

```batch
@echo off
echo Building JoinCab APK locally...
cd /d C:\Desktop\cabjoin\cabjoin\taxi-bazar
echo Step 1: Generating Android project...
call npx expo prebuild --platform android
echo Step 2: Building APK...
cd android
call gradlew assembleRelease
echo Done! APK location: android\app\build\outputs\apk\release\app-release.apk
pause
```

## Troubleshooting

### "ANDROID_HOME not set"
- Set environment variable as shown above
- Restart terminal

### "Java not found"
- Install JDK 17
- Set JAVA_HOME

### Build fails
- Run: `cd android && .\gradlew clean`
- Try build again

## Pros & Cons

**Pros:**
- No Expo account needed
- Faster builds (local)
- Full control

**Cons:**
- Requires Android Studio setup
- More complex
- Larger APK size initially
