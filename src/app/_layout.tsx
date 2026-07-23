import { Stack } from "expo-router";
import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { StatusBar } from "expo-status-bar";
import { useAppColorScheme } from "@/hooks/useColorScheme";
import "../global.css";

export default function RootLayout() {
  const setLoading = useAuthStore((state) => state.setLoading);
  const { colorScheme } = useAppColorScheme();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(app)" />
      </Stack>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
    </>
  );
}