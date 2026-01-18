import { Tabs } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useAuthStore } from "@/lib/store/authStore";
import { COLORS } from "@/lib/constants";

/**
 * Tab Navigator Layout for DIJETE (Student) screens
 *
 * 5 Tabs:
 * - Home (Dashboard)
 * - Lekcije (Lessons)
 * - Kvizovi (Quizzes)
 * - Poruke (Messages)
 * - Profil (Profile)
 */
export default function TabLayout() {
  const role = useAuthStore((state) => state.role);

  // Only show DIJETE tabs for students
  // Parents would have different tabs (handled in separate layout)
  if (role !== "DIJETE") {
    // For now, show same tabs - in future, separate parent tabs
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary.DEFAULT,
        tabBarInactiveTintColor: COLORS.text.secondary,
        tabBarStyle: {
          backgroundColor: "#ffffff",
          borderTopWidth: 1,
          borderTopColor: "#e2e8f0",
          paddingTop: 8,
          paddingBottom: 8,
          height: 64,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "500",
          marginTop: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Dom",
          tabBarIcon: ({ color, size }) => (
            <Feather name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="lekcije"
        options={{
          title: "Lekcije",
          tabBarIcon: ({ color, size }) => (
            <Feather name="book-open" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="kvizovi"
        options={{
          title: "Kvizovi",
          tabBarIcon: ({ color, size }) => (
            <Feather name="check-square" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="poruke"
        options={{
          title: "Poruke",
          tabBarIcon: ({ color, size }) => (
            <Feather name="message-circle" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profil"
        options={{
          title: "Profil",
          tabBarIcon: ({ color, size }) => (
            <Feather name="user" size={size} color={color} />
          ),
        }}
      />
      {/* Hidden screen - accessible via link from profil */}
      <Tabs.Screen
        name="mualim"
        options={{
          href: null, // Hide from tab bar
        }}
      />
    </Tabs>
  );
}
