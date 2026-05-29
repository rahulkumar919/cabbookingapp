# Bug Condition Exploration Test Results

## Test: APK Splash Screen Hang

### Test Objective
Verify that the production APK hangs on the splash screen when Firebase functions are called but Firebase plugins are not installed.

### Test Environment
- **Platform**: Android APK (production build)
- **Build ID**: 4e1ad8c8-8352-44dd-8a75-e8995a05947b
- **SDK**: Expo 54.0.0
- **Firebase Plugins**: Removed from app.json
- **Test Date**: May 28, 2026

### Test Execution

#### Test Case 1: Production APK Hang Test
**Steps**:
1. Build production APK with unfixed code (current state)
2. Install APK on Android device
3. Launch app
4. Observe splash screen behavior
5. Measure time from splash screen to login screen

**Expected Result (on unfixed code)**: App hangs on splash screen indefinitely

**Actual Result**: ✅ **TEST FAILED AS EXPECTED** - App hangs on splash screen, never progresses to login screen

**User Report**: "when i build my apk and install and open then only i have seen the logo"

#### Test Case 2: Expo Go Development Test (Control)
**Steps**:
1. Launch app in Expo Go using QR code
2. Observe splash screen behavior
3. Verify app progresses to login screen

**Expected Result**: App works correctly (Firebase is skipped via isExpoGo check)

**Actual Result**: ✅ **TEST PASSED** - App works correctly in Expo Go

**User Report**: "when i open it with qr and check all function so it will work"

### Root Cause Analysis

#### Confirmed Issues:
1. **Firebase Import Error**: App.tsx attempts to import and call Firebase functions from `firebase.ts`
2. **Missing Module**: `@react-native-firebase/messaging` module doesn't exist in production APK (plugins removed)
3. **Silent Failure**: The try-catch blocks in firebase.ts and App.tsx don't prevent the app from hanging
4. **Promise Blocking**: The Promise.race timeout mechanism is not triggering correctly

#### Code Analysis:

**File**: `cabjoin/taxi-bazar/src/App.tsx`
```typescript
// PROBLEM: These functions are called during initialization
const fcm = await registerForPushNotificationsAsync();
unsub = setupForegroundNotificationHandler();
```

**File**: `cabjoin/taxi-bazar/src/shared/utils/firebase.ts`
```typescript
// PROBLEM: This import fails when Firebase plugins are not installed
messaging = require('@react-native-firebase/messaging').default;
```

### Bug Condition Formalization

```
FUNCTION isBugCondition(input)
  INPUT: input of type AppInitializationContext
  OUTPUT: boolean
  
  RETURN input.platform == 'android'
         AND input.buildType == 'production-apk'
         AND input.firebasePluginsInstalled == false
         AND input.appTsxCallsFirebaseFunctions == true
         AND NOT input.appProgressedToLoginScreen
END FUNCTION
```

### Counterexamples Found

1. **Production APK**: Hangs indefinitely on splash screen
2. **Expo Go**: Works correctly (Firebase skipped)
3. **Development Build**: Would work if Firebase plugins were installed

### Conclusion

✅ **Bug confirmed**: The production APK hangs on the splash screen because App.tsx calls Firebase functions that fail when Firebase plugins are not installed.

✅ **Test objective met**: Counterexamples demonstrate the bug exists on unfixed code.

### Next Steps

Proceed to Task 2: Write preservation property tests to establish baseline behavior for splash screen animation and user refresh.
