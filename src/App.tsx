import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect, useState, useRef } from 'react';
import { View, Animated, StyleSheet, Easing } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from '@/navigation/AppNavigator';
import { useAuthStore } from './shared/store/useAuthStore';
import { registerForPushNotificationsAsync } from './shared/utils/firebase';
import { setupNotificationListeners } from './shared/utils/notification';


SplashScreen.preventAutoHideAsync();

export default function App() {
  const [showAnimatedSplash, setShowAnimatedSplash] = useState(true);
  const scale = useRef(new Animated.Value(0.5)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const initializeApp = async () => {
      try {
        const { setFcmToken, token } = useAuthStore.getState();

        // ✅ Register for real FCM token (Expo + Firebase)
        const fcmToken = await registerForPushNotificationsAsync();
        if (fcmToken) {
          await setFcmToken(fcmToken);
        }

        console.log('Auth Token:', token || 'undefined');
        console.log('🔥 Real FCM Token:', fcmToken || 'undefined');

        // ✅ Setup foreground + response notification handlers
        const unsubscribe = setupNotificationListeners();

        // ✅ Splash animation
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

        return unsubscribe;
      } catch (error) {
        console.error('🚨 App initialization error:', error);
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
