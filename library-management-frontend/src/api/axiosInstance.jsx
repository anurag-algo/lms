// client/src/api/axiosInstance.js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_GATEWAY,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    // This matches the "Bearer " check in your authMiddleware.js
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
