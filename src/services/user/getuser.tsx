import { axiosInstance } from "@/shared/api/axiosInstance";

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
  const { data } = await axiosInstance.get('/auth/user');
  console.log('getUser raw →', data);

  // API shape: { success, message, data: { …user } }
  const user = data?.data;
  
  if (!user?.id) throw new Error('Invalid user payload');

  return user;
};