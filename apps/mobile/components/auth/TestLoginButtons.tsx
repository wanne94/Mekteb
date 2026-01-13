import React, { useState } from "react";
import { View, Text, Alert } from "react-native";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { TEST_CREDENTIALS } from "@/lib/constants";
import { api } from "@/lib/api/client";
import { useAuthStore } from "@/lib/store/authStore";
import { useRouter } from "expo-router";

interface LoginResponse {
  success: boolean;
  token: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: "DIJETE" | "RODITELJ";
    profileImage?: string;
  };
  organizationId: string;
}

export function TestLoginButtons() {
  const [isLoading, setIsLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
  const router = useRouter();

  const handleTestLogin = async (
    type: "STUDENT" | "PARENT"
  ) => {
    try {
      setIsLoading(true);
      const credentials = TEST_CREDENTIALS[type];

      console.log(`🧪 Test Login kao ${type}:`, credentials.email);

      // Pozovi API
      const response = await api.post<LoginResponse>(
        "/mobile/auth/login",
        {
          email: credentials.email,
          password: credentials.password,
          organizationId: credentials.organizationId,
        }
      );

      if (response.success) {
        // Provjeri da li je role ispravan
        const expectedRole = credentials.expectedRole;
        const actualRole = response.user.role;

        if (actualRole !== expectedRole) {
          console.warn(
            `⚠️ Role mismatch! Expected: ${expectedRole}, Got: ${actualRole}`
          );
        }

        // Login preko Zustand store
        await login(
          response.user,
          response.token,
          response.organizationId
        );

        console.log(`✅ Test login uspješan kao ${actualRole}`);

        // Router će automatski redirect-ovati na osnovu role-a
        router.replace("/");
      } else {
        Alert.alert(
          "Login Failed",
          "Test login credentials nisu ispravni. Provjerite backend."
        );
      }
    } catch (error: any) {
      console.error("❌ Test login error:", error);
      Alert.alert(
        "Error",
        error.response?.data?.message || "Test login failed. Provjerite da li test korisnici postoje u backend-u."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Samo prikaži u development mode-u
  // Expo koristi __DEV__ global varijablu umjesto process.env.NODE_ENV
  if (!__DEV__) {
    return null;
  }

  return (
    <Card className="bg-amber-50 border-2 border-amber-400 p-4 mb-6">
      <View className="flex-row items-center mb-3">
        <Text className="text-amber-800 font-bold text-base mr-2">
          🧪 Test Login
        </Text>
        <Text className="text-amber-600 text-xs">
          (Development Only)
        </Text>
      </View>

      <Text className="text-amber-700 text-sm mb-4">
        Brzi login za testing - klikni jedan od button-a ispod:
      </Text>

      {/* Test Login - Učenik */}
      <Button
        variant="secondary"
        size="md"
        onPress={() => handleTestLogin("STUDENT")}
        disabled={isLoading}
        isLoading={isLoading}
        className="mb-2 bg-blue-500"
      >
        <Text className="text-white font-semibold">
          👨‍🎓 {TEST_CREDENTIALS.STUDENT.label}
        </Text>
      </Button>

      {/* Test Login - Roditelj */}
      <Button
        variant="secondary"
        size="md"
        onPress={() => handleTestLogin("PARENT")}
        disabled={isLoading}
        isLoading={isLoading}
        className="bg-green-500"
      >
        <Text className="text-white font-semibold">
          👨‍👩‍👧 {TEST_CREDENTIALS.PARENT.label}
        </Text>
      </Button>

      <Text className="text-amber-600 text-xs mt-3 italic">
        💡 Ovi buttoni se prikazuju samo u development mode-u
      </Text>
    </Card>
  );
}
