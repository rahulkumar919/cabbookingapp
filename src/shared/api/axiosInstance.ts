// shared/api/axiosInstance.ts
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { storage } from "../utils/storage.utits";

// Base URL for all API requests
// For production, use Render deployment URL
export const apiUrl = "https://joincabbackend.onrender.com/api"; // Production
// export const apiUrl = "http://192.168.29.219:3000/api"; // Local development (uncomment for local testing)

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
