// export const colors = {
//   primary: "#3DB00F",
// };

// export const components = {
//   tabBar: {
//     height: 70,
//     radius: 35,
//     horizontalInset: 16,
//     iconFrame: 56,
//   },
// };
// theme.ts
export const colors = {
  primary: "#3DB00F",
  primaryDark: "#2D8A0B",
};

export const lightTheme = {
  background: "#F3F4F6",
  surface: "#FFFFFF",
  text: "#1F2937",
  textLight: "#6B7280",
  textMuted: "#9CA3AF",
  border: "#E5E7EB",
  error: "#EF4444",
  success: "#10B981",
  warning: "#F59E0B",
  info: "#3B82F6",
  card: "#FFFFFF",
  input: "#FFFFFF",
  overlay: "rgba(0,0,0,0.5)",
  shadow: "rgba(0,0,0,0.1)",
  primary: "#3DB00F",
  primaryDark: "#2D8A0B",
} as const;

export const darkTheme = {
  background: "#0F0F0F",
  surface: "#1C1C1E",
  text: "#F9FAFB",
  textLight: "#A1A1AA",
  textMuted: "#71717A",
  border: "#27272A",
  error: "#F87171",
  success: "#34D399",
  warning: "#FBBF24",
  info: "#60A5FA",
  card: "#1C1C1E",
  input: "#27272A",
  overlay: "rgba(0,0,0,0.7)",
  shadow: "rgba(0,0,0,0.3)",
  primary: "#4ADE2F",      // Slightly brighter green for dark mode
  primaryDark: "#3DB00F",
} as const;

export type Theme = typeof lightTheme;

export const components = {
  tabBar: {
    height: 70,
    radius: 35,
    horizontalInset: 16,
    iconFrame: 56,
  },
};