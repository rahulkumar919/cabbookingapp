import { initializeApp, getApps, getApp } from '@react-native-firebase/app';
import { getMessaging, getToken, onMessage, Messaging, RemoteMessage, onNotificationOpenedApp, setBackgroundMessageHandler } from '@react-native-firebase/messaging';
import { Alert, PermissionsAndroid, Platform } from 'react-native';

// Firebase configuration (from your google-services.json)
const firebaseConfig = {
  apiKey: "AIzaSyBfv6-h37DTo3jdqv8DdDq_FoLAOXDNksw",
  authDomain: "taxibazar-d45c2.firebaseapp.com",
  projectId: "taxibazar-d45c2",
  storageBucket: "taxibazar-d45c2.firebasestorage.app",
  messagingSenderId: "869702217365",
  appId: "1:869702217365:android:dfca727ce6d971a6f2f59c",
};

// Initialize Firebase app (only if not already initialized)
let messaging: Messaging;
if (!getApps().length) {
  const app = initializeApp(firebaseConfig);
  messaging = getMessaging(app);
} else {
  messaging = getMessaging(getApp());
}

// Request notification permissions for Android
export async function requestNotificationPermission(): Promise<boolean> {
  try {
    if (Platform.OS === 'android' && Platform.Version >= 33) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        Alert.alert('Permission Denied', 'Please enable notifications in settings.');
        return false;
      }
    }
    return true;
  } catch (error) {
    console.error('Error requesting permission:', error);
    return false;
  }
}

// Get FCM token
export async function getFcmToken(): Promise<string | null> {
  try {
    const hasPermission = await requestNotificationPermission();
    if (!hasPermission) return null;

    const token = await getToken(messaging);
    console.log('FCM Token:', token); // Log token here
    return token;
  } catch (error) {
    console.error('Error getting FCM token:', error);
    return null;
  }
}

// Handle token refresh
export function onTokenRefresh(callback: (token: string) => void): () => void {
  return messaging.onTokenRefresh(token => {
    console.log('Refreshed FCM Token:', token); // Log refreshed token
    callback(token);
  });
}

// Handle foreground notifications
export function onForegroundMessage(
  callback: (message: RemoteMessage) => void,
): () => void {
  return onMessage(messaging, async (message: RemoteMessage) => {
    console.log('Foreground message:', message);
    callback(message);
  });
}

// Handle background/quit state notifications
export async function setupBackgroundMessageHandler(): Promise<void> {
  setBackgroundMessageHandler(messaging, async (message: RemoteMessage) => {
    console.log('Background message:', message);
  });

  const initialNotification = await messaging.getInitialNotification();
  if (initialNotification) {
    console.log('App opened from notification:', initialNotification);
  }

  onNotificationOpenedApp(messaging, (message: RemoteMessage) => {
    console.log('Notification opened:', message);
  });
}