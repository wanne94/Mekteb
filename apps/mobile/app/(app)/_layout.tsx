import { useEffect, useRef } from "react";
import { Stack, useRouter, useSegments, usePathname } from "expo-router";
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
  const pathname = usePathname();
  const isAuthenticated = useIsAuthenticated();
  const role = useUserRole();
  const { isLoading } = useAuthStore();

  // Track if initial navigation has been done to prevent race conditions
  const hasNavigated = useRef(false);

  useEffect(() => {
    // Čekaj dok se učita auth state
    if (isLoading) return;

    // Ako nije autentificiran, vrati na login
    if (!isAuthenticated) {
      hasNavigated.current = false;
      router.replace("/(auth)/login");
      return;
    }

    // Skip automatic redirect if navigation already happened
    // Login page handles the initial routing correctly
    if (hasNavigated.current) return;

    // Mark as navigated to prevent future auto-redirects
    hasNavigated.current = true;

    // Provjeri da li je korisnik na pravom stack-u koristeći pathname
    // pathname je pouzdaniji od segments jer se odmah ažurira
    const inRoditeljGroup = pathname.includes("/(roditelj)/");
    const inDijeteGroup = pathname.includes("/(dijete)");

    // Samo preusmjeri ako je korisnik na potpuno pogrešnom mjestu
    // (npr. RODITELJ pristupa DIJETE rutama ili obrnuto)
    if (role === "RODITELJ" && !inRoditeljGroup && inDijeteGroup) {
      router.replace("/(app)/(roditelj)/(tabs)");
    } else if (role === "DIJETE" && inRoditeljGroup) {
      router.replace("/(app)/(dijete)");
    }
  }, [isAuthenticated, isLoading, role, pathname]);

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
      {/* DIJETE tabs - preimenovano u (dijete) da izbjegne konflikt sa (roditelj)/(tabs) */}
      <Stack.Screen
        name="(dijete)"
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
