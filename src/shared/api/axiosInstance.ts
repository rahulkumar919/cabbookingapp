import axios from "axios";
import { getAccessToken } from "../utils/authHelper.utils";


// export const apiUrl = "http://192.168.29.28:3000/api"; // your LAN IP
export const apiUrl = "http://192.168.1.19:3000/api"; // your LAN IP

export const axiosInstance = axios.create({
  baseURL: apiUrl,
  headers: { "Content-Type": "application/json" },
});

// ✅ Attach token from AsyncStorage before each request
axiosInstance.interceptors.request.use(async (config) => {
  const token = await getAccessToken(); // <— check if this actually returns a valid JWT
  if (token) config.headers.Authorization = `Bearer ${token}`;
  else console.warn("⚠️ No token found before request:", config.url);
  return config;
});
