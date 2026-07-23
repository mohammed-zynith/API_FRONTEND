// // components/ThemeProvider.tsx
// import { useEffect } from "react";
// import { View } from "react-native";
// import { useThemeStore } from "@/store/themeStore";

// export function ThemeProvider({ children }: { children: React.ReactNode }) {
//   const { isDarkMode } = useThemeStore();

//   return (
//     <View 
//       className={`flex-1 ${isDarkMode ? "dark" : ""}`}
//       style={{ backgroundColor: isDarkMode ? "#0F0F0F" : "#F3F4F6" }}
//     >
//       {children}
//     </View>
//   );
// }