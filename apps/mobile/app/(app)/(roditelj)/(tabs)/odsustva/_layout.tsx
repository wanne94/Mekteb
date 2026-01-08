import { Stack } from "expo-router";

/**
 * Odsustva Stack Layout
 *
 * Handles navigation between:
 * - Odsustva list (index)
 * - Nova najava odsustva (novo)
 */
export default function OdsustvaLayout() {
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
        name="novo"
        options={{
          headerShown: false,
          presentation: "card",
        }}
      />
    </Stack>
  );
}
