import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuthStore } from "@/store/authStore";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Camera } from "lucide-react-native";
import { useAppColorScheme } from "@/hooks/useColorScheme";

export default function HomeScreen() {
  const user = useAuthStore((state) => state.user);
  const [image, setImage] = useState<string | null>(null);
  const { isDark } = useAppColorScheme();

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="bg-primary p-8 pt-4 rounded-b-[40px] shadow-lg">
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-white/80 text-lg">Welcome back,</Text>
              <Text className="text-white text-3xl font-bold">
                {user?.first_name || user?.username}!
              </Text>
            </View>
            <TouchableOpacity onPress={pickImage} className="relative">
              <Image
                source={{ uri: image || user?.profile?.profile_picture_url || "https://via.placeholder.com/150" }}
                className="w-16 h-16 rounded-full border-2 border-white"
              />
              <View className={`absolute bottom-0 right-0 p-1.5 rounded-full shadow-md ${isDark ? "bg-surface" : "bg-white"}`}>
                <Camera size={14} color="#3DB00F" />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View className="p-6">
          <Text className="text-xl font-bold text-text mb-4">Dashboard</Text>

          <View className="flex-row gap-4 mb-4">
            <StatCard 
              title="Weight" 
              value={`${user?.profile?.weight_kg || "--"} kg`} 
              isDark={isDark}
              lightBg="bg-blue-100"
              lightText="text-blue-600"
              darkBg="bg-blue-900/30"
              darkText="text-blue-400"
            />
            <StatCard 
              title="Height" 
              value={`${user?.profile?.height_cm || "--"} cm`} 
              isDark={isDark}
              lightBg="bg-green-100"
              lightText="text-green-600"
              darkBg="bg-green-900/30"
              darkText="text-green-400"
            />
          </View>

          <View className={`bg-surface p-6 rounded-3xl shadow-sm border ${isDark ? "border-border" : "border-border"}`}>
            <Text className="text-lg font-bold text-text mb-2">Daily Motivation</Text>
            <Text className="text-textLight italic">
              "The only bad workout is the one that didn't happen."
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({ 
  title, 
  value, 
  isDark,
  lightBg,
  lightText,
  darkBg,
  darkText
}: { 
  title: string; 
  value: string; 
  isDark: boolean;
  lightBg: string;
  lightText: string;
  darkBg: string;
  darkText: string;
}) {
  return (
    <View className={`flex-1 p-4 rounded-2xl ${isDark ? darkBg : lightBg}`}>
      <Text className={`text-sm font-semibold mb-1 ${isDark ? darkText : lightText}`}>{title}</Text>
      <Text className="text-2xl font-bold text-text">{value}</Text>
    </View>
  );
}