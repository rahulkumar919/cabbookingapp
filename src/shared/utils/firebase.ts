// src/shared/utils/firebase.ts
import messaging from '@react-native-firebase/messaging';
import * as Notifications from 'expo-notifications';
import { Platform, Alert } from 'react-native';
import * as Device from 'expo-device';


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
    if (!Device.isDevice) {
      console.log('Push notifications only work on physical devices');
      return null;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    // 👇 Ask permission only if not already granted
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    // 👇 If user denied, stop and return null
    if (finalStatus !== 'granted') {
      console.log('User denied push notification permissions');
      return null;
    }

    // 👇 Get FCM token (Expo-managed or bare)
    const fcmToken = await messaging().getToken();
    console.log('FCM Token:',fcmToken);

    if (Platform.OS === 'android') {
      Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
      });
    }

    return fcmToken;
  } catch (err) {
    console.error('Error registering for push notifications:', err);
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