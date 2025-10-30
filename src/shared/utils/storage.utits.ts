// shared/utils/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  TOKEN: 'token',
  FCM_TOKEN: 'fcmToken',
} as const;

export const storage = {
  getToken: async (): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.TOKEN);
    } catch (e) {
      console.error('storage.getToken error:', e);
      return null;
    }
  },

  setToken: async (token: string | null): Promise<void> => {
    try {
      if (token) await AsyncStorage.setItem(STORAGE_KEYS.TOKEN, token);
      else await AsyncStorage.removeItem(STORAGE_KEYS.TOKEN);
    } catch (e) {
      console.error('storage.setToken error:', e);
    }
  },

  getFcmToken: async (): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.FCM_TOKEN);
    } catch (e) {
      console.error('storage.getFcmToken error:', e);
      return null;
    }
  },

  setFcmToken: async (token: string | null): Promise<void> => {
    try {
      if (token) await AsyncStorage.setItem(STORAGE_KEYS.FCM_TOKEN, token);
      else await AsyncStorage.removeItem(STORAGE_KEYS.FCM_TOKEN);
    } catch (e) {
      console.error('storage.setFcmToken error:', e);
    }
  },

clearAuth: async (): Promise<void> => {
  try {
    // ❌ Don't remove FCM token — only clear authentication data
    await AsyncStorage.removeItem(STORAGE_KEYS.TOKEN);
  } catch (e) {
    console.error('storage.clearAuth error:', e);
  }
},

};