import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import * as Device from 'expo-device';

// ============================================================================
// FIREBASE MESSAGING - SAFE NO-OP MODULE
// ============================================================================
// This module is designed to work whether Firebase plugins are installed or not.
// If Firebase is not available, all functions return safe defaults.
// ============================================================================

// Only import Firebase messaging on native platforms
let messaging: any = null;
let firebaseAvailable = false;

if (Platform.OS !== 'web') {
  try {
    // Check if we're in Expo Go or a development build
    const Constants = require('expo-constants').default;
    const isExpoGo = Constants.appOwnership === 'expo';

    if (!isExpoGo) {
      // Only load Firebase in development/production builds, not Expo Go
      try {
        messaging = require('@react-native-firebase/messaging').default;
        firebaseAvailable = true;
        console.log('✅ Firebase messaging loaded successfully');
      } catch (e) {
        console.warn('⚠️ Firebase messaging not available (this is OK for builds without Firebase plugins)');
        firebaseAvailable = false;
      }
    } else {
      console.log('ℹ️ Running in Expo Go - Firebase messaging disabled');
    }
  } catch (e) {
    console.warn('⚠️ Firebase messaging not available:', e);
    firebaseAvailable = false;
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
      console.log('ℹ️ Push notifications not supported on web');
      return null;
    }

    if (!firebaseAvailable || !messaging) {
      console.log('ℹ️ Firebase messaging not available - skipping push notification registration');
      return null;
    }

    if (!Device.isDevice) {
      console.log('ℹ️ Push notifications only work on physical devices');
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
      console.log('⚠️ User denied push notification permissions');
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

    console.log('✅ FCM Token:', fcmToken);
    console.log('✅ Device ID:', deviceId);
    console.log('✅ Device Name:', deviceName);

    // Android notification channel setup
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
      });
    }

    return { fcmToken, deviceId, deviceName };
  } catch (err) {
    console.error('❌ Error registering for push notifications:', err);
    return null;
  }
}

// FOREGROUND: Show local notification using expo-notifications
export function setupForegroundNotificationHandler() {
  if (Platform.OS === 'web' || !firebaseAvailable || !messaging) {
    console.log('ℹ️ Foreground notifications not available - returning no-op cleanup function');
    return () => { }; // Return empty cleanup function
  }

  try {
    return messaging().onMessage(async (remoteMessage) => {
      console.log('📨 FCM Foreground Message:', remoteMessage);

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
  } catch (err) {
    console.error('❌ Error setting up foreground notification handler:', err);
    return () => { }; // Return empty cleanup function on error
  }
}

// BACKGROUND: Android handles FCM notifications automatically
if (Platform.OS !== 'web' && firebaseAvailable && messaging) {
  try {
    messaging().setBackgroundMessageHandler(async (remoteMessage) => {
      console.log('📨 FCM Background Message:', remoteMessage);
    });
  } catch (err) {
    console.error('❌ Error setting up background message handler:', err);
  }
}
