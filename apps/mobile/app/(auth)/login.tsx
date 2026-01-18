import { useState } from "react";
import { View, Text, ScrollView, TextInput, Alert, KeyboardAvoidingView, Platform, Image } from "react-native";
import { useRouter } from "expo-router";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Feather } from "@expo/vector-icons";
import { api } from "@/lib/api/client";
import { setAuthToken, setUserData, setOrganizationId } from "@/lib/storage/auth";
import { useAuthStore } from "@/lib/store/authStore";
import { LinearGradient } from "expo-linear-gradient";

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

  // Quick login za test korisnike (isti credentials kao web seed.ts)
  const handleQuickLogin = async (role: "dijete" | "roditelj") => {
    const credentials = {
      dijete: { email: "test.dijete@mekteb.ba", password: "password123" },
      roditelj: { email: "test.roditelj@mekteb.ba", password: "password123" },
    };

    const cred = credentials[role];
    setEmail(cred.email);
    setPassword(cred.password);

    // Direktno pozovi login sa kredencijalima
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.post<LoginResponse>("/mobile/auth/login", {
        email: cred.email,
        password: cred.password,
        organizationId: "org_1",
      });

      if (response.success && response.token) {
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

        if (response.user.role === "DIJETE") {
          router.replace("/(app)/(tabs)");
        } else {
          router.replace("/(app)/(roditelj)/(tabs)");
        }
      }
    } catch (err: any) {
      console.error("Quick login error:", err);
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
      <LinearGradient
        colors={["#EFF6FF", "#E0E7FF"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="flex-1"
      >
        <ScrollView
          className="flex-1"
          contentContainerClassName="flex-grow justify-center px-6 py-8"
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo/Title - kao web verzija */}
          <View className="items-center mb-8">
            <Image
              source={require("@/assets/images/mekteb-logo.png")}
              style={{ width: 80, height: 80, marginBottom: 16 }}
              resizeMode="contain"
            />
            <Text className="text-3xl font-bold text-gray-900 tracking-tight">
              Mekteb
            </Text>
            <Text className="text-gray-500 text-base mt-2">
              Sistem za upravljanje mektebom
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
              <Text className="text-gray-700 font-medium mb-2">Email</Text>
              <View className="flex-row items-center border border-gray-300 rounded-lg bg-white">
                <View className="pl-3">
                  <Feather name="mail" size={20} color="#9ca3af" />
                </View>
                <TextInput
                  className="flex-1 px-3 py-3 text-base text-gray-900"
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
              <Text className="text-gray-700 font-medium mb-2">Lozinka</Text>
              <View className="flex-row items-center border border-gray-300 rounded-lg bg-white">
                <View className="pl-3">
                  <Feather name="lock" size={20} color="#9ca3af" />
                </View>
                <TextInput
                  className="flex-1 px-3 py-3 text-base text-gray-900"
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

          {/* Quick Login - kao web verzija */}
          <View className="mb-6">
            <View className="flex-row items-center mb-4">
              <View className="flex-1 h-px bg-gray-300" />
              <Text className="px-3 text-xs text-gray-500 uppercase">
                Brza prijava (Test)
              </Text>
              <View className="flex-1 h-px bg-gray-300" />
            </View>

            <View className="flex-row gap-3">
              <Button
                variant="outline"
                size="md"
                onPress={() => handleQuickLogin("dijete")}
                disabled={isLoading}
                className="flex-1 border-gray-300 bg-white"
              >
                <Text className="text-gray-700 font-medium">Dijete</Text>
              </Button>

              <Button
                variant="outline"
                size="md"
                onPress={() => handleQuickLogin("roditelj")}
                disabled={isLoading}
                className="flex-1 border-gray-300 bg-white"
              >
                <Text className="text-gray-700 font-medium">Roditelj</Text>
              </Button>
            </View>
          </View>

          {/* Footer */}
          <View className="items-center mt-6">
            <Text className="text-gray-500 text-xs text-center">
              © 2025 Mekteb. Sva prava zadržana.
            </Text>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
