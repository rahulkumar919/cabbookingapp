import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect, useState, useRef } from 'react';
import { View, Animated, StyleSheet, Easing, Alert } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from '@/navigation/AppNavigator';
import { onTokenRefresh } from '@react-native-firebase/messaging';
import { setupBackgroundMessageHandler, getFcmToken, onForegroundMessage } from './shared/utils/firebase';


SplashScreen.preventAutoHideAsync();

export default function App() {
  const [showAnimatedSplash, setShowAnimatedSplash] = useState(true);

  const scale = useRef(new Animated.Value(0.5)).current; // Start smaller for noticeable zoom
  const opacity = useRef(new Animated.Value(0)).current; // Start transparent

  useEffect(() => {
    // Initialize FCM
    const initializeFCM = async () => {
      try {
        // Setup background notification handler
        await setupBackgroundMessageHandler();

        // Get and log FCM token
        const token = await getFcmToken();
        if (token) {
          console.log('Initial FCM Token in App.tsx:', token); // Additional log for visibility
        } else {
          console.warn('No FCM token retrieved');
        }

        // Handle foreground notifications
        const unsubscribeMessage = onForegroundMessage((message) => {
          Alert.alert('New Notification', message.notification?.title || 'Notification');
        });

        // Handle token refresh
        const unsubscribeToken = onTokenRefresh((token) => {
          console.log('Refreshed FCM Token in App.tsx:', token);
        });

        // Cleanup listeners on unmount
        return () => {
          unsubscribeMessage();
          unsubscribeToken();
        };
      } catch (error) {
        console.error('FCM initialization error:', error);
      }
    };

    // Start animation and FCM initialization
    initializeFCM();

    Animated.parallel([
      Animated.timing(scale, {
        toValue: 1.2, // Zoom out to slightly larger
        duration: 4500, // 4.5 seconds for smooth zoom
        easing: Easing.out(Easing.cubic), // Smooth cubic easing
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1, // Fade in
        duration: 1000, // Fade in over 1 second
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(() => {
      // After zoom, fade out
      Animated.timing(opacity, {
        toValue: 0,
        duration: 1000, // Fade out over 1 second
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }).start(async () => {
        // Hide splash screen and transition to app
        await SplashScreen.hideAsync();
        setShowAnimatedSplash(false);
      });
    });
  }, []);

  if (showAnimatedSplash) {
    return (
      <View style={styles.splashContainer}>
        <Animated.Image
          source={require('@/assets/images/logo-bazar.png')}
          style={[
            styles.logo,
            {
              opacity,
              transform: [{ scale }],
            },
          ]}
          resizeMode="contain"
        />
      </View>
    );
  }

  // Once splash completes
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppNavigator />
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
    width: 200,
    height: 200,
  },
});