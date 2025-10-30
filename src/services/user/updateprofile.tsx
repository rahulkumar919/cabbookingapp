// shared/services/user/updateProfile.ts
import { axiosInstance } from '@/shared/api/axiosInstance';
import { useAuthStore } from '@/shared/store/useAuthStore';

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

/**
 * Sends update request + **instantly updates Zustand**
 * so DrawerMenu, FormSection, etc. reflect changes immediately.
 */
export const updateProfile = async (
  data: UpdateProfileRequest
): Promise<UpdateProfileResponse> => {
  try {
    const response = await axiosInstance.put<{ data: UpdateProfileResponse }>(
      '/auth/updateProfile',
      data
    );

    const updatedUser = response.data.data;

    // ---- Optimistic local update (instant UI) ----
    useAuthStore.getState().updateUserLocally(updatedUser);

    // Optional: re-fetch full user if you want to sync token, lastLogin, etc.
    // await useAuthStore.getState().refreshUser();

    return updatedUser;
  } catch (error: any) {
    console.error('Update Profile API Error:', error.response?.data || error.message);
    const msg =
      error.response?.data?.message ||
      error.response?.data?.error?.message ||
      'Failed to update profile';
    throw new Error(msg);
  }
};