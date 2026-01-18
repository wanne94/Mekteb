/**
 * Expo Dynamic Configuration
 *
 * This file allows us to use environment variables for configuration.
 * It reads from process.env and provides the appropriate values based on
 * the current environment (development, preview, production).
 *
 * Environment variables:
 * - EXPO_PUBLIC_API_URL: API base URL
 * - EXPO_PUBLIC_TEST_STUDENT_EMAIL: Test student email (dev only)
 * - EXPO_PUBLIC_TEST_STUDENT_PASSWORD: Test student password (dev only)
 * - EXPO_PUBLIC_TEST_PARENT_EMAIL: Test parent email (dev only)
 * - EXPO_PUBLIC_TEST_PARENT_PASSWORD: Test parent password (dev only)
 * - EXPO_PUBLIC_DEFAULT_ORG_ID: Default organization ID (dev only)
 */

const IS_DEV = process.env.APP_VARIANT === "development";
const IS_PREVIEW = process.env.APP_VARIANT === "preview";

/**
 * Get the API URL based on environment
 */
const getApiUrl = () => {
  // Use environment variable if set
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }

  // Production default
  if (!IS_DEV && !IS_PREVIEW) {
    return "https://mekteb.vercel.app/api";
  }

  // Development default
  return "http://localhost:3000/api";
};

module.exports = {
  expo: {
    name: IS_DEV ? "Mekteb (Dev)" : IS_PREVIEW ? "Mekteb (Preview)" : "Mekteb",
    slug: "mekteb",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    scheme: "mekteb",
    userInterfaceStyle: "automatic",
    newArchEnabled: true,
    splash: {
      image: "./assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#E5A800",
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: IS_DEV
        ? "com.mekteb.app.dev"
        : IS_PREVIEW
          ? "com.mekteb.app.preview"
          : "com.mekteb.app",
      buildNumber: "1",
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#E5A800",
      },
      package: IS_DEV
        ? "com.mekteb.app.dev"
        : IS_PREVIEW
          ? "com.mekteb.app.preview"
          : "com.mekteb.app",
      versionCode: 1,
    },
    web: {
      bundler: "metro",
      output: "static",
      favicon: "./assets/favicon.png",
    },
    plugins: [
      "expo-router",
      "expo-secure-store",
      [
        "expo-splash-screen",
        {
          backgroundColor: "#E5A800",
          image: "./assets/splash-icon.png",
          imageWidth: 200,
        },
      ],
      "@react-native-community/datetimepicker",
    ],
    experiments: {
      typedRoutes: true,
    },
    extra: {
      router: {
        origin: false,
      },
      eas: {
        projectId: process.env.EAS_PROJECT_ID || "your-project-id",
      },
      // API configuration
      apiUrl: getApiUrl(),
    },
  },
};
