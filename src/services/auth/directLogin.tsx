import { axiosInstance } from "@/shared/api/axiosInstance";
import { handleApiError } from "@/shared/utils/errorHandler.utils";

export interface DirectLoginRequest {
    phoneNumber: string;
    fcmToken?: string;
}

export interface DirectLoginResponse {
    token: string;
    user: {
        id: string;
        phoneNumber: string;
        name?: string;
        email?: string | null;
        isVerified: boolean;
        role?: string;
        profilePicture?: string;
        address?: any;
        preferences?: any;
    };
    newUser: boolean;
    expiresIn: string;
    message: string;
}

export const directLogin = async (data: DirectLoginRequest): Promise<DirectLoginResponse> => {
    try {
        const response = await axiosInstance.post("/auth/direct-login", data);

        console.log('🔐 Direct Login Response:', response.data);

        // Handle both response formats: {data: {token, user}} and {token, user}
        const responseData = response.data.data || response.data;

        return responseData;
    } catch (error: any) {
        console.error('❌ Direct Login Error:', error);
        throw handleApiError(error);
    }
};
