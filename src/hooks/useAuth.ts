import { useAuthStore } from "@/store/authStore";
import apiClient from "@/services/apiClient";
import { API_ENDPOINTS } from "@/constants/ApiConfig";
import { User, AuthTokens } from "@/types";
import { router } from "expo-router";
import { Alert } from "react-native";

export const useAuth = () => {
  const { login: storeLogin, logout: storeLogout, setLoading } = useAuthStore();

  const login = async (identifier: string, password: string) => {
    try {
      setLoading(true);
      console.log("🔐 Attempting login...");
      const response = await apiClient.post(API_ENDPOINTS.LOGIN, {
        identifier,
        password,
      });

      console.log("📦 FULL Response:", JSON.stringify(response.data, null, 2));

      const res = response.data;

      // Your Django response structure:
      // {
      //   "data": { "tokens": { "access": "...", "refresh": "..." } },
      //   "user": { ... }
      // }

      let user: User | null = null;
      let access: string | null = null;
      let refresh: string | null = null;

      // CORRECT: Tokens are inside res.data.tokens
      if (res.data && res.data.tokens) {
        user = res.user || res.data.user;
        access = res.data.tokens.access;
        refresh = res.data.tokens.refresh;
        console.log("✅ Found tokens in res.data.tokens");
      }
      // Fallback: Check other possible locations
      else if (res.tokens) {
        user = res.user;
        access = res.tokens.access;
        refresh = res.tokens.refresh;
        console.log("✅ Found tokens in res.tokens");
      }
      else if (res.access && res.refresh) {
        user = res.user;
        access = res.access;
        refresh = res.refresh;
        console.log("✅ Found tokens at root level");
      }

      console.log("👤 User email:", user?.email || "NULL");
      console.log("🔑 Access:", access ? access.substring(0, 40) + "..." : "NULL");
      console.log("🔑 Refresh:", refresh ? refresh.substring(0, 40) + "..." : "NULL");

      if (!access || !refresh) {
        console.error("❌ Response keys:", Object.keys(res));
        Alert.alert("Error", "Cannot find tokens. Check terminal.");
        return { success: false };
      }

      if (!user) {
        console.error("❌ User is null!");
        Alert.alert("Error", "User data missing from response.");
        return { success: false };
      }

      const tokens: AuthTokens = { access, refresh };

      storeLogin(user, tokens);

      // Verify
      const check = useAuthStore.getState();
      console.log("💾 Stored?", check.tokens ? "YES" : "NO");
      console.log("💾 Authenticated?", check.isAuthenticated);

      // Use type assertion for router navigation
      router.replace("/(app)" as any);
      return { success: true };
    } catch (error: any) {
      console.error("❌ Login error:", error.response?.data || error.message);
      const message = error.response?.data?.message || "Login failed.";
      Alert.alert("Login Error", message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const signup = async (formData: any) => {
    try {
      setLoading(true);
      const response = await apiClient.post(API_ENDPOINTS.SIGNUP, formData);
      return { success: true, data: response.data.data };
    } catch (error: any) {
      const message = error.response?.data?.message || "Signup failed.";
      Alert.alert("Signup Error", message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await apiClient.post(API_ENDPOINTS.LOGOUT);
    } catch (e) {
      // Ignore
    } finally {
      storeLogout();
      router.replace("/(auth)/login" as any);
    }
  };

  const googleLogin = async (token: string) => {
  try {
    setLoading(true);

    console.log("🔐 Attempting Google login...");

    const response = await apiClient.post(
      API_ENDPOINTS.GOOGLE_LOGIN,
      {
        token,
      }
    );

    console.log(
      "📦 Google Login Response:",
      JSON.stringify(response.data, null, 2)
    );

    const res = response.data;

    let user: User | null = null;
    let access: string | null = null;
    let refresh: string | null = null;


    // Same response structure as normal login
    if (res.data && res.data.tokens) {
      user = res.user || res.data.user;
      access = res.data.tokens.access;
      refresh = res.data.tokens.refresh;

      console.log("✅ Found Google tokens in res.data.tokens");
    }

    else if (res.tokens) {
      user = res.user;
      access = res.tokens.access;
      refresh = res.tokens.refresh;

      console.log("✅ Found Google tokens in res.tokens");
    }

    else if (res.access && res.refresh) {
      user = res.user;
      access = res.access;
      refresh = res.refresh;

      console.log("✅ Found Google tokens at root");
    }


    if (!access || !refresh) {
      console.error("❌ Google tokens missing");
      Alert.alert(
        "Google Login Error",
        "Authentication tokens not received"
      );

      return { success: false };
    }


    if (!user) {
      Alert.alert(
        "Google Login Error",
        "User data missing"
      );

      return { success: false };
    }


    const tokens: AuthTokens = {
      access,
      refresh,
    };


    storeLogin(user, tokens);


    console.log("💾 Google user stored successfully");


    router.replace("/(app)" as any);


    return {
      success: true,
    };


  } catch (error: any) {

    console.error(
      "❌ Google login error:",
      error.response?.data || error.message
    );


    const message =
      error.response?.data?.message ||
      "Google login failed.";


    Alert.alert(
      "Google Login Error",
      message
    );


    return {
      success: false,
      error: message,
    };


  } finally {
    setLoading(false);
  }
};
  

  return { login, signup, logout, googleLogin };
};
