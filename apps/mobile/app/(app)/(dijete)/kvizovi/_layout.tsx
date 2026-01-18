import { Stack } from "expo-router";

/**
 * Kvizovi Stack Layout
 *
 * Handles navigation between:
 * - Quizzes list (index)
 * - Quiz details/solving ([id])
 */
export default function KvizoviLayout() {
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
          // Prevent going back during quiz
          gestureEnabled: false,
        }}
      />
    </Stack>
  );
}
