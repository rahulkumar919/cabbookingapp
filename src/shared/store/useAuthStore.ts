import { create } from 'zustand';
import { getUser, UserProfile } from '@/services/user/getuser';
import { storage } from '../utils/storage.utits';
import { registerLogoutHandler } from '@/shared/api/axiosInstance'; // ✅ import here

interface AuthState {
  token: string | null;
  fcmToken: string | null;
  user: UserProfile | null;
  isLoading: boolean;
  isRefreshing: boolean;
  login: (token: string, fcm?: string) => Promise<void>;
  logout: () => Promise<void>;
  setFcmToken: (t: string) => Promise<void>;
  refreshUser: () => Promise<void>;
  updateUserLocally: (updates: Partial<UserProfile>) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null,
  fcmToken: null,
  user: null,
  isLoading: false,
  isRefreshing: false,

  login: async (token, fcm) => {
    await storage.setToken(token);
    if (fcm) await storage.setFcmToken(fcm);
    set({ token, fcmToken: fcm ?? get().fcmToken });
    await get().refreshUser();
  },

  logout: async () => {
    const fcm = await storage.getFcmToken();
    await storage.clearAuth();
    if (fcm) await storage.setFcmToken(fcm);
    set({ token: null, user: null, isLoading: false, fcmToken: fcm || null });
    console.log("✅ User logged out successfully, FCM token preserved:", fcm);
  },

  setFcmToken: async t => {
    await storage.setFcmToken(t);
    set({ fcmToken: t });
  },

  refreshUser: async () => {
    const { isRefreshing } = get();
    if (isRefreshing) {
      console.log("⚠️ Skipping duplicate refreshUser call");
      return;
    }

    set({ isLoading: true });
    try {
      const token = await storage.getToken();
      if (!token) {
        set({ user: null, isLoading: false });
        return;
      }

      let user;
      for (let i = 0; i < 3; i++) {
        try {
          user = await getUser();
          break;
        } catch (e: any) {
          if (i === 2) throw e;
          await new Promise(r => setTimeout(r, 1000 * (i + 1)));
        }
      }

      if (!user) throw new Error('Failed after retries');

      set({ user, isLoading: false });
      console.log('User refreshed →', user.name, user.email);
    } catch (e: any) {
      console.error('refreshUser error:', e);
      set({ user: null, isLoading: false });

      if (e.message?.includes('401')) {
        get().logout();
      } else {
        console.warn('Keeping user logged in despite refresh failure');
      }
    }
  },

  updateUserLocally: updates =>
    set(s => ({ user: s.user ? { ...s.user, ...updates } : null })),
}));

// -------------------------------------------------------------
// 🧩 Register the logout handler (after store creation)
// -------------------------------------------------------------
registerLogoutHandler(() => useAuthStore.getState().logout());

// -------------------------------------------------------------
// 🪄 Re-hydrate token & FCM on app start
// -------------------------------------------------------------
(async () => {
  try {
    const [t, f] = await Promise.all([storage.getToken(), storage.getFcmToken()]);
    if (t) {
      useAuthStore.setState({ token: t, fcmToken: f ?? null });
    }
  } catch (e) {
    console.error('Auth store rehydration error:', e);
  }
})();