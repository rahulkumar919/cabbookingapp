

/* -------------------------------------------------------------------------- */
/*                               Request / Response                           */

import { axiosInstance } from "@/shared/api/axiosInstance";
import { useAuthStore } from "@/shared/store/useAuthStore";

/* -------------------------------------------------------------------------- */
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

/* -------------------------------------------------------------------------- */
/*                               Service Function                              */
/* -------------------------------------------------------------------------- */
/**
 * 1. Sends the PUT request
 * 2. **Instantly** patches the Zustand store → UI updates immediately
 * 3. Returns the fresh user payload
 *
 * No circular import – `axiosInstance` only reads the token from `storage`
 * (see axiosInstance.ts – it must import `storage`, **not** `useAuthStore`).
 */
export const updateProfile = async (
  data: UpdateProfileRequest
): Promise<UpdateProfileResponse> => {
  try {
    // --------------------------------------------------------------------
    // 1. API call
    // --------------------------------------------------------------------
    const response = await axiosInstance.put<{ data: UpdateProfileResponse }>(
      '/auth/updateProfile',
      data
    );

    const updatedUser = response.data.data;

    // --------------------------------------------------------------------
    // 2. Optimistic local update (instant UI)
    // --------------------------------------------------------------------
    useAuthStore.getState().updateUserLocally(updatedUser);

    // --------------------------------------------------------------------
    // 3. (Optional) Pull latest fields from server (token, lastLogin, …)
    // --------------------------------------------------------------------
    // await useAuthStore.getState().refreshUser();

    return updatedUser;
  } catch (error: any) {
    // --------------------------------------------------------------------
    // 4. Friendly error handling
    // --------------------------------------------------------------------
    console.error('Update Profile API Error:', error.response?.data || error.message);

    const msg =
      error.response?.data?.message ||
      error.response?.data?.error?.message ||
      'Failed to update profile';

    throw new Error(msg);
  }
};