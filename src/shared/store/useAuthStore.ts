// shared/store/useAuthStore.ts
import { create } from 'zustand';
import { storage } from '@/shared/utils/storage';
import { getUser, UserProfile } from '@/services/user/getuser';

interface AuthState {
  token: string | null;
  fcmToken: string | null;
  user: UserProfile | null;
  isLoading: boolean;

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

  login: async (token, fcm) => {
    await storage.setToken(token);
    if (fcm) await storage.setFcmToken(fcm);
    set({ token, fcmToken: fcm ?? get().fcmToken });
    await get().refreshUser();
  },

  logout: async () => {
    await storage.clearAuth();
    set({ token: null, fcmToken: null, user: null, isLoading: false });
  },

  setFcmToken: async t => {
    await storage.setFcmToken(t);
    set({ fcmToken: t });
  },

  refreshUser: async () => {
    set({ isLoading: true });
    try {
      const token = await storage.getToken();
      if (!token) return set({ user: null, isLoading: false });

      const user = await getUser();
      set({ user, isLoading: false });
      console.log('User refreshed →', user.name, user.email);
    } catch (e: any) {
      console.error('refreshUser error:', e);
      set({ user: null, isLoading: false });
      if (e.message?.includes('401')) get().logout();
    }
  },

  updateUserLocally: updates =>
    set(s => ({ user: s.user ? { ...s.user, ...updates } : null })),
}));

// -------------------------------------------------------------
// RE‑HYDRATE TOKEN & FCM on app start (runs once)
// -------------------------------------------------------------
(async () => {
  try {
    const [t, f] = await Promise.all([storage.getToken(), storage.getFcmToken()]);
    if (t) {
      useAuthStore.setState({ token: t, fcmToken: f ?? null });
      // Optionally refresh user here – but App.tsx does it safely
      // await useAuthStore.getState().refreshUser();
    }
  } catch (e) {
    console.error('Auth store rehydration error:', e);
  }
})();