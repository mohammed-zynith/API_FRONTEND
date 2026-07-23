import { View, Text, ActivityIndicator } from "react-native";
import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { router } from "expo-router";

export default function SplashScreen() {
  const { isAuthenticated, isLoading } = useAuthStore();

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated) {
        router.replace("/(app)" as any);
      } else {
        router.replace("/(auth)/login");
      }
    }
  }, [isLoading, isAuthenticated]);

  return (
    <View className="flex-1 items-center justify-center bg-primary">
      <Text className="text-4xl font-bold text-white mb-4">FitnessApp</Text>
      <ActivityIndicator size="large" color="white" />
    </View>
  );
}