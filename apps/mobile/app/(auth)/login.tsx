import { useState } from "react";
import { View, Text, ScrollView, TextInput, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { useRouter } from "expo-router";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Feather } from "@expo/vector-icons";
import { api } from "@/lib/api/client";
import { setAuthToken, setUserData, setOrganizationId } from "@/lib/storage/auth";
import { useAuthStore } from "@/lib/store/authStore";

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

/**
 * Login Screen
 *
 * Pravi login form sa email/password autentifikacijom.
 * Koristi JWT token za mobile API.
 */
export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuthStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    // Validacija
    if (!email.trim()) {
      setError("Unesite email adresu");
      return;
    }
    if (!password.trim()) {
      setError("Unesite lozinku");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await api.post<LoginResponse>("/mobile/auth/login", {
        email: email.trim().toLowerCase(),
        password,
        organizationId: "org_1", // Hardkodirano za sada
      });

      if (response.success && response.token) {
        // Sačuvaj auth podatke
        await setAuthToken(response.token);
        await setUserData({
          id: response.user.id,
          email: response.user.email,
          firstName: response.user.firstName,
          lastName: response.user.lastName,
          role: response.user.role,
          organizationId: response.organizationId,
          profileImage: response.user.profileImage,
        });
        await setOrganizationId(response.organizationId);

        // Ažuriraj auth store
        login(
          {
            id: response.user.id,
            email: response.user.email,
            firstName: response.user.firstName,
            lastName: response.user.lastName,
            role: response.user.role,
            organizationId: response.organizationId,
            profileImage: response.user.profileImage,
          },
          response.token,
          response.organizationId
        );

        // Redirect bazirano na ulogu
        if (response.user.role === "DIJETE") {
          router.replace("/(app)/(tabs)");
        } else {
          router.replace("/(app)/(roditelj)/(tabs)");
        }
      }
    } catch (err: any) {
      console.error("Login error:", err);

      // Prikaži error poruku
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else if (err.message === "Network Error") {
        setError("Greška u mreži. Provjerite internet konekciju.");
      } else {
        setError("Greška prilikom prijave. Pokušajte ponovo.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <ScrollView
        className="flex-1 bg-gradient-to-b from-primary-50 to-white"
        contentContainerClassName="flex-grow justify-center px-6 py-8"
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo/Title */}
        <View className="items-center mb-8">
          <View className="w-20 h-20 bg-primary-500 rounded-full items-center justify-center mb-4 shadow-lg">
            <Feather name="book-open" size={40} color="white" />
          </View>
          <Text className="text-4xl font-bold text-primary-600 mb-2">
            Mekteb
          </Text>
          <Text className="text-text-secondary text-base">
            Prijavite se u svoj račun
          </Text>
        </View>

        {/* Login Form */}
        <Card className="mb-6">
          {/* Error Message */}
          {error && (
            <View className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4 flex-row items-center">
              <Feather name="alert-circle" size={20} color="#dc2626" />
              <Text className="text-red-600 text-sm ml-2 flex-1">{error}</Text>
            </View>
          )}

          {/* Email Input */}
          <View className="mb-4">
            <Text className="text-text-primary font-medium mb-2">Email</Text>
            <View className="flex-row items-center border border-gray-300 rounded-lg bg-white">
              <View className="pl-3">
                <Feather name="mail" size={20} color="#6b7280" />
              </View>
              <TextInput
                className="flex-1 px-3 py-3 text-base text-text-primary"
                placeholder="vas@email.com"
                placeholderTextColor="#9ca3af"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isLoading}
              />
            </View>
          </View>

          {/* Password Input */}
          <View className="mb-6">
            <Text className="text-text-primary font-medium mb-2">Lozinka</Text>
            <View className="flex-row items-center border border-gray-300 rounded-lg bg-white">
              <View className="pl-3">
                <Feather name="lock" size={20} color="#6b7280" />
              </View>
              <TextInput
                className="flex-1 px-3 py-3 text-base text-text-primary"
                placeholder="••••••••"
                placeholderTextColor="#9ca3af"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                editable={!isLoading}
              />
              <Button
                variant="ghost"
                size="sm"
                onPress={() => setShowPassword(!showPassword)}
                className="pr-3"
              >
                <Feather
                  name={showPassword ? "eye-off" : "eye"}
                  size={20}
                  color="#6b7280"
                />
              </Button>
            </View>
          </View>

          {/* Login Button */}
          <Button
            variant="primary"
            size="lg"
            onPress={handleLogin}
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? (
              <View className="flex-row items-center justify-center">
                <Text className="text-white font-semibold text-base">
                  Prijavljivanje...
                </Text>
              </View>
            ) : (
              <View className="flex-row items-center justify-center">
                <Feather name="log-in" size={20} color="white" />
                <Text className="text-white font-semibold text-base ml-2">
                  Prijavi se
                </Text>
              </View>
            )}
          </Button>
        </Card>

        {/* Test Credentials Info */}
        <Card className="bg-blue-50 border border-blue-200">
          <View className="flex-row items-center mb-2">
            <Feather name="info" size={18} color="#3b82f6" />
            <Text className="text-blue-800 font-semibold text-sm ml-2">
              Test pristup
            </Text>
          </View>
          <Text className="text-blue-700 text-xs mb-1">
            <Text className="font-medium">Dijete:</Text> test.dijete@mekteb.ba
          </Text>
          <Text className="text-blue-700 text-xs mb-1">
            <Text className="font-medium">Roditelj:</Text> test.roditelj@mekteb.ba
          </Text>
          <Text className="text-blue-700 text-xs">
            <Text className="font-medium">Lozinka:</Text> password123
          </Text>
        </Card>

        {/* Footer */}
        <View className="items-center mt-6">
          <Text className="text-text-muted text-xs text-center">
            © 2024 Mekteb. Sva prava zadržana.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
