// import * as Notifications from 'expo-notifications';
// import * as Device from 'expo-device';
// import { Platform } from 'react-native';

// // Configure notification behavior
// Notifications.setNotificationHandler({
//   handleNotification: async () => ({
//     shouldShowAlert: true,
//     shouldPlaySound: true,
//     shouldSetBadge: false,
//   }),
// });

// export async function registerForPushNotificationsAsync() {
//   if (!Device.isDevice) {
//     console.warn('❌ Must use a physical device for push notifications');
//     return null;
//   }

//   // Ask for permissions
//   const { status: existingStatus } = await Notifications.getPermissionsAsync();
//   let finalStatus = existingStatus;

//   if (existingStatus !== 'granted') {
//     const { status } = await Notifications.requestPermissionsAsync();
//     finalStatus = status;
//   }

//   if (finalStatus !== 'granted') {
//     console.warn('⚠️ Push notification permission not granted');
//     return null;
//   }

//   let realFcmToken: string | null = null;

//   // ✅ Get real FCM token (Android only)
//   if (Platform.OS === 'android') {
//     try {
//       const { data: devicePushToken } = await Notifications.getDevicePushTokenAsync();
//       realFcmToken = devicePushToken;
//       console.log('🔥 Real FCM Token:', realFcmToken);
//     } catch (error) {
//       console.error('🚨 Error getting FCM token:', error);
//     }

//     // Configure Android notification channel
//     await Notifications.setNotificationChannelAsync('default', {
//       name: 'default',
//       importance: Notifications.AndroidImportance.MAX,
//       vibrationPattern: [0, 250, 250, 250],
//       lightColor: '#FF231F7C',
//     });
//   } else {
//     console.log('ℹ️ FCM token only available on Android');
//   }

//   return realFcmToken;
// }

// // ✅ Notification listeners
// export function setupNotificationListeners() {
//   const receivedListener = Notifications.addNotificationReceivedListener((notification) => {
//     console.log('📩 Notification received:', notification);
//   });

//   const responseListener = Notifications.addNotificationResponseReceivedListener((response) => {
//     console.log('👆 Notification tapped:', response);
//   });

//   return () => {
//     receivedListener.remove();
//     responseListener.remove();
//   };
// }
