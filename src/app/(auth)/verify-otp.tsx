import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import { useState, useEffect, useRef } from "react";
import { useLocalSearchParams, router } from "expo-router";
import apiClient from "@/services/apiClient";
import { API_ENDPOINTS } from "@/constants/ApiConfig";
import { useAuthStore } from "@/store/authStore";

export default function VerifyOTPScreen() {
  const { email, mode } = useLocalSearchParams<{ email: string; mode?: string }>();
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [expireCountDown, setExpireCountDown] = useState(300);
  const [canResend, setCanResend] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const expireTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const login = useAuthStore((state) => state.login);
  const purpose = mode === "reset" ? "password_reset" : "register";
  const isPasswordReset = mode === "reset";

  useEffect(() => {
    setCanResend(false);
    setCountdown(60);
    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) { setCanResend(true); if (timerRef.current) clearInterval(timerRef.current); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  useEffect(() => {
    setExpireCountDown(300);
    expireTimerRef.current = setInterval(() => {
      setExpireCountDown((prev) => {
        if (prev <= 1) {
          if (expireTimerRef.current) clearInterval(expireTimerRef.current);
          Alert.alert("OTP Expired", "Your OTP has expired. Please request a new one.");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => { if (expireTimerRef.current) clearInterval(expireTimerRef.current); };
  }, []);

  const handleVerify = async () => {
    if (!otp || otp.length !== 6) { Alert.alert("Error", "Please enter a valid 6-digit OTP."); return; }
    if (!email) { Alert.alert("Error", "Email not found."); return; }

    setIsLoading(true);
    try {
      const requestData = { email: email.trim().toLowerCase(), otp_code: otp.trim() };
      let response;

      if (isPasswordReset) {
        response = await apiClient.post(API_ENDPOINTS.PASSWORD_RESET_VERIFY, requestData);
        Alert.alert("Success", "OTP verified! Now you can reset your password.", [
          { text: "OK", onPress: () => router.push({ pathname: "/(auth)/reset-password", params: { email, otp_code: otp.trim() } }) }
        ]);
      } else {
        response = await apiClient.post(API_ENDPOINTS.VERIFY_OTP, requestData);
        const res = response.data;
        let user = null, access = null, refresh = null;
        if (res.data?.tokens) { user = res.data.user; access = res.data.tokens.access; refresh = res.data.tokens.refresh; }
        else if (res.tokens) { user = res.user; access = res.tokens.access; refresh = res.tokens.refresh; }

        if (access && refresh && user) {
          login(user, { access, refresh });
          Alert.alert("Success", "Registration complete!");
          router.replace("/(app)" as any);
        } else {
          Alert.alert("Success", "OTP verified! Please login.");
          router.replace("/(auth)/login" as any);
        }
      }
    } catch (error: any) {
      Alert.alert("Verification Failed", error.response?.data?.message || "Invalid OTP.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;
    if (!email) { Alert.alert("Error", "Email not found."); return; }
    try {
      await apiClient.post(API_ENDPOINTS.RESEND_OTP, { email: email.trim().toLowerCase(), purpose });
      setCanResend(false);
      setCountdown(60);
      setExpireCountDown(300);
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setCountdown((prev) => { if (prev <= 1) { setCanResend(true); if (timerRef.current) clearInterval(timerRef.current); return 0; } return prev - 1; });
      }, 1000);
      if (expireTimerRef.current) clearInterval(expireTimerRef.current);
      expireTimerRef.current = setInterval(() => {
        setExpireCountDown((prev) => { if (prev <= 1) { if (expireTimerRef.current) clearInterval(expireTimerRef.current); Alert.alert("OTP Expired", "Your OTP has expired."); return 0; } return prev - 1; });
      }, 1000);
      Alert.alert("Success", "OTP resent successfully!");
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Failed to resend OTP.");
    }
  };

  const minutes = Math.floor(expireCountDown / 60);
  const seconds = expireCountDown % 60;
  const formattedExpireTime = `${minutes}:${seconds.toString().padStart(2, "0")}`;

  return (
    <View className="flex-1 bg-background justify-center px-6">
      <Text className="text-3xl font-bold text-text mb-2 text-center">
        {isPasswordReset ? "Reset Password" : "Verify Email"}
      </Text>
      <Text className="text-textLight text-center mb-2">
        {isPasswordReset ? "Enter the 6-digit code to reset your password" : "Enter the 6-digit code to complete registration"}
      </Text>
      <Text className="text-primary text-center mb-8 font-semibold">{email}</Text>

      <TextInput
        className="bg-surface p-4 rounded-2xl text-center text-2xl tracking-[10px] text-text shadow-sm border border-border dark:border-border mb-6"
        placeholder="------"
        placeholderTextColor="#9CA3AF"
        keyboardType="number-pad"
        maxLength={6}
        value={otp}
        onChangeText={setOtp}
      />

      <View className="bg-red-50 dark:bg-red-900/20 p-3 rounded-xl mb-6 border border-red-100 dark:border-red-800">
        <Text className="text-red-700 dark:text-red-400 text-center font-semibold">
          {expireCountDown > 0 ? `OTP expires in ${formattedExpireTime}` : "OTP has expired. Please resend a new OTP."}
        </Text>
      </View>

      <TouchableOpacity className="bg-primary p-4 rounded-2xl items-center shadow-lg mb-4" onPress={handleVerify} disabled={isLoading}>
        {isLoading ? <ActivityIndicator color="white" /> : <Text className="text-white font-bold text-lg">Verify</Text>}
      </TouchableOpacity>

      <TouchableOpacity className="items-center" onPress={handleResend} disabled={!canResend}>
        <Text className={`font-semibold ${canResend ? "text-primary" : "text-textLight"}`}>
          {canResend ? "Resend Code" : `Wait ${countdown}s to resend`}
        </Text>
      </TouchableOpacity>
    </View>
  );
}