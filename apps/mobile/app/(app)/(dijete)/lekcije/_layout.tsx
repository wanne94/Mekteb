import { Stack } from "expo-router";

/**
 * Lekcije Stack Layout
 *
 * Handles navigation between:
 * - Lessons list (index)
 * - Lesson details ([id])
 */
export default function LekcijeLayout() {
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
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          headerShown: false,
          presentation: "card",
        }}
      />
    </Stack>
  );
}
