import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect, useState, useRef } from 'react';
import { View, Animated, StyleSheet, Easing, Alert } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from '@/navigation/AppNavigator';
import { onTokenRefresh } from '@react-native-firebase/messaging';
import { initializeFirebase, setupBackgroundMessageHandler, getFcmToken, onForegroundMessage } from './shared/utils/firebase';


SplashScreen.preventAutoHideAsync();

export default function App() {
  const [showAnimatedSplash, setShowAnimatedSplash] = useState(true);
  const scale = useRef(new Animated.Value(0.5)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Initialize Firebase
        initializeFirebase();

        // Setup background notification handler
        await setupBackgroundMessageHandler();

        // Get and log FCM token
        const token = await getFcmToken();
        if (token) {
          console.log('Initial FCM Token in App.tsx:', token);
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

        // Start animation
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
            duration: 1000,
            easing: Easing.in(Easing.ease),
            useNativeDriver: true,
          }).start(async () => {
            await SplashScreen.hideAsync();
            setShowAnimatedSplash(false);
          });
        });

        // Cleanup listeners on unmount
        return () => {
          unsubscribeMessage();
          unsubscribeToken();
        };
      } catch (error) {
        console.error('App initialization error:', error);
        // Proceed to hide splash screen to avoid hanging
        Animated.timing(opacity, {
          toValue: 0,
          duration: 1000,
          easing: Easing.in(Easing.ease),
          useNativeDriver: true,
        }).start(async () => {
          await SplashScreen.hideAsync();
          setShowAnimatedSplash(false);
        });
      }
    };

    initializeApp();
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