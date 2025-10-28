// ✅ firebase.ts — Expo + Firebase setup for real FCM token
import { initializeApp, getApps, getApp } from "firebase/app";
import { getMessaging, getToken, onMessage, isSupported } from "firebase/messaging";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import { Platform } from "react-native";

// 🚀 Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBfv6-h37DTo3jdqv8DdDq_FoLAOXDNksw",
  authDomain: "taxibazar-d45c2.firebaseapp.com",
  projectId: "taxibazar-d45c2",
  storageBucket: "taxibazar-d45c2.firebasestorage.app",
  messagingSenderId: "869702217365",
  appId: "1:869702217365:android:dfca727ce6d971a6f2f59c",
};

// 🔥 Initialize Firebase only once
let firebaseApp;
if (!getApps().length) {
  firebaseApp = initializeApp(firebaseConfig);
} else {
  firebaseApp = getApp();
}

export { firebaseApp };

// ✅ Request permissions and get real FCM token
export async function registerForPushNotificationsAsync(): Promise<string | null> {
  if (!Device.isDevice) {
    console.warn("❌ Must use physical device for Push Notifications");
    return null;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== "granted") {
    alert("⚠️ Failed to get notification permissions!");
    return null;
  }

  try {
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#FF231F7C",
      });
    }

    // ✅ Check if messaging is supported (needed for web/native distinction)
    const supported = await isSupported();
    if (!supported) {
      console.warn("⚠️ Firebase Messaging not supported on this platform");
      return null;
    }

    const messaging = getMessaging(firebaseApp);
    const fcmToken = await getToken(messaging, {
      vapidKey: "YOUR_WEB_PUSH_CERTIFICATE_KEY_HERE", // Replace with your Firebase Web Push key
    });

    console.log("🔥 Real FCM Token:", fcmToken);
    return fcmToken;
  } catch (error) {
    console.error("🚨 Error getting FCM token:", error);
    return null;
  }
}

// ✅ Foreground message handler
export function setupForegroundNotificationHandler() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });

  // 👂 Listen for foreground FCM messages
  isSupported().then((supported) => {
    if (supported) {
      const messaging = getMessaging(firebaseApp);
      onMessage(messaging, (payload) => {
        console.log("📩 Foreground FCM message received:", payload);
      });
    }
  });
}
