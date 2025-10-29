// src/shared/utils/firebase.ts
import messaging from '@react-native-firebase/messaging';
import * as Notifications from 'expo-notifications';
import { Platform, Alert } from 'react-native';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function registerForPushNotificationsAsync(): Promise<string | null> {
  try {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (!enabled) {
      console.warn('Notification permission not granted');
      return null;
    }

    const fcmToken = await messaging().getToken();
    console.log('Real FCM Token:', fcmToken);
    return fcmToken;
  } catch (error) {
    console.error('Error fetching FCM token:', error);
    return null;
  }
}

// FOREGROUND: Show local notification using expo-notifications
export function setupForegroundNotificationHandler() {
  return messaging().onMessage(async (remoteMessage) => {
    console.log('FCM Foreground Message:', remoteMessage);

    const { title, body } = remoteMessage.notification || {};

    // Show notification in foreground
    await Notifications.scheduleNotificationAsync({
      content: {
        title: title || 'New Message',
        body: body || 'Tap to open',
        sound: true,
      },
      trigger: null, // Show immediately
    });
  });
}

// Background handler (Android shows FCM notification automatically)
messaging().setBackgroundMessageHandler(async (remoteMessage) => {
  console.log('FCM Background Message:', remoteMessage);
});