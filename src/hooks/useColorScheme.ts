import { useState, useEffect, useCallback } from "react";
import { colorScheme as nativewindColorScheme } from "nativewind";
import { useColorScheme as useRNColorScheme } from "react-native";

// In-memory theme state (no AsyncStorage needed for now)
let currentTheme: "light" | "dark" | "system" = "system";

export function useAppColorScheme() {
  const systemColorScheme = useRNColorScheme(); // "light" | "dark" | null
  const [theme, setTheme] = useState<"light" | "dark" | "system">(currentTheme);

  // Compute effective color scheme
  const effectiveColorScheme =
    theme === "system" ? (systemColorScheme ?? "light") : theme;

  const isDark = effectiveColorScheme === "dark";

  // Apply theme to NativeWind
  useEffect(() => {
    nativewindColorScheme.set(effectiveColorScheme as "light" | "dark");
  }, [effectiveColorScheme]);

  const toggleColorScheme = useCallback(() => {
    const newTheme = isDark ? "light" : "dark";
    currentTheme = newTheme;
    setTheme(newTheme);
    nativewindColorScheme.set(newTheme);
  }, [isDark]);

  const setThemeMode = useCallback((mode: "light" | "dark" | "system") => {
    currentTheme = mode;
    setTheme(mode);
    const effective = mode === "system" ? (systemColorScheme ?? "light") : mode;
    nativewindColorScheme.set(effective as "light" | "dark");
  }, [systemColorScheme]);

  return {
    colorScheme: effectiveColorScheme,
    theme, // "light" | "dark" | "system"
    isDark,
    isSystem: theme === "system",
    toggleColorScheme,
    setThemeMode,
  };
}