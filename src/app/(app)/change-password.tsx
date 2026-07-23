import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, ScrollView } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import apiClient from "@/services/apiClient";
import { API_ENDPOINTS } from "@/constants/ApiConfig";
import { Lock, Eye, EyeOff, ArrowLeft, Shield } from "lucide-react-native";

export default function ChangePasswordScreen() {
  const [form, setForm] = useState({
    current_password: "",
    password: "",
    password2: "",
  });
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!form.password || !form.password2) {
      Alert.alert("Error", "Please fill all fields.");
      return;
    }
    if (form.password !== form.password2) {
      Alert.alert("Error", "New passwords do not match.");
      return;
    }
    if (form.password.length < 8) {
      Alert.alert("Error", "Password must be at least 8 characters.");
      return;
    }

    setIsLoading(true);
    try {
      await apiClient.post(API_ENDPOINTS.CHANGE_PASSWORD, {
        current_password: form.current_password,
        password: form.password,
        password2: form.password2,
      });

      Alert.alert("Success", "Password changed successfully!", [
        { text: "OK", onPress: () => router.back() }
      ]);
      setForm({ current_password: "", password: "", password2: "" });
    } catch (error: any) {
      const message = error.response?.data?.message || "Failed to change password.";
      Alert.alert("Error", message);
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
          <Text className="text-white text-3xl font-bold ml-3">Change Password</Text>
        </View>
        <Text className="text-white/80 mt-2">Update your password to keep your account secure.</Text>
      </View>

      <View className="p-6 space-y-4">
        <PasswordInput
          label="Current Password"
          value={form.current_password}
          onChangeText={(v: string) => handleChange("current_password", v)}
          visible={showCurrent}
          toggle={() => setShowCurrent(!showCurrent)}
          placeholder="Enter current password"
        />

        <PasswordInput
          label="New Password"
          value={form.password}
          onChangeText={(v: string) => handleChange("password", v)}
          visible={showNew}
          toggle={() => setShowNew(!showNew)}
          placeholder="Enter new password"
        />

        <PasswordInput
          label="Confirm New Password"
          value={form.password2}
          onChangeText={(v: string) => handleChange("password2", v)}
          visible={showConfirm}
          toggle={() => setShowConfirm(!showConfirm)}
          placeholder="Confirm new password"
        />

        <View className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl mt-2 border border-blue-100 dark:border-blue-800">
          <Text className="text-blue-800 dark:text-blue-300 font-semibold mb-2">Password Requirements:</Text>
          <Text className="text-blue-600 dark:text-blue-400 text-sm">• Minimum 8 characters</Text>
          <Text className="text-blue-600 dark:text-blue-400 text-sm">• One uppercase letter</Text>
          <Text className="text-blue-600 dark:text-blue-400 text-sm">• One lowercase letter</Text>
          <Text className="text-blue-600 dark:text-blue-400 text-sm">• One number</Text>
          <Text className="text-blue-600 dark:text-blue-400 text-sm">• One special character</Text>
        </View>

        <TouchableOpacity 
          className="bg-primary p-4 rounded-2xl items-center mt-6 shadow-lg" 
          onPress={handleSubmit}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-lg">Change Password</Text>
          )}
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
        <TextInput
          className="flex-1 ml-3 text-text"
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={!visible}
          value={value}
          onChangeText={onChangeText}
        />
        <TouchableOpacity onPress={toggle}>
          {visible ? <EyeOff size={20} color="#6B7280" /> : <Eye size={20} color="#6B7280" />}
        </TouchableOpacity>
      </View>
    </View>
  );
}