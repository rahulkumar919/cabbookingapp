import { axiosInstance } from "@/shared/api/axiosInstance";
import { useAuthStore } from "@/shared/store/useAuthStore";

export const logout = async (): Promise<void> => {
  try {
    const token = useAuthStore.getState().token;

    if (!token) {
      console.warn("⚠️ No auth token found — skipping API logout call");
      await useAuthStore.getState().clearAuth();
      return;
    }

    // ✅ Call backend logout endpoint
    await axiosInstance.post(
      "/auth/logout",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // ✅ Clear token, user & fcmToken from Zustand + AsyncStorage
    await useAuthStore.getState().clearAuth();

    console.log("✅ User logged out successfully");
  } catch (error: any) {
    console.error("❌ Logout API Error:", error.response?.data || error.message);
    throw new Error(error.response?.data?.message || "Logout failed");
  }
};
