import { axiosInstance } from "@/shared/api/axiosInstance";
import { handleApiError } from "@/shared/utils/errorHandler.utils";

export interface UserProfile {
  id: string;
  phoneNumber: string;
  name?: string | null;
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
  token?: string;
}

export const getUser = async (): Promise<UserProfile> => {
  try{
  const { data } = await axiosInstance.get('/auth/user');
  console.log('getUser raw →', data);

  // API shape: { success, message, data: { …user } }
  const user = data?.data;
  
  if (!user?.id) throw new Error('Invalid user payload');

  return user;}
 catch (error: any) {
    // This will show toast + re-throw a handled error
    throw handleApiError(error);
  }
};