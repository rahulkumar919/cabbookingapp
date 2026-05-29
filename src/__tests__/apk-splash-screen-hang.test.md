# APK Splash Screen Hang - Bug Condition Exploration Test

**Property 1: Fault Condition** - APK Initializes Without Firebase

**Test Type**: Manual Integration Test (requires physical Android device)

**CRITICAL**: This test MUST FAIL on unfixed code - failure confirms the bug exists

**Status**: PENDING (requires manual execution)

## Test Objective

Surface counterexamples that demonstrate the bug exists: the production APK hangs indefinitely on the splash screen when Firebase functions are called but Firebase plugins are not installed.

## Prerequisites

- Android device (physical device, not emulator)
- USB debugging enabled
- ADB installed and configured
- Production APK build environment set up

## Test Procedure

### Step 1: Build Production APK with UNFIXED Code

```bash
cd cabjoin/taxi-bazar
npx eas build --platform android --profile production --local
```

**Expected**: APK builds successfully without errors

### Step 2: Install APK on Android Device

```bash
adb install -r path/to/built.apk
```

**Expected**: APK installs successfully

### Step 3: Monitor Android Logcat

Open a terminal and start monitoring logs:

```bash
adb logcat | grep -E "(Firebase|FCM|messaging|App init|Splash)"
```

### Step 4: Launch App and Observe Behavior

1. Launch the app from the device
2. Start a timer when the splash screen appears
3. Observe the splash screen behavior
4. Wait up to 60 seconds

**Expected Behavior on UNFIXED Code (Bug Condition)**:
- ❌ Splash screen displays indefinitely (>10 seconds)
- ❌ App never progresses to login screen
- ❌ App appears frozen/hung

**Logcat Expected Errors**:
- Module import error for `@react-native-firebase/messaging`
- Firebase setup failed messages
- Possible timeout warnings
- No "App registered with FCM" success message

### Step 5: Check for Firebase Import Errors

Review the logcat output for:
- `Error: Unable to resolve module @react-native-firebase/messaging`
- `Firebase messaging not available`
- `Firebase setup failed (continuing)`
- Promise timeout errors

### Step 6: Document Counterexamples

Record the following:
- Time splash screen was visible: __________ seconds
- Did app reach login screen? YES / NO
- Firebase errors found in logcat: (list below)
- Promise.race timeout triggered? YES / NO / UNKNOWN

## Test Assertions

### Assertion 1: App Hangs on Splash Screen
**Input**: Production APK without Firebase plugins, launched on Android device
**Expected on UNFIXED code**: Splash screen visible for >10 seconds, app never reaches login screen
**Actual**: (to be filled during test execution)

### Assertion 2: Firebase Module Import Error
**Input**: Check Android logcat during app initialization
**Expected on UNFIXED code**: Error message about unable to resolve `@react-native-firebase/messaging`
**Actual**: (to be filled during test execution)

### Assertion 3: Promise Timeout Not Triggering
**Input**: Monitor initialization flow timing
**Expected on UNFIXED code**: Promise.race timeout (3s) does not prevent hang, or Promise.all never resolves
**Actual**: (to be filled during test execution)

### Assertion 4: No Login Screen Display
**Input**: Wait 60 seconds after splash screen appears
**Expected on UNFIXED code**: Login screen never appears, app remains on splash screen
**Actual**: (to be filled during test execution)

## Success Criteria for Bug Exploration

This test is SUCCESSFUL (confirms bug exists) if:
- ✅ Splash screen hangs for >10 seconds
- ✅ App never reaches login screen within 60 seconds
- ✅ Firebase-related errors appear in logcat
- ✅ App appears frozen/unresponsive

This test FAILS (bug not reproduced) if:
- ❌ App progresses to login screen within 5 seconds
- ❌ No Firebase errors in logcat
- ❌ App behaves normally

## Counterexamples to Document

When the test confirms the bug exists, document:

1. **Hang Duration**: How long the splash screen was visible
2. **Firebase Errors**: Exact error messages from logcat
3. **Timeout Behavior**: Whether Promise.race timeout triggered
4. **Root Cause Evidence**: Which specific Firebase call caused the hang

## Notes

- This test encodes the EXPECTED behavior (app should initialize within 5 seconds)
- On UNFIXED code, this test will FAIL (confirming the bug)
- After implementing the fix, this SAME test should PASS (confirming the fix works)
- Do NOT attempt to fix the code when this test fails - that's expected!

## Validation: Requirements Tested

- **Requirement 2.1**: APK displays splash screen for 2-5 seconds and progresses to login screen
- **Requirement 2.2**: App gracefully skips Firebase initialization when module not available
- **Requirement 2.3**: setupForegroundNotificationHandler returns no-op when Firebase unavailable
- **Requirement 2.4**: firebase.ts handles import errors gracefully without blocking initialization

## Test Result

**Status**: ⏳ PENDING MANUAL EXECUTION

**Expected Outcome**: ❌ TEST FAILS (confirms bug exists)

**Actual Outcome**: (to be filled after manual test execution)

**Counterexamples Found**: (to be documented after test execution)

---

## Automated Test Alternative (Future Enhancement)

For automated testing without physical devices, consider:
- Detox E2E testing framework
- Appium for cross-platform mobile testing
- Mock Firebase module to simulate missing dependency
- Unit tests for App.tsx initialization logic

However, the most reliable way to confirm this specific bug is manual testing on a physical device with a production APK build.
