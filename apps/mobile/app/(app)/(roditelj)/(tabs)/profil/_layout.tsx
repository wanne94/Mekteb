import { Stack } from "expo-router";

/**
 * Profil Stack Layout - RODITELJ
 *
 * Handles navigation between:
 * - Profile main screen (index)
 * - Edit profile (uredi)
 */
export default function ProfilLayout() {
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
        name="uredi"
        options={{
          headerShown: false,
          presentation: "modal",
        }}
      />
    </Stack>
  );
}
