import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import apiClient from "@/services/apiClient";
import { API_ENDPOINTS } from "@/constants/ApiConfig";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email) return;
    setIsLoading(true);
    try {
      await apiClient.post(API_ENDPOINTS.PASSWORD_RESET, { email: email.trim().toLowerCase() });
      Alert.alert("Success", "OTP sent to your email.");
      router.push({ pathname: "/(auth)/verify-otp", params: { email: email.trim().toLowerCase(), mode: "reset" } });
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Failed to send request.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-background justify-center px-6">
      <Text className="text-3xl font-bold text-text mb-2">Reset Password</Text>
      <Text className="text-textLight mb-8">Enter your email to receive a reset code.</Text>

      <TextInput
        className="bg-surface p-4 rounded-2xl text-text shadow-sm border border-border dark:border-border mb-6"
        placeholder="Email Address"
        placeholderTextColor="#9CA3AF"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity className="bg-primary p-4 rounded-2xl items-center shadow-lg" onPress={handleSubmit} disabled={isLoading}>
        {isLoading ? <ActivityIndicator color="white" /> : <Text className="text-white font-bold text-lg">Send Code</Text>}
      </TouchableOpacity>
    </View>
  );
}