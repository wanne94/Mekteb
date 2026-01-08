/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./lib/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Primary colors - Islamic blue theme
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6", // Main primary
          600: "#2563eb", // Primary hover
          700: "#1d4ed8", // Primary active
          800: "#1e40af",
          900: "#1e3a8a",
          950: "#172554",
        },
        // Accent colors - Teal/Cyan
        accent: {
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4", // Main accent (cyan)
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
        },
        // Semantic colors
        success: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e", // Main success
          600: "#16a34a",
          700: "#15803d",
        },
        warning: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b", // Main warning
          600: "#d97706",
          700: "#b45309",
        },
        error: {
          50: "#fef2f2",
          100: "#fee2e2",
          200: "#fecaca",
          300: "#fca5a5",
          400: "#f87171",
          500: "#ef4444", // Main error
          600: "#dc2626",
          700: "#b91c1c",
        },
        // Background colors
        background: {
          light: "#f8fafc", // slate-50
          DEFAULT: "#ffffff",
          dark: "#0f172a", // slate-900
        },
        // Surface colors (cards, modals)
        surface: {
          light: "#ffffff",
          DEFAULT: "#f1f5f9", // slate-100
          dark: "#1e293b", // slate-800
        },
        // Text colors
        text: {
          primary: "#0f172a", // slate-900
          secondary: "#475569", // slate-600
          muted: "#94a3b8", // slate-400
          inverse: "#ffffff",
        },
        // Border colors
        border: {
          light: "#e2e8f0", // slate-200
          DEFAULT: "#cbd5e1", // slate-300
          dark: "#334155", // slate-700
        },
      },
      fontFamily: {
        sans: ["System", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "24px",
      },
      spacing: {
        // Custom spacing for consistent padding/margins
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "48px",
      },
    },
  },
  plugins: [],
};
