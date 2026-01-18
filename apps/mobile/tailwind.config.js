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
        // Primary colors - Zlatna/Amber (iz loga #E5A800)
        primary: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#E5A800", // Main primary (iz loga)
          600: "#CA8A04", // Primary hover
          700: "#A16207", // Primary active
          800: "#854D0E",
          900: "#713F12",
          950: "#422006",
        },
        // Neutral colors - Siva (iz loga #5C5C5C)
        neutral: {
          50: "#FAFAFA",
          100: "#F4F4F5",
          200: "#E4E4E7",
          300: "#D4D4D8",
          400: "#A1A1AA",
          500: "#5C5C5C", // Main neutral (iz loga)
          600: "#52525B",
          700: "#3F3F46",
          800: "#27272A",
          900: "#18181B",
          950: "#09090B",
        },
        // Semantic colors
        success: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#10B981", // Main success
          600: "#059669",
          700: "#047857",
        },
        warning: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#F59E0B", // Main warning
          600: "#d97706",
          700: "#b45309",
        },
        error: {
          50: "#fef2f2",
          100: "#fee2e2",
          200: "#fecaca",
          300: "#fca5a5",
          400: "#f87171",
          500: "#EF4444", // Main error
          600: "#dc2626",
          700: "#b91c1c",
        },
        info: {
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#3B82F6", // Info blue
          600: "#2563eb",
        },
        // Background colors
        background: {
          light: "#FAFAFA", // neutral-50
          DEFAULT: "#ffffff",
          dark: "#18181B", // neutral-900
        },
        // Surface colors (cards, modals)
        surface: {
          light: "#ffffff",
          DEFAULT: "#F4F4F5", // neutral-100
          dark: "#27272A", // neutral-800
        },
        // Text colors
        text: {
          primary: "#18181B", // neutral-900
          secondary: "#5C5C5C", // neutral-500
          muted: "#A1A1AA", // neutral-400
          inverse: "#ffffff",
        },
        // Border colors
        border: {
          light: "#E4E4E7", // neutral-200
          DEFAULT: "#D4D4D8", // neutral-300
          dark: "#3F3F46", // neutral-700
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
