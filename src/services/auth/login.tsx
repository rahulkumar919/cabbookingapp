import { axiosInstance } from "@/shared/api/axiosInstance";

export interface SendOtpRequest {
  phoneNumber: string;
  fcmToken?: string;
}

export interface SendOtpResponse {
  phoneNumber: string;
  message: string;
  expiresIn: string;
  otp?: string; // only for dev
}

export const sendOtp = async (data: SendOtpRequest): Promise<SendOtpResponse> => {
  try {
    const response = await axiosInstance.post<SendOtpResponse>("/auth/send_otp", data);
    return response.data;
  } catch (error: any) {
    console.error("Send OTP API Error:", error.response?.data || error.message);

    const message =
      error.response?.data?.message ||
      error.response?.data?.error?.message ||
      "Failed to send OTP";

    throw new Error(message);
  }
};