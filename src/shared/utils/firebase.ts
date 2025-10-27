import { initializeApp, getApps, getApp, FirebaseApp } from '@react-native-firebase/app';
import { getMessaging, getToken, onMessage, Messaging, RemoteMessage, setBackgroundMessageHandler, onNotificationOpenedApp } from '@react-native-firebase/messaging';
import { Alert, PermissionsAndroid, Platform } from 'react-native';
import { useAuthStore } from '../store/useAuthStore';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBfv6-h37DTo3jdqv8DdDq_FoLAOXDNksw",
  authDomain: "taxibazar-d45c2.firebaseapp.com",
  projectId: "taxibazar-d45c2",
  storageBucket: "taxibazar-d45c2.firebasestorage.app",
  messagingSenderId: "869702217365",
  appId: "1:869702217365:android:dfca727ce6d971a6f2f59c",
};

let app: FirebaseApp | null = null;
let messaging: Messaging | null = null;

export function initializeFirebase(): FirebaseApp {
  try {
    console.log('Starting Firebase initialization with config:', JSON.stringify(firebaseConfig));
    if (!getApps().length) {
      console.log('No apps found, initializing new Firebase app...');
      app = initializeApp(firebaseConfig);
      console.log('Firebase app initialized:', app.name);
    } else {
      app = getApp();
      console.log('Using existing Firebase app:', app.name);
    }
    return app;
  } catch (error) {
    console.error('Firebase initialization failed:', error);
    throw new Error(`Failed to initialize Firebase: ${error}`);
  }
}

export function getMessagingInstance(): Messaging {
  if (!app) {
    console.log('App not initialized, calling initializeFirebase...');
    app = initializeFirebase();
  }
  if (!messaging) {
    console.log('Initializing messaging...');
    try {
      messaging = getMessaging(app);
      console.log('Messaging initialized successfully');
    } catch (error) {
      console.error('Failed to initialize messaging:', error);
      throw new Error(`Failed to initialize messaging: ${error}`);
    }
  }
  return messaging;
}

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


export async function getFcmToken(): Promise<string | null> {
  try {
    const hasPermission = await requestNotificationPermission();
    if (!hasPermission) {
      console.warn('Notification permission not granted');
      return null;
    }

    const messagingInstance = getMessagingInstance();
    const token = await getToken(messagingInstance);
    console.log('FCM Token:', token);

    // ✅ Save to Zustand
    await useAuthStore.getState().setFcmToken(token);

    return token;
  } catch (error) {
    console.error('Error getting FCM token:', error);
    return null;
  }
}

export function onTokenRefresh(callback: (token: string) => void): () => void {
  const messagingInstance = getMessagingInstance();
  return messagingInstance.onTokenRefresh((token) => {
    console.log('Refreshed FCM Token:', token);
    callback(token);
  });
}

export function onForegroundMessage(callback: (message: RemoteMessage) => void): () => void {
  const messagingInstance = getMessagingInstance();
  return onMessage(messagingInstance, async (message: RemoteMessage) => {
    console.log('Foreground message:', message);
    callback(message);
  });
}

export async function setupBackgroundMessageHandler(): Promise<void> {
  const messagingInstance = getMessagingInstance();
  setBackgroundMessageHandler(messagingInstance, async (message: RemoteMessage) => {
    console.log('Background message:', message);
  });

  const initialNotification = await messagingInstance.getInitialNotification();
  if (initialNotification) {
    console.log('App opened from notification:', initialNotification);
  }

  onNotificationOpenedApp(messagingInstance, (message: RemoteMessage) => {
    console.log('Notification opened:', message);
  });
}