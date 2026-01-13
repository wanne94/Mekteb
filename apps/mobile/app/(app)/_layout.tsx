import { useEffect } from "react";
import { Stack, useRouter, useSegments } from "expo-router";
import { useAuthStore, useIsAuthenticated, useUserRole } from "@/lib/store/authStore";

/**
 * App Layout - Protected Routes
 *
 * Provjerava autentifikaciju i preusmjerava na login ako korisnik nije ulogovan.
 * Automatski rutira na odgovarajući stack bazirano na ulozi korisnika.
 */
export default function AppLayout() {
  const router = useRouter();
  const segments = useSegments();
  const isAuthenticated = useIsAuthenticated();
  const role = useUserRole();
  const { isLoading } = useAuthStore();

  useEffect(() => {
    // Čekaj dok se učita auth state
    if (isLoading) return;

    // Ako nije autentificiran, vrati na login
    if (!isAuthenticated) {
      router.replace("/(auth)/login");
      return;
    }

    // Ako je autentificiran, provjeri da li je na pravom stack-u
    const inRoditeljGroup = segments[1] === "(roditelj)";
    const inDijeteGroup = segments[1] === "(tabs)";

    if (role === "RODITELJ" && !inRoditeljGroup) {
      // Roditelj treba biti na roditelj stack-u
      router.replace("/(app)/(roditelj)/(tabs)");
    } else if (role === "DIJETE" && !inDijeteGroup) {
      // Dijete treba biti na dijete stack-u
      router.replace("/(app)/(tabs)");
    }
  }, [isAuthenticated, isLoading, role, segments]);

  // Čekaj dok se učita auth state
  if (isLoading) {
    return null;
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
      {/* RODITELJ tabs - mora biti prvi jer je specifičnija ruta */}
      <Stack.Screen
        name="(roditelj)"
        options={{
          headerShown: false,
        }}
      />
      {/* DIJETE tabs */}
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
