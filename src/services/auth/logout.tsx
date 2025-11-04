// shared/services/auth/logout.ts
import { axiosInstance } from "@/shared/api/axiosInstance";
import { useAuthStore } from "@/shared/store/useAuthStore";
import { handleApiError } from "@/shared/utils/errorHandler.utils";

export const logout = async (): Promise<void> => {
  try {
    const token = useAuthStore.getState().token;

    if (!token) {
      console.warn("No auth token found — skipping API logout call");
      await useAuthStore.getState().logout(); // ← Use .logout()
      return;
    }

    // Call backend logout endpoint
    await axiosInstance.post("/auth/logout", {}, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    // Clear everything via store's logout
    await useAuthStore.getState().logout();

    console.log("User logged out successfully");
 } catch (error: any) {
    // This will show toast + re-throw a handled error
    throw handleApiError(error);
  }
};