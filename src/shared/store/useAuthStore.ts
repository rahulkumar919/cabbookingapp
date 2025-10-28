import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface UserData {
  id: string;
  phoneNumber: string;
  name: string;
  email?: string | null;
  isVerified: boolean;
  isActive: boolean;
  role: string;
  profilePicture?: string | null;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
  };
  preferences?: Record<string, any>;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

interface AuthState {
  token: string | null;
  fcmToken: string | null;
  user: UserData | null;
  setToken: (token: string | null) => Promise<void>;
  setFcmToken: (token: string | null) => Promise<void>;
  setUser: (user: UserData | null) => void;
  clearAuth: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null,
  fcmToken: null,
  user: null,

  setToken: async (token) => {
    try {
      if (token) await AsyncStorage.setItem("token", token);
      else await AsyncStorage.removeItem("token");
      set({ token });
    } catch (error) {
      console.error("Error saving auth token:", error);
    }
  },

  setFcmToken: async (token) => {
    try {
      if (token) await AsyncStorage.setItem("fcmToken", token);
      else await AsyncStorage.removeItem("fcmToken");
      set({ fcmToken: token });
    } catch (error) {
      console.error("Error saving FCM token:", error);
    }
  },

  setUser: (user) => set({ user }),

  clearAuth: async () => {
    try {
      await AsyncStorage.multiRemove(["token", "fcmToken"]);
      set({ token: null, fcmToken: null, user: null });
    } catch (error) {
      console.error("Error clearing tokens:", error);
    }
  },

  refreshUser: async () => {
    try {
      const { getUser } = await import("@/services/user/getuser");
      const data = await getUser();
      set({ user: data });
      console.log("✅ Zustand refreshed user data");
    } catch (error) {
      console.error("❌ Failed to refresh user:", error);
    }
  },
}));

// ✅ Silent rehydration (no console spam)
(async () => {
  try {
    const [token, fcmToken] = await Promise.all([
      AsyncStorage.getItem("token"),
      AsyncStorage.getItem("fcmToken"),
    ]);
    useAuthStore.setState({ token, fcmToken });
  } catch (error) {
    console.error("Error loading stored tokens:", error);
  }
})();
