import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { API_BASE_URL } from "@/constants/ApiConfig";
import { useAuthStore } from "@/store/authStore";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

// Request Interceptor: Attach Access Token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Direct access to store state
    const state = useAuthStore.getState();
    const token = state.tokens?.access;

    console.log("═══════════════════════════════════════");
    console.log("🚀 API Request:", config.method?.toUpperCase(), config.url);
    console.log("🔑 Token from store:", token ? token.substring(0, 20) + "..." : "NULL");
    console.log("👤 Is authenticated:", state.isAuthenticated);

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("✅ Authorization header SET");
    } else {
      console.log("⚠️ NO TOKEN - Request will be unauthorized!");
    }
    console.log("═══════════════════════════════════════");

    return config;
  },
  (error) => {
    console.log("❌ Request Error:", error);
    return Promise.reject(error);
  }
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response) => {
    console.log("✅ Response:", response.status, response.config.url);
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    console.log("❌ Response Error:", error.response?.status, error.config?.url);
    console.log("❌ Error data:", JSON.stringify(error.response?.data, null, 2));
    console.log("❌ FULL ERROR:", error);
    console.log("❌ Error message:", error.message);
    console.log("❌ Error code:", error.code);
    console.log("❌ Error config:", error.config?.url);
    console.log("❌ Response status:", error.response?.status);
    console.log("❌ Response data:", error.response?.data);

    // Handle 401 - Try to refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = useAuthStore.getState().tokens?.refresh;

      if (refreshToken) {
        try {
          console.log("🔄 Attempting token refresh...");
          const response = await axios.post(`${API_BASE_URL}/auth/token/refresh/`, {
            refresh: refreshToken,
          });
          const { access } = response.data.data;

          useAuthStore.getState().setTokens({
            access,
            refresh: refreshToken,
          });

          console.log("✅ Token refreshed successfully");
          originalRequest.headers.Authorization = `Bearer ${access}`;
          return apiClient(originalRequest);
        } catch (refreshError) {
          console.log("❌ Token refresh failed, logging out...");
          useAuthStore.getState().logout();
          return Promise.reject(refreshError);
        }
      } else {
        console.log("❌ No refresh token available");
        useAuthStore.getState().logout();
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
