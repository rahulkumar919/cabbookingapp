// App.tsx
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect, useState, useRef } from 'react';
import { View, Animated, StyleSheet, Easing } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from '@/navigation/AppNavigator';
import { useAuthStore } from '@/shared/store/useAuthStore';
import {
  registerForPushNotificationsAsync,
  setupForegroundNotificationHandler,
} from '@/shared/utils/firebase';
import ErrorBoundary from './shared/utils/errorBoundary.utils';
import { ToastUI } from './components/ToastUi';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [ready, setReady] = useState(false);
  const scale = useRef(new Animated.Value(0.5)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const { setFcmToken, refreshUser, token } = useAuthStore();

  useEffect(() => {
    let unsub: (() => void) | undefined;

    const init = async () => {
      try {
        // 1. Ask for push permission & get token (if granted)
        const fcm = await registerForPushNotificationsAsync();
        if (fcm) {
          const { fcmToken, deviceId, deviceName } = fcm;
          await setFcmToken(fcmToken);
          console.log('App registered with FCM & Device Info:', {
            fcmToken,
            deviceId,
            deviceName,
          });
        }

        // 2. Setup foreground notifications
        unsub = setupForegroundNotificationHandler();

        // 3. Refresh user in background
        if (token) {
          console.log('App start → refreshing user...');
          console.log('Auth token', token);

          const userPromise = refreshUser();
          const timeout = new Promise((_, reject) =>
            setTimeout(() => reject(new Error('User fetch timeout')), 8000)
          );
          await Promise.race([userPromise, timeout]).catch(e => {
            console.warn('User refresh failed/timeout (continuing):', e);
          });
        }

        // 4. Logo animation – **always runs to completion**
        Animated.parallel([
          Animated.timing(scale, {
            toValue: 1.2,
            duration: 4500,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 1,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]).start(() => {
          Animated.timing(opacity, {
            toValue: 0,
            duration: 800,
            useNativeDriver: true,
          }).start(async () => {
            try {
              await SplashScreen.hideAsync();
            } catch (e) {
              console.warn('hideAsync error (ignored):', e);
            } finally {
              setReady(true); // <-- ALWAYS show the app
            }
          });
        });
      } catch (e) {
        console.error('App init error:', e);
        await SplashScreen.hideAsync().catch(() => { });
        setReady(true);
      }
    };


    init();

    return () => unsub?.();
  }, []); // ← run **once**

  // -----------------------------------------------------------------
  // Splash UI
  // -----------------------------------------------------------------
  if (!ready) {
    return (
      <View style={styles.splashContainer}>
        <Animated.Image
          source={require('@/assets/images/splash-1242.png')}  // ← Use splash image
          style={[
            styles.logo,
            { opacity, transform: [{ scale }] }
          ]}
          resizeMode="contain"
        />
      </View>
    );
  }

  // -----------------------------------------------------------------
  // Main app
  // -----------------------------------------------------------------
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ErrorBoundary>
        <AppNavigator />
        <ToastUI />
      </ErrorBoundary>

    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '60%',
    aspectRatio: 1,        // ← Forces perfect square
    maxWidth: 300,
    maxHeight: 300,
  },
});