import { axiosInstance } from "@/shared/api/axiosInstance";
import { handleApiError } from "@/shared/utils/errorHandler.utils";

export interface VerifyOtpRequest {
  phoneNumber: string;
  otp: string;
}

export interface VerifyOtpResponse {
  token: string;
  user: {
    id: string;
    phoneNumber: string;
    name?: string;
    email?: string | null;
    isVerified: boolean;
    role?: string;
    profilePicture?: string;
    needsRegistration: boolean;
    createdAt: string;
  };
  newUser: boolean;
  expiresIn: string;
  message: string;
}

export const verifyOtp = async (data: VerifyOtpRequest): Promise<VerifyOtpResponse> => {
  try {
    const response = await axiosInstance.post<VerifyOtpResponse>("/auth/verify_otp", data);
    return response.data;
  }   catch (error: any) {
      // This will show toast + re-throw a handled error
      throw handleApiError(error);
    }
  
};
