import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

export const apiUrl = 'http://192.168.29.8:3000/api';

export const axiosInstance = axios.create({
  baseURL: apiUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach auth token from Zustand
axiosInstance.interceptors.request.use(
  async (config) => {
    const { token } = useAuthStore.getState(); // ✅ Get token directly from Zustand state
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
