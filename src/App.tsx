import * as SplashScreen from 'expo-splash-screen';
import * as Notifications from 'expo-notifications';
import React, { useEffect, useState, useRef } from 'react';
import { View, Animated, StyleSheet, Easing, Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from '@/navigation/AppNavigator';
import { onTokenRefresh } from '@react-native-firebase/messaging';
import { initializeFirebase, setupBackgroundMessageHandler, getFcmToken, onForegroundMessage } from './shared/utils/firebase';
import { registerForPushNotificationsAsync } from './shared/utils/notification';


SplashScreen.preventAutoHideAsync();

export default function App() {
  const [showAnimatedSplash, setShowAnimatedSplash] = useState(true);
  const scale = useRef(new Animated.Value(0.5)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const initializeApp = async () => {
      try {
        initializeFirebase();
        await setupBackgroundMessageHandler();

        // Get FCM token (for backend)
        const fcmToken = await getFcmToken();
        if (fcmToken) console.log('Initial FCM Token (Firebase):', fcmToken);

        // Get Expo Push token (for local notifications)
        const expoPushToken = await registerForPushNotificationsAsync();
        console.log('Expo Push Token (Local):', expoPushToken);

        // Foreground FCM message → show local notification
        const unsubscribeMessage = onForegroundMessage(async (message) => {
          console.log('Foreground message:', message);

          await Notifications.scheduleNotificationAsync({
            content: {
              title: message.notification?.title || 'Notification',
              body: message.notification?.body || '',
              data: message.data,
              sound: 'default',
            },
            trigger: null,
          });
        });

        const unsubscribeToken = onTokenRefresh((token) => {
          console.log('Refreshed FCM Token:', token);
        });

        // Splash animation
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

        return () => {
          unsubscribeMessage();
          unsubscribeToken();
        };
      } catch (error) {
        console.error('App initialization error:', error);
        await SplashScreen.hideAsync();
        setShowAnimatedSplash(false);
      }
    };

    initializeApp();
  }, []);

  if (showAnimatedSplash) {
    return (
      <View style={styles.splashContainer}>
        <Animated.Image
          source={require('@/assets/images/logo-bazar.png')}
          style={[styles.logo, { opacity, transform: [{ scale }] }]}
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
