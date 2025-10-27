import { axiosInstance } from "@/shared/api/axiosInstance";
import { useAuthStore } from "@/shared/store/useAuthStore";

export interface UpdateProfileRequest {
  name?: string;
  email?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
  };
  preferences?: {
    language?: string;
    notifications?: boolean;
  };
}

export interface UpdateProfileResponse {
  id: string;
  phoneNumber: string;
  name: string;
  email: string | null;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
  };
  preferences?: {
    language?: string;
    notifications?: boolean;
  };
  updatedAt: string;
  message: string;
}

export const updateProfile = async (
  data: UpdateProfileRequest
): Promise<UpdateProfileResponse> => {
  try {
    const response = await axiosInstance.put<UpdateProfileResponse>(
      "/auth/updateProfile",
      data
    );

    // ✅ Auto-refresh Zustand user after successful update
    const { refreshUser } = useAuthStore.getState();
    await refreshUser();

    return response.data;
  } catch (error: any) {
    console.error("Update Profile API Error:", error.response?.data || error.message);
    const message =
      error.response?.data?.message ||
      error.response?.data?.error?.message ||
      "Failed to update profile";
    throw new Error(message);
  }
};
