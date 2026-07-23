import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, ScrollView } from "react-native";
import { useState } from "react";
import { useLocalSearchParams, router } from "expo-router";
import apiClient from "@/services/apiClient";
import { API_ENDPOINTS } from "@/constants/ApiConfig";
import { Lock, Eye, EyeOff, ArrowLeft, Shield } from "lucide-react-native";

export default function ResetPasswordScreen() {
  const { email, otp_code } = useLocalSearchParams<{ email: string; otp_code: string }>();
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!password || !password2) { Alert.alert("Error", "Please fill all fields."); return; }
    if (password !== password2) { Alert.alert("Error", "Passwords do not match."); return; }
    if (password.length < 8) { Alert.alert("Error", "Password must be at least 8 characters."); return; }

    setIsLoading(true);
    try {
      await apiClient.post(API_ENDPOINTS.PASSWORD_RESET_CONFIRM, {
        email: email.trim().toLowerCase(), otp_code, password, password2,
      });
      Alert.alert("Success", "Password reset successful! Please login.", [
        { text: "OK", onPress: () => router.replace("/(auth)/login") }
      ]);
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Failed to reset password.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="bg-primary p-6 pt-16">
        <TouchableOpacity onPress={() => router.back()} className="flex-row items-center mb-4">
          <ArrowLeft size={24} color="white" />
          <Text className="text-white text-lg ml-2">Back</Text>
        </TouchableOpacity>
        <View className="flex-row items-center">
          <Shield size={32} color="white" />
          <Text className="text-white text-3xl font-bold ml-3">New Password</Text>
        </View>
        <Text className="text-white/80 mt-2">Create a new password for {email}</Text>
      </View>

      <View className="p-6 space-y-4">
        <PasswordInput label="New Password" value={password} onChangeText={setPassword}
          visible={showPassword} toggle={() => setShowPassword(!showPassword)} placeholder="Enter new password" />
        <PasswordInput label="Confirm Password" value={password2} onChangeText={setPassword2}
          visible={showConfirm} toggle={() => setShowConfirm(!showConfirm)} placeholder="Confirm new password" />

        <TouchableOpacity className="bg-primary p-4 rounded-2xl items-center mt-6 shadow-lg" onPress={handleSubmit} disabled={isLoading}>
          {isLoading ? <ActivityIndicator color="white" /> : <Text className="text-white font-bold text-lg">Reset Password</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function PasswordInput({ label, value, onChangeText, visible, toggle, placeholder }: any) {
  return (
    <View>
      <Text className="text-textLight text-sm mb-1 ml-1">{label}</Text>
      <View className="bg-surface p-4 rounded-2xl flex-row items-center shadow-sm border border-border dark:border-border">
        <Lock size={20} color="#6B7280" />
        <TextInput className="flex-1 ml-3 text-text" placeholder={placeholder} placeholderTextColor="#9CA3AF"
          secureTextEntry={!visible} value={value} onChangeText={onChangeText} />
        <TouchableOpacity onPress={toggle}>
          {visible ? <EyeOff size={20} color="#6B7280" /> : <Eye size={20} color="#6B7280" />}
        </TouchableOpacity>
      </View>
    </View>
  );
}