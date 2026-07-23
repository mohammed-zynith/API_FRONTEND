/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  // REMOVE: darkMode: "class"  ← NOT NEEDED for NativeWind v4
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        surface: "var(--color-surface)",
        text: "var(--color-text)",
        textLight: "var(--color-text-light)",
        primary: "var(--color-primary)",
        error: "var(--color-error)",
        border: "var(--color-border)",
      },
    },
  },
  plugins: [],
};