import { axiosInstance } from "@/shared/api/axiosInstance";

export interface GetUserResponse {
  id: string;
  phoneNumber: string;
  name: string;
  email?: string | null;
  isVerified: boolean;
  isActive: boolean;
  role: string;
  profilePicture?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
  };
  token?: string | null;
  preferences?: Record<string, any>;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
  message?: string;
}

export const getUser = async (): Promise<GetUserResponse> => {
  try {
    const response = await axiosInstance.get<GetUserResponse>("/auth/getUser");
    return response.data;
  } catch (error: any) {
    console.error("Get User API Error:", error.response?.data || error.message);
    const message =
      error.response?.data?.message ||
      error.response?.data?.error?.message ||
      "Failed to fetch user profile";
    throw new Error(message);
  }
};
