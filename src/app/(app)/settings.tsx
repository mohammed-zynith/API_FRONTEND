import { View, Text, TouchableOpacity, Alert, Switch, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "@/hooks/useAuth";
import { router } from "expo-router";
import { Bell, Shield, LogOut, ChevronRight, Lock, Moon, Sun, ArrowLeft } from "lucide-react-native";
import { useAppColorScheme } from "@/hooks/useColorScheme";

export default function SettingsScreen() {
  const { logout } = useAuth();
  const { isDark, toggleColorScheme } = useAppColorScheme();

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: logout },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header with Back */}
        <View className="flex-row items-center p-6">
          <TouchableOpacity onPress={() => router.back()} className="flex-row items-center mr-4">
            <ArrowLeft size={24} color={isDark ? "#F1F5F9" : "#1F2937"} />
          </TouchableOpacity>
          <Text className="text-3xl font-bold text-text">Settings</Text>
        </View>

        <View className="px-6 pb-8">
          {/* Appearance Section */}
          <View className="bg-surface rounded-3xl shadow-sm overflow-hidden mb-6">
            <Text className="text-textLight text-sm px-4 pt-4 pb-2 uppercase tracking-wider">Appearance</Text>
            
            <View className="flex-row items-center p-4 border-b border-border">
              <View className={`p-2 rounded-full ${isDark ? "bg-indigo-900" : "bg-yellow-100"}`}>
                {isDark ? <Moon size={22} color="#818CF8" /> : <Sun size={22} color="#F59E0B" />}
              </View>
              <View className="flex-1 ml-4">
                <Text className="text-text font-semibold text-lg">Dark Mode</Text>
                <Text className="text-textLight text-sm">{isDark ? "Enabled" : "Disabled"}</Text>
              </View>
              <Switch
                value={isDark}
                onValueChange={toggleColorScheme}
                trackColor={{ false: "#D1D5DB", true: "#3DB00F" }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#D1D5DB"
              />
            </View>
          </View>

          {/* Account Section */}
          <View className="bg-surface rounded-3xl shadow-sm overflow-hidden mb-6">
            <Text className="text-textLight text-sm px-4 pt-4 pb-2 uppercase tracking-wider">Account</Text>

            <TouchableOpacity 
              className="flex-row items-center p-4 border-b border-border"
              onPress={() => router.push("/(app)/change-password")}
            >
              <View className={`p-2 rounded-full ${isDark ? "bg-orange-900/20" : "bg-orange-50"}`}>
                <Lock size={22} color="#F97316" />
              </View>
              <View className="flex-1 ml-4">
                <Text className="text-text font-semibold text-lg">Change Password</Text>
                <Text className="text-textLight text-sm">Update your account password</Text>
              </View>
              <ChevronRight size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center p-4 border-b border-border">
              <View className={`p-2 rounded-full ${isDark ? "bg-blue-900/20" : "bg-blue-50"}`}>
                <Bell size={22} color="#4F46E5" />
              </View>
              <View className="flex-1 ml-4">
                <Text className="text-text font-semibold text-lg">Notifications</Text>
                <Text className="text-textLight text-sm">Manage your alerts</Text>
              </View>
              <ChevronRight size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center p-4">
              <View className={`p-2 rounded-full ${isDark ? "bg-purple-900/20" : "bg-purple-50"}`}>
                <Shield size={22} color="#8B5CF6" />
              </View>
              <View className="flex-1 ml-4">
                <Text className="text-text font-semibold text-lg">Privacy</Text>
                <Text className="text-textLight text-sm">Security settings</Text>
              </View>
              <ChevronRight size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Danger Zone */}
          <View className="bg-surface rounded-3xl shadow-sm overflow-hidden">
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

          <Text className="text-center text-textLight mt-8 text-sm">
            App Version 1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}