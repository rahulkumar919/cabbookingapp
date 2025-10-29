// firebase.ts
import { firebase } from '@react-native-firebase/app';
import messaging from '@react-native-firebase/messaging';

// ✅ Firebase configuration (only needed if not auto-initialized from google-services.json)
const firebaseConfig = {
  apiKey: "AIzaSyBfv6-h37DTo3jdqv8DdDq_FoLAOXDNksw",
  authDomain: "taxibazar-d45c2.firebaseapp.com",
  projectId: "taxibazar-d45c2",
  storageBucket: "taxibazar-d45c2.firebasestorage.app",
  messagingSenderId: "869702217365",
  appId: "1:869702217365:android:dfca727ce6d971a6f2f59c",
};

// Initialize Firebase if not already done
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// ✅ Request permission and get real FCM token
export async function registerForPushNotificationsAsync(): Promise<string | null> {
  try {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (!enabled) {
      console.warn('❌ Notification permission not granted');
      return null;
    }

    // ✅ Get the real FCM token
    const fcmToken = await messaging().getToken();
    console.log('🔥 Real FCM Token:', fcmToken);

    return fcmToken;
  } catch (error) {
    console.error('🚨 Error fetching FCM token:', error);
    return null;
  }
}

// ✅ Optional foreground listener
export function setupForegroundNotificationHandler() {
  return messaging().onMessage(async (remoteMessage:any) => {
    console.log('📩 FCM message received in foreground:', remoteMessage);
  });
}
