// api/getUser.ts
import { axiosInstance } from "@/shared/api/axiosInstance";
import { useAuthStore } from "@/shared/store/useAuthStore";
// adjust path as needed

export interface GetUserResponse {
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

export const getUser = async (): Promise<GetUserResponse> => {
  try {
    const token = useAuthStore.getState().token; // ✅ get token from store
    if (!token) throw new Error("No auth token found");

    const response = await axiosInstance.get("/auth/user", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data.data; // ✅ Assuming your API response has { data: {...user} }
  } catch (error: any) {
    console.error("Get User API Error:", error.response?.data || error.message);
    throw new Error(
      error.response?.data?.message ||
        "Failed to fetch user profile"
    );
  }
};
