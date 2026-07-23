import { Tabs } from "expo-router";
import { Home, User } from "lucide-react-native";
import { useAppColorScheme } from "@/hooks/useColorScheme";

export default function TabsLayout() {
  const { isDark } = useAppColorScheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { 
          backgroundColor: isDark ? "#1E293B" : "#FFFFFF", 
          borderTopColor: isDark ? "#334155" : "#E5E7EB",
          borderTopWidth: 1,
        },
        tabBarActiveTintColor: "#3DB00F",
        tabBarInactiveTintColor: isDark ? "#94A3B8" : "#9CA3AF",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}