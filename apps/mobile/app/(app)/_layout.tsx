import { useEffect } from "react";
import { Stack, useRouter, useSegments } from "expo-router";
import { useAuthStore } from "@/lib/store/authStore";
import { LoadingScreen } from "@/components/shared/LoadingScreen";

/**
 * App Layout - Protected Routes with Role-Based Routing
 *
 * This layout wraps all authenticated routes and handles:
 * - Authentication check
 * - Role-based redirection (DIJETE vs RODITELJ)
 * - Redirect to login if not authenticated
 * - Stack navigation wrapper
 */
export default function AppLayout() {
  const router = useRouter();
  const segments = useSegments();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const role = useAuthStore((state) => state.role);

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!isLoading && !isAuthenticated) {
      router.replace("/(auth)/login");
      return;
    }

    // Role-based routing
    if (!isLoading && isAuthenticated && role) {
      const inRoditeljGroup = segments.includes("(roditelj)");
      const inTabsGroup = segments.includes("(tabs)") && !inRoditeljGroup;

      if (role === "RODITELJ" && inTabsGroup && !inRoditeljGroup) {
        // Parent trying to access DIJETE tabs - redirect to RODITELJ tabs
        router.replace("/(app)/(roditelj)/(tabs)");
      } else if (role === "DIJETE" && inRoditeljGroup) {
        // Child trying to access RODITELJ tabs - redirect to DIJETE tabs
        router.replace("/(app)/(tabs)");
      }
    }
  }, [isAuthenticated, isLoading, role, router, segments]);

  // Show loading while checking auth
  if (isLoading) {
    return <LoadingScreen message="Provjera autentifikacije..." />;
  }

  // Don't render protected content if not authenticated
  if (!isAuthenticated) {
    return <LoadingScreen message="Preusmjeravanje..." />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        contentStyle: {
          backgroundColor: "#f8fafc",
        },
      }}
    >
      {/* DIJETE tabs */}
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />
      {/* RODITELJ tabs */}
      <Stack.Screen
        name="(roditelj)"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
