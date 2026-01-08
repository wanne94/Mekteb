import { View, Text, ActivityIndicator } from "react-native";
import { Redirect } from "expo-router";
import { useAuthStore } from "@/lib/store/authStore";

/**
 * Entry Point Component
 *
 * Handles initial app routing based on authentication state and user role:
 * - If not authenticated: redirect to login
 * - If authenticated as DIJETE: redirect to child app
 * - If authenticated as RODITELJ: redirect to parent app
 * - While checking: show loading spinner
 */
export default function Index() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const role = useAuthStore((state) => state.role);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background-light">
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text className="mt-4 text-text-secondary text-base">
          Ucitavanje...
        </Text>
      </View>
    );
  }

  // Not authenticated - redirect to login
  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  // Authenticated - redirect based on role
  // Both roles use same tab structure for now
  // Role-specific content is handled within the tabs
  if (role === "DIJETE") {
    // Child user - show lessons, quiz, profile
    return <Redirect href="/(app)/(tabs)" />;
  }

  if (role === "RODITELJ") {
    // Parent user - show children, messages, profile
    return <Redirect href="/(app)/(tabs)" />;
  }

  // Fallback - should not happen, but redirect to login if role is undefined
  return <Redirect href="/(auth)/login" />;
}
