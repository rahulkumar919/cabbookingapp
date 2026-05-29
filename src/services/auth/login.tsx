import { axiosInstance } from "@/shared/api/axiosInstance";
import { handleApiError } from "@/shared/utils/errorHandler.utils";

export interface SendOtpRequest {
  phoneNumber: string;
  fcmToken?: string;
  deviceId?: string;
}

export interface SendOtpResponse {
  phoneNumber: string;
  message: string;
  expiresIn: string;
  otp?: string; // only for dev
}

export const sendOtp = async (data: SendOtpRequest): Promise<SendOtpResponse> => {
  try {
    const response = await axiosInstance.post<SendOtpResponse>("/auth/send-otp", data);

    // Display OTP in development mode
    if (response.data.otp) {
      console.log('🔐 YOUR OTP CODE:', response.data.otp);
      console.log('═══════════════════════════════');
      console.log(`   OTP: ${response.data.otp}`);
      console.log('═══════════════════════════════');
    }

    return response.data;
  } catch (error: any) {
    // This will show toast + re-throw a handled error
    throw handleApiError(error);
  }
};