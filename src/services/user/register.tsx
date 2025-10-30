// /services/user/register.ts
import { axiosInstance } from "@/shared/api/axiosInstance";

export interface RegisterRequest {
  name: string;
  phoneNumber: string;
  email?: string;
  address?: Record<string, any>;
  preferences?: Record<string, any>;
}

export interface RegisterResponse {
  token: string;
  newUser: boolean;
  expiresIn?: string;
  user: {
    id: string;
    name: string;
    email?: string | null;
    phoneNumber: string;
    isVerified: boolean;
    role: string;
    profilePicture?: string | null;
    address?: Record<string, any>;
    preferences?: Record<string, any>;
  };
}

export const register = async (data: RegisterRequest): Promise<RegisterResponse> => {
  try {
    const response = await axiosInstance.post<RegisterResponse>("/auth/register", data);
    return response.data;
  } catch (error: any) {
    console.error("Register API Error:", error.response?.data || error.message);
    const message =
      error.response?.data?.message ||
      error.response?.data?.error?.message ||
      "Failed to register user";
    throw new Error(message);
  }
};
