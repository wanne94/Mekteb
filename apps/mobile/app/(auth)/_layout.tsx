import { Stack } from "expo-router";

/**
 * Auth Layout
 *
 * Layout for authentication screens (login, etc.)
 * - No header shown
 * - Light background color
 */
export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        contentStyle: {
          backgroundColor: "#f8fafc", // background-light
        },
      }}
    >
      <Stack.Screen name="login" />
    </Stack>
  );
}
