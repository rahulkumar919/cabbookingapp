// shared/api/axiosInstance.ts
import axios from 'axios';

import { useAuthStore } from '../store/useAuthStore';
import { storage } from '../utils/storage.utits';


export const apiUrl = "http://192.168.1.19:3000/api";

export const axiosInstance = axios.create({
  baseURL: apiUrl,
  headers: { "Content-Type": "application/json" },
});

// ---- Request interceptor: attach token ----
axiosInstance.interceptors.request.use(async (config) => {
  const token = await storage.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ---- Response interceptor: 401 → logout ----
axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      console.warn('401 → auto logout');
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);