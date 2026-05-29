// App.tsx
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect, useState, useRef } from 'react';
import { View, Animated, StyleSheet, Easing } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from '@/navigation/AppNavigator';
import { useAuthStore } from '@/shared/store/useAuthStore';
import ErrorBoundary from './shared/utils/errorBoundary.utils';
import { ToastUI } from './components/ToastUi';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [ready, setReady] = useState(false);
  const scale = useRef(new Animated.Value(0.5)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const { refreshUser, token } = useAuthStore();

  // Fallback timeout - force app to open after 5 seconds no matter what
  useEffect(() => {
    const fallbackTimer = setTimeout(() => {
      console.warn('Fallback timeout triggered - forcing app to open');
      SplashScreen.hideAsync().catch(() => { });
      setReady(true);
    }, 5000); // 5 second maximum wait

    return () => clearTimeout(fallbackTimer);
  }, []);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      try {
        // Start animation immediately (non-blocking)
        Animated.parallel([
          Animated.timing(scale, {
            toValue: 1.2,
            duration: 2000, // Reduced from 4500ms to 2000ms
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 1,
            duration: 800, // Reduced from 1000ms
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]).start(() => {
          if (!mounted) return;

          Animated.timing(opacity, {
            toValue: 0,
            duration: 500, // Reduced from 800ms
            useNativeDriver: true,
          }).start(async () => {
            if (!mounted) return;

            try {
              await SplashScreen.hideAsync();
            } catch (e) {
              console.warn('hideAsync error (ignored):', e);
            } finally {
              if (mounted) {
                setReady(true); // <-- ALWAYS show the app
              }
            }
          });
        });

        // Run user refresh in background (non-blocking)
        if (token) {
          Promise.race([
            refreshUser().catch(e => {
              console.warn('User refresh failed (continuing):', e);
            }),
            new Promise((_, reject) =>
              setTimeout(() => reject(new Error('User fetch timeout')), 3000)
            ),
          ]).catch(e => {
            console.warn('User refresh timeout (continuing):', e);
          });
        }

      } catch (e) {
        console.error('App init error:', e);
        if (mounted) {
          await SplashScreen.hideAsync().catch(() => { });
          setReady(true);
        }
      }
    };

    init();

    return () => {
      mounted = false;
    };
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