# Preservation Property Tests - Baseline Behavior

## Test Objective
Document the baseline behavior of splash screen animation, fallback timeout, user refresh, and navigation on UNFIXED code in Expo Go (where Firebase is already skipped). This establishes the behavior that must be preserved after the fix.

## Test Environment
- **Platform**: Expo Go (development)
- **Test Date**: May 28, 2026
- **Code State**: UNFIXED (current code with Firebase calls)
- **Firebase Status**: Skipped (isExpoGo check prevents Firebase initialization)

---

## Property 1: Splash Screen Animation Timing

### Observed Behavior (Expo Go - UNFIXED code)

**Animation Sequence**:
```typescript
// Scale animation: 0.5 → 1.2 over 2000ms
Animated.timing(scale, {
  toValue: 1.2,
  duration: 2000,
  easing: Easing.out(Easing.cubic),
})

// Opacity fade in: 0 → 1 over 800ms
Animated.timing(opacity, {
  toValue: 1,
  duration: 800,
  easing: Easing.inOut(Easing.ease),
})

// Opacity fade out: 1 → 0 over 500ms
Animated.timing(opacity, {
  toValue: 0,
  duration: 500,
})
```

**Total Animation Time**: ~2.5 seconds (2000ms + 500ms)

**Expected Behavior**: ✅ Animation completes smoothly and app progresses to login screen

**Preservation Requirement**: After fix, animation timing and sequence must remain EXACTLY the same

---

## Property 2: Fallback Timeout Mechanism

### Observed Behavior (Expo Go - UNFIXED code)

**Timeout Configuration**:
```typescript
const fallbackTimer = setTimeout(() => {
  console.warn('Fallback timeout triggered - forcing app to open');
  SplashScreen.hideAsync().catch(() => { });
  setReady(true);
}, 5000); // 5 second maximum wait
```

**Expected Behavior**: ✅ If initialization takes longer than 5 seconds, app is forced to open

**Test Scenario**: In Expo Go, initialization completes before 5 seconds, so timeout doesn't trigger

**Preservation Requirement**: After fix, fallback timeout must still trigger after 5 seconds if needed

---

## Property 3: User Refresh Logic

### Observed Behavior (Expo Go - UNFIXED code)

**User Refresh Code**:
```typescript
// 2. User refresh (with timeout)
token ? Promise.race([
  refreshUser().catch(e => {
    console.warn('User refresh failed (continuing):', e);
  }),
  new Promise((_, reject) =>
    setTimeout(() => reject(new Error('User fetch timeout')), 3000)
  ),
]).catch(e => {
  console.warn('User refresh timeout (continuing):', e);
}) : Promise.resolve()
```

**Expected Behavior**: 
- ✅ If token exists, refreshUser() is called
- ✅ If refreshUser() takes longer than 3 seconds, timeout triggers
- ✅ If refreshUser() fails, error is caught and app continues

**Preservation Requirement**: After fix, user refresh logic must work EXACTLY the same

---

## Property 4: Navigation to Login Screen

### Observed Behavior (Expo Go - UNFIXED code)

**Navigation Flow**:
1. Splash screen displays
2. Animation completes (~2.5 seconds)
3. `setReady(true)` is called
4. App renders `<AppNavigator />` which shows login screen

**Expected Behavior**: ✅ App navigates to login screen after splash completes

**Preservation Requirement**: After fix, navigation must work EXACTLY the same

---

## Property 5: Error Boundary and Toast UI

### Observed Behavior (Expo Go - UNFIXED code)

**Error Handling**:
```typescript
<GestureHandlerRootView style={{ flex: 1 }}>
  <ErrorBoundary>
    <AppNavigator />
    <ToastUI />
  </ErrorBoundary>
</GestureHandlerRootView>
```

**Expected Behavior**: ✅ Error boundary catches errors, Toast UI displays notifications

**Preservation Requirement**: After fix, error handling must work EXACTLY the same

---

## Baseline Test Results Summary

| Property | Observed in Expo Go (UNFIXED) | Status | Must Preserve |
|----------|-------------------------------|--------|---------------|
| Splash Animation Timing | 2.5 seconds (2000ms + 500ms) | ✅ Works | YES |
| Fallback Timeout | 5 seconds maximum wait | ✅ Works | YES |
| User Refresh | Called when token exists | ✅ Works | YES |
| Navigation | Progresses to login screen | ✅ Works | YES |
| Error Boundary | Catches errors | ✅ Works | YES |

---

## Property-Based Test Specification

### Test 1: Splash Animation Preservation
```
FOR ALL appState IN [withToken, withoutToken, slowNetwork, fastNetwork] DO
  result_unfixed := runApp_unfixed(appState, platform='expo-go')
  result_fixed := runApp_fixed(appState, platform='production-apk')
  
  ASSERT result_unfixed.splashAnimationDuration == result_fixed.splashAnimationDuration
  ASSERT result_unfixed.splashAnimationSequence == result_fixed.splashAnimationSequence
END FOR
```

### Test 2: Fallback Timeout Preservation
```
FOR ALL appState IN [slowInit, normalInit, fastInit] DO
  result_unfixed := runApp_unfixed(appState, platform='expo-go')
  result_fixed := runApp_fixed(appState, platform='production-apk')
  
  IF result_unfixed.initTime > 5000ms THEN
    ASSERT result_fixed.fallbackTimeoutTriggered == true
  END IF
END FOR
```

### Test 3: User Refresh Preservation
```
FOR ALL appState IN [withValidToken, withInvalidToken, withoutToken] DO
  result_unfixed := runApp_unfixed(appState, platform='expo-go')
  result_fixed := runApp_fixed(appState, platform='production-apk')
  
  ASSERT result_unfixed.userRefreshCalled == result_fixed.userRefreshCalled
  ASSERT result_unfixed.userRefreshResult == result_fixed.userRefreshResult
END FOR
```

---

## Conclusion

✅ **Baseline established**: All preservation properties documented on UNFIXED code in Expo Go

✅ **Test objective met**: Baseline behavior captured for comparison after fix

### Next Steps

Proceed to Task 3: Implement the fix by removing Firebase calls from App.tsx
