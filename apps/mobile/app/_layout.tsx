import "../global.css";
import { useEffect, useCallback, useState } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import * as SplashScreen from "expo-splash-screen";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useAuthStore } from "@/lib/store/authStore";

// Prevent the splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

// Create a client for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Stale time: 30 seconds (shorter cache to see updates faster)
      staleTime: 1000 * 30,
      // Retry failed requests 2 times
      retry: 2,
      // Refetch on window focus
      refetchOnWindowFocus: false,
    },
  },
});

/**
 * Root Layout Component
 *
 * Provides:
 * - React Query for data fetching
 * - Safe Area handling
 * - Gesture handling
 * - Navigation stack
 * - Auth state initialization
 */
export default function RootLayout() {
  const [appIsReady, setAppIsReady] = useState(false);
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const isLoading = useAuthStore((state) => state.isLoading);

  useEffect(() => {
    async function prepare() {
      try {
        // Check authentication status from secure storage
        await checkAuth();
      } catch (e) {
        console.warn("Error during auth check:", e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();
  }, [checkAuth]);

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady && !isLoading) {
      // Hide splash screen once app is ready and auth is checked
      await SplashScreen.hideAsync();
    }
  }, [appIsReady, isLoading]);

  // Don't render until auth is checked
  if (!appIsReady) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <StatusBar style="auto" />
          <Stack
            screenOptions={{
              headerShown: false,
              animation: "slide_from_right",
              contentStyle: {
                backgroundColor: "#f8fafc", // background-light
              },
            }}
          >
            {/* Entry point - handles auth redirect */}
            <Stack.Screen
              name="index"
              options={{
                headerShown: false,
              }}
            />
            {/* Auth screens */}
            <Stack.Screen
              name="(auth)"
              options={{
                headerShown: false,
              }}
            />
            {/* DEV MODE: Simple dashboard screens */}
            <Stack.Screen
              name="dijete"
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="roditelj"
              options={{
                headerShown: false,
              }}
            />
            {/* Main app screens (authenticated) - disabled for dev */}
            <Stack.Screen
              name="(app)"
              options={{
                headerShown: false,
              }}
            />
          </Stack>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
