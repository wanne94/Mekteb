import { Stack } from "expo-router";

/**
 * RODITELJ (Parent) Layout
 *
 * Stack navigator wrapper for parent screens.
 * Contains the tabs navigator and any modal screens.
 */
export default function RoditeljLayout() {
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
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="mualim/[id]"
        options={{
          headerShown: false,
          presentation: "card",
        }}
      />
    </Stack>
  );
}
