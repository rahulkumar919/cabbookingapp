import { axiosInstance } from "@/shared/api/axiosInstance";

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
  } catch (error: any) {
    console.error("Verify OTP API Error:", error.response?.data || error.message);
    const message =
      error.response?.data?.message ||
      error.response?.data?.error?.message ||
      "Failed to verify OTP";
    throw new Error(message);
  }
};
