import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuthStore } from "@/store/authStore";
import { router } from "expo-router";
import { Settings, Pencil, Bell, Shield, LogOut, ChevronRight, Lock, Moon, Sun } from "lucide-react-native";
import { useAppColorScheme } from "@/hooks/useColorScheme";
import { useAuth } from "@/hooks/useAuth";
import { Alert } from "react-native";

export default function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const { isDark, toggleColorScheme } = useAppColorScheme();
  const { logout } = useAuth();

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: logout },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        
        {/* Header with Settings Icon */}
        <View className="flex-row justify-end px-6 pt-2">
          <TouchableOpacity 
            onPress={() => router.push("/(app)/settings")}
            className="p-2 rounded-full bg-surface border border-border"
          >
            <Settings size={22} color={isDark ? "#94A3B8" : "#6B7280"} />
          </TouchableOpacity>
        </View>

        {/* Profile Header: Image + Username + Edit */}
        <View className="items-center px-6 pb-6">
          <Image
            source={{ uri: user?.profile?.profile_picture_url || "https://via.placeholder.com/150" }}
            className={`w-28 h-28 rounded-full border-4 ${isDark ? "border-surface" : "border-white"}`}
          />
          
          <View className="flex-row items-center mt-4">
            <Text className="text-2xl font-bold text-text mr-2">
              {user?.first_name || user?.username}
            </Text>
            <TouchableOpacity 
              onPress={() => router.push("/(app)/edit-profile")}
              className="p-1.5 rounded-full bg-primary/10"
            >
              <Pencil size={16} color="#3DB00F" />
            </TouchableOpacity>
          </View>
          
          <Text className="text-textLight mt-1">{user?.email}</Text>
        </View>

        {/* Stats Cards */}
        <View className="flex-row gap-4 px-6 mb-6">
          <StatCard title="Weight" value={`${user?.profile?.weight_kg || "--"} kg`} isDark={isDark} color="blue" />
          <StatCard title="Height" value={`${user?.profile?.height_cm || "--"} cm`} isDark={isDark} color="green" />
        </View>

        {/* Personal Info Display (Read-only view) */}
        <View className="bg-surface rounded-3xl shadow-sm mx-6 mb-6 overflow-hidden">
          <Text className="text-textLight text-sm px-4 pt-4 pb-2 uppercase tracking-wider">Personal Info</Text>
          
          <InfoRow label="Full Name" value={`${user?.first_name || ""} ${user?.last_name || ""}`.trim() || "--"} />
          <InfoRow label="Phone" value={user?.phone_number || "--"} />
          <InfoRow label="Date of Birth" value={user?.profile?.date_of_birth || "--"} />
          <InfoRow label="Gender" value={user?.profile?.gender || "--"} />
          <InfoRow label="Blood Group" value={user?.profile?.blood_group || "--"} />
          <InfoRow label="Distance Unit" value={user?.profile?.distance_unit || "km"} isLast />
        </View>

        {/* Dark Mode Toggle (Quick Access) */}
        <View className="bg-surface rounded-3xl shadow-sm mx-6 mb-6 overflow-hidden">
          <View className="flex-row items-center p-4">
            <View className={`p-2 rounded-full ${isDark ? "bg-indigo-900" : "bg-yellow-100"}`}>
              {isDark ? <Moon size={22} color="#818CF8" /> : <Sun size={22} color="#F59E0B" />}
            </View>
            <View className="flex-1 ml-4">
              <Text className="text-text font-semibold text-lg">Dark Mode</Text>
              <Text className="text-textLight text-sm">{isDark ? "Enabled" : "Disabled"}</Text>
            </View>
            <TouchableOpacity
              onPress={toggleColorScheme}
              className={`w-12 h-7 rounded-full justify-center px-1 ${isDark ? "bg-primary" : "bg-gray-300"}`}
            >
              <View className={`w-5 h-5 rounded-full bg-white shadow-sm ${isDark ? "self-end" : "self-start"}`} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Danger Zone */}
        <View className="bg-surface rounded-3xl shadow-sm mx-6 mb-6 overflow-hidden">
          <Text className="text-textLight text-sm px-4 pt-4 pb-2 uppercase tracking-wider">Danger Zone</Text>
          <TouchableOpacity className="flex-row items-center p-4" onPress={handleLogout}>
            <View className={`p-2 rounded-full ${isDark ? "bg-red-900/20" : "bg-red-50"}`}>
              <LogOut size={22} color="#EF4444" />
            </View>
            <View className="flex-1 ml-4">
              <Text className="text-error font-semibold text-lg">Logout</Text>
              <Text className="text-textLight text-sm">Sign out of your account</Text>
            </View>
          </TouchableOpacity>
        </View>

        <Text className="text-center text-textLight mt-4 mb-8 text-sm">
          App Version 1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({ title, value, isDark, color }: { title: string; value: string; isDark: boolean; color: "blue" | "green" }) {
  const bgLight = color === "blue" ? "bg-blue-100" : "bg-green-100";
  const bgDark = color === "blue" ? "bg-blue-900/30" : "bg-green-900/30";
  const textLight = color === "blue" ? "text-blue-600" : "text-green-600";
  const textDark = color === "blue" ? "text-blue-400" : "text-green-400";

  return (
    <View className={`flex-1 p-4 rounded-2xl ${isDark ? bgDark : bgLight}`}>
      <Text className={`text-sm font-semibold mb-1 ${isDark ? textDark : textLight}`}>{title}</Text>
      <Text className="text-2xl font-bold text-text">{value}</Text>
    </View>
  );
}

function InfoRow({ label, value, isLast = false }: { label: string; value: string; isLast?: boolean }) {
  return (
    <View className={`flex-row justify-between p-4 ${!isLast ? "border-b border-border" : ""}`}>
      <Text className="text-textLight">{label}</Text>
      <Text className="text-text font-semibold">{value}</Text>
    </View>
  );
}