import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import * as Device from 'expo-device';

// Only import Firebase messaging on native platforms
let messaging: any = null;
if (Platform.OS !== 'web') {
  try {
    messaging = require('@react-native-firebase/messaging').default;
  } catch (e) {
    console.warn('Firebase messaging not available:', e);
  }
}

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export interface DeviceRegistrationInfo {
  fcmToken: string;
  deviceId: string;
  deviceName: string | null;
}

export async function registerForPushNotificationsAsync(): Promise<DeviceRegistrationInfo | null> {
  try {
    // Skip Firebase on web platform
    if (Platform.OS === 'web') {
      console.log('Push notifications not supported on web');
      return null;
    }

    if (!messaging) {
      console.log('Firebase messaging not available');
      return null;
    }

    if (!Device.isDevice) {
      console.log('Push notifications only work on physical devices');
      return null;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    // Ask permission only if not already granted
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.log('User denied push notification permissions');
      return null;
    }

    // ✅ Get FCM token
    const fcmToken = await messaging().getToken();

    // ✅ Get Device info
    const deviceId =
      Device.osInternalBuildId ||
      Device.osBuildId ||
      Device.modelId ||
      Device.deviceType?.toString() ||
      'unknown';

    const deviceName = Device.modelName ?? 'unknown';

    console.log('FCM Token:', fcmToken);
    console.log('Device ID:', deviceId);
    console.log('Device Name:', deviceName);

    // Android notification channel setup
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
      });
    }

    return { fcmToken, deviceId, deviceName };
  } catch (err) {
    console.error('Error registering for push notifications:', err);
    return null;
  }
}

// FOREGROUND: Show local notification using expo-notifications
export function setupForegroundNotificationHandler() {
  if (Platform.OS === 'web' || !messaging) {
    console.log('Foreground notifications not supported on web');
    return () => { }; // Return empty cleanup function
  }

  return messaging().onMessage(async (remoteMessage) => {
    console.log('FCM Foreground Message:', remoteMessage);

    const { title, body } = remoteMessage.notification || {};

    await Notifications.scheduleNotificationAsync({
      content: {
        title: title || 'New Message',
        body: body || 'Tap to open',
        sound: true,
      },
      trigger: null,
    });
  });
}

// BACKGROUND: Android handles FCM notifications automatically
if (Platform.OS !== 'web' && messaging) {
  messaging().setBackgroundMessageHandler(async (remoteMessage) => {
    console.log('FCM Background Message:', remoteMessage);
  });
}
