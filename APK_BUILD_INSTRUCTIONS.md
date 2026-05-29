# JoinCab APK Build Instructions

## Quick Start - Automated Build

Simply double-click on `build-apk.bat` file and follow the prompts.

## Manual Build Steps

### Step 1: Login to Expo Account
```bash
cd taxi-bazar
eas login
```

**Your Credentials:**
- Username: `rahul914251`
- Password: `rahul@9142517255`

### Step 2: Build Production APK
```bash
eas build --platform android --profile production
```

### Step 3: Build Options

**For Production APK (Recommended):**
```bash
eas build --platform android --profile production
```

**For Preview/Testing APK:**
```bash
eas build --platform android --profile preview
```

**For Development Build:**
```bash
eas build --platform android --profile development
```

## Build Configuration

Your `eas.json` is already configured with:
- **Production**: Creates optimized APK for release
- **Preview**: Creates internal testing APK
- **Development**: Creates development client

## After Build Starts

1. The build will be queued on Expo servers
2. You'll get a build URL to track progress
3. Build typically takes 10-20 minutes
4. Once complete, you can download the APK from:
   - Build URL provided in terminal
   - Expo Dashboard: https://expo.dev/accounts/rahul914251/projects/joincab/builds

## Download Your APK

After build completes:
1. Visit: https://expo.dev/accounts/rahul914251/projects/joincab/builds
2. Click on the latest build
3. Download the APK file
4. Install on your Android device

## App Details

- **App Name**: JoinCab
- **Package**: com.rahulkumar.joincab
- **Version**: 1.0.0
- **Version Code**: 1

## Troubleshooting

**If login fails:**
- Make sure you have internet connection
- Verify your Expo account credentials
- Try: `eas logout` then `eas login` again

**If build fails:**
- Check the build logs in the provided URL
- Ensure all dependencies are properly installed
- Verify google-services.json is present

**Need to update version:**
Edit `app.json`:
```json
"version": "1.0.1",
"android": {
  "versionCode": 2
}
```

## Quick Commands Reference

```bash
# Check login status
eas whoami

# Logout
eas logout

# View build history
eas build:list

# View specific build
eas build:view [BUILD_ID]

# Cancel running build
eas build:cancel
```
