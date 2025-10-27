import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthState {
  token: string | null;
  fcmToken: string | null;
  setToken: (token: string | null) => Promise<void>;
  setFcmToken: (token: string | null) => Promise<void>;
  clearAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  fcmToken: null,

  setToken: async (token) => {
    try {
      if (token) {
        await AsyncStorage.setItem('token', token);
      } else {
        await AsyncStorage.removeItem('token');
      }
      set({ token });
    } catch (error) {
      console.error('Error saving auth token:', error);
    }
  },

  setFcmToken: async (token) => {
    try {
      if (token) {
        await AsyncStorage.setItem('fcmToken', token);
      } else {
        await AsyncStorage.removeItem('fcmToken');
      }
      set({ fcmToken: token });
    } catch (error) {
      console.error('Error saving FCM token:', error);
    }
  },

  clearAuth: async () => {
    try {
      await AsyncStorage.multiRemove(['token', 'fcmToken']);
      set({ token: null, fcmToken: null });
    } catch (error) {
      console.error('Error clearing tokens:', error);
    }
  },
}));

// ✅ Initialize store with existing saved tokens when app starts
AsyncStorage.getItem('token').then((token) => {
  if (token) useAuthStore.setState({ token });
});
AsyncStorage.getItem('fcmToken').then((token) => {
  if (token) useAuthStore.setState({ fcmToken: token });
});
