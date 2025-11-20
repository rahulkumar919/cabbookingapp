// shared/api/axiosInstance.ts
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { storage } from "../utils/storage.utits";

// Base URL for all API requests
// export const apiUrl = "http://192.168.1.16:3000/api";////////////homer
// export const apiUrl = "http://192.168.29.207:3000/api";
 export const apiUrl = "https://cabbazar-backend-production.up.railway.app/api"

export const axiosInstance = axios.create({
  baseURL: apiUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

// Keep a logout callback (optional, set later)
let logoutHandler: (() => void) | null = null;

export const registerLogoutHandler = (handler: () => void) => {
  logoutHandler = handler;
};

// Request interceptor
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

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status;

    if (status === 401) {
      console.warn("🔒 401 Unauthorized → triggering logout handler");
      if (logoutHandler) logoutHandler();
    } else {
      console.error("❌ API Error:", error.message);
    }

    return Promise.reject(error);
  }
);
