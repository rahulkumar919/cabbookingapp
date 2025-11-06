// shared/api/axiosInstance.ts
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { storage } from "../utils/storage.utits";
import { useAuthStore } from "../store/useAuthStore";

// Base URL for all API requests
export const apiUrl = "http://192.168.29.28:3000/api";////////////home
// export const apiUrl = "http://192.168.1.19:3000/api";///////////////////office
//  export const apiUrl = "https://cabbazar-backend-production.up.railway.app/api"

// Create a reusable axios instance
export const axiosInstance = axios.create({
  baseURL: apiUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

// ---- 🧩 Request Interceptor ----
axiosInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      const token = await storage.getToken();

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    } catch (err) {
      console.error("❌ Error attaching token:", err);
      return config;
    }
  },
  (error) => {
    console.error("❌ Request error:", error);
    return Promise.reject(error);
  }
);

// ---- 🚨 Response Interceptor ----
axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status;

    if (status === 401) {
      console.warn("🔒 401 Unauthorized → logging out");
      useAuthStore.getState().logout();
    } else {
      console.error("❌ API Error:", error.message);
    }

    return Promise.reject(error);
  }
);
