// import { create } from "zustand";
// import { persist, createJSONStorage } from "zustand/middleware";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { lightTheme, darkTheme, Theme } from "@/constants/theme";

// interface ThemeState {
//   isDarkMode: boolean;
//   theme: Theme;
//   toggleTheme: () => void;
//   setDarkMode: (value: boolean) => void;
// }

// export const useThemeStore = create<ThemeState>()(
//   persist(
//     (set, get) => ({
//       isDarkMode: false,
//       theme: lightTheme,

//       toggleTheme: () => {
//         const newMode = !get().isDarkMode;
//         set({
//           isDarkMode: newMode,
//           theme: (newMode ? darkTheme : lightTheme) as Theme,
//         });
//       },

//       setDarkMode: (value: boolean) => {
//         set({
//           isDarkMode: value,
//           theme: (value ? darkTheme : lightTheme) as Theme,
//         });
//       },
//     }),
//     {
//       name: "theme-storage",
//       storage: createJSONStorage(() => AsyncStorage),
//     }
//   )
// );