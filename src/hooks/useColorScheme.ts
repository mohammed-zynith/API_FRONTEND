import { useEffect } from "react";
import { useColorScheme as useRNColorScheme } from "react-native";
import { colorScheme as nativewindColorScheme } from "nativewind";
import { useThemeStore } from "@/store/themeStore";

export function useAppColorScheme() {
  const system = useRNColorScheme();

  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  const systemTheme =
  system === "dark" ? "dark" : "light";

    const effective =
      theme === "system"
        ? systemTheme
        : theme;

  const isDark = effective === "dark";

  useEffect(() => {
    nativewindColorScheme.set(effective);
  }, [effective]);

  return {
    theme,
    colorScheme: effective,
    isDark,
    isSystem: theme === "system",

    toggleColorScheme: () =>
      setTheme(isDark ? "light" : "dark"),

    setThemeMode: setTheme,
  };
}