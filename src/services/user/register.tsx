import { axiosInstance } from "@/shared/api/axiosInstance";
import { handleApiError } from "@/shared/utils/errorHandler.utils";

export interface RegisterRequest {
  name: string;
  phoneNumber: string;
  email?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
  };
  preferences?: Record<string, any>;
    deviceId?: string;
}

export interface RegisterResponse {
  id: string;
  phoneNumber: string;
  name: string;
  email?: string | null;
  isVerified: boolean;
  isActive: boolean;
  role: string;
  token?: string | null;
  profilePicture?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
  };
  preferences?: Record<string, any>;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
  message: string;
}

export const register = async (data: RegisterRequest): Promise<RegisterResponse> => {
  try {
    const response = await axiosInstance.post<RegisterResponse>("/auth/register", data);
    return response.data;}
  catch (error: any) {
     // This will show toast + re-throw a handled error
     throw handleApiError(error);
   }
};
