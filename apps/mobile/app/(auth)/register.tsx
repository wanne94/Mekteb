import { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Image,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Feather } from "@expo/vector-icons";
import { api } from "@/lib/api/client";
import {
  setAuthToken,
  setUserData,
  setOrganizationId,
  setRefreshToken,
} from "@/lib/storage/auth";
import { useAuthStore } from "@/lib/store/authStore";
import { LinearGradient } from "expo-linear-gradient";

interface Organization {
  id: string;
  name: string;
  slug: string;
  city?: string | null;
  status: string;
}

interface RegisterResponse {
  message: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    userType: "parent" | "student";
    organizationId: string;
  };
}

interface LoginResponse {
  success: boolean;
  token: string;
  refreshToken?: string;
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
 * Register Screen
 *
 * Registracijska forma za kreiranje novog korisnika (roditelj ili učenik).
 * Korisnik odabire mekteb kom pripada.
 */
export default function RegisterScreen() {
  const router = useRouter();
  const { login } = useAuthStore();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: "parent" as "parent" | "student",
    organizationId: "",
  });

  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingOrgs, setIsLoadingOrgs] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Učitaj organizacije pri mount-u
  useEffect(() => {
    fetchOrganizations();
  }, []);

  const fetchOrganizations = async () => {
    setIsLoadingOrgs(true);
    try {
      const response = await api.get<{ success: boolean; data: Organization[] }>(
        "/organizations"
      );
      if (response.data) {
        setOrganizations(response.data.filter((org) => org.status === "active"));
      }
    } catch (err) {
      console.error("Error fetching organizations:", err);
      setError("Greška pri učitavanju mekteba");
    } finally {
      setIsLoadingOrgs(false);
    }
  };

  // Client-side validacija
  const validateForm = (): string | null => {
    if (formData.firstName.trim().length < 2) {
      return "Ime mora imati najmanje 2 karaktera";
    }
    if (formData.lastName.trim().length < 2) {
      return "Prezime mora imati najmanje 2 karaktera";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      return "Unesite ispravnu email adresu";
    }
    if (formData.password.length < 8) {
      return "Lozinka mora imati najmanje 8 karaktera";
    }
    if (!/[a-zA-Z]/.test(formData.password) || !/[0-9]/.test(formData.password)) {
      return "Lozinka mora sadržavati slova i brojeve";
    }
    if (formData.password !== formData.confirmPassword) {
      return "Lozinke se ne podudaraju";
    }
    if (!formData.organizationId) {
      return "Molimo odaberite mekteb";
    }
    return null;
  };

  const handleRegister = async () => {
    setError(null);

    // Validacija
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);

    try {
      // Poziv registracijskog API-ja
      const registerResponse = await api.post<RegisterResponse>(
        "/auth/register",
        formData
      );

      if (!registerResponse.message) {
        setError("Greška pri registraciji");
        setIsLoading(false);
        return;
      }

      // Uspješna registracija - automatski login
      const loginResponse = await api.post<LoginResponse>("/mobile/auth/login", {
        email: formData.email,
        password: formData.password,
        organizationId: formData.organizationId,
      });

      if (loginResponse.success && loginResponse.token) {
        // Sačuvaj auth podatke
        await setAuthToken(loginResponse.token);

        if (loginResponse.refreshToken) {
          await setRefreshToken(loginResponse.refreshToken);
        }

        await setUserData({
          id: loginResponse.user.id,
          email: loginResponse.user.email,
          firstName: loginResponse.user.firstName,
          lastName: loginResponse.user.lastName,
          role: loginResponse.user.role,
          organizationId: loginResponse.organizationId,
          profileImage: loginResponse.user.profileImage,
        });
        await setOrganizationId(loginResponse.organizationId);

        // Ažuriraj auth store
        login(
          {
            id: loginResponse.user.id,
            email: loginResponse.user.email,
            firstName: loginResponse.user.firstName,
            lastName: loginResponse.user.lastName,
            role: loginResponse.user.role,
            organizationId: loginResponse.organizationId,
            profileImage: loginResponse.user.profileImage,
          },
          loginResponse.token,
          loginResponse.organizationId
        );

        // Redirect bazirano na userType
        if (formData.userType === "student") {
          router.replace("/(app)/(dijete)");
        } else {
          router.replace("/(app)/(roditelj)/(tabs)");
        }
      }
    } catch (err: any) {
      console.error("Registration error:", err);

      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else if (err.message === "Network Error") {
        setError("Greška u mreži. Provjerite internet konekciju.");
      } else {
        setError("Greška prilikom registracije. Pokušajte ponovo.");
      }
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
          {/* Logo/Title */}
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
              Registracija
            </Text>
          </View>

          {/* Register Form */}
          <Card className="mb-6">
            {/* Error Message */}
            {error && (
              <View className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4 flex-row items-center">
                <Feather name="alert-circle" size={20} color="#dc2626" />
                <Text className="text-red-600 text-sm ml-2 flex-1">{error}</Text>
              </View>
            )}

            {/* Ime */}
            <View className="mb-4">
              <Text className="text-gray-700 font-medium mb-2">Ime</Text>
              <View className="flex-row items-center border border-gray-300 rounded-lg bg-white">
                <View className="pl-3">
                  <Feather name="user" size={20} color="#9ca3af" />
                </View>
                <TextInput
                  className="flex-1 px-3 py-3 text-base text-gray-900"
                  placeholder="Unesite ime"
                  placeholderTextColor="#9ca3af"
                  value={formData.firstName}
                  onChangeText={(text) =>
                    setFormData({ ...formData, firstName: text })
                  }
                  editable={!isLoading}
                />
              </View>
            </View>

            {/* Prezime */}
            <View className="mb-4">
              <Text className="text-gray-700 font-medium mb-2">Prezime</Text>
              <View className="flex-row items-center border border-gray-300 rounded-lg bg-white">
                <View className="pl-3">
                  <Feather name="user" size={20} color="#9ca3af" />
                </View>
                <TextInput
                  className="flex-1 px-3 py-3 text-base text-gray-900"
                  placeholder="Unesite prezime"
                  placeholderTextColor="#9ca3af"
                  value={formData.lastName}
                  onChangeText={(text) =>
                    setFormData({ ...formData, lastName: text })
                  }
                  editable={!isLoading}
                />
              </View>
            </View>

            {/* Email */}
            <View className="mb-4">
              <Text className="text-gray-700 font-medium mb-2">Email</Text>
              <View className="flex-row items-center border border-gray-300 rounded-lg bg-white">
                <View className="pl-3">
                  <Feather name="mail" size={20} color="#9ca3af" />
                </View>
                <TextInput
                  className="flex-1 px-3 py-3 text-base text-gray-900"
                  placeholder="ime@primjer.ba"
                  placeholderTextColor="#9ca3af"
                  value={formData.email}
                  onChangeText={(text) =>
                    setFormData({ ...formData, email: text.trim().toLowerCase() })
                  }
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!isLoading}
                />
              </View>
            </View>

            {/* Lozinka */}
            <View className="mb-4">
              <Text className="text-gray-700 font-medium mb-2">Lozinka</Text>
              <View className="flex-row items-center border border-gray-300 rounded-lg bg-white">
                <View className="pl-3">
                  <Feather name="lock" size={20} color="#9ca3af" />
                </View>
                <TextInput
                  className="flex-1 px-3 py-3 text-base text-gray-900"
                  placeholder="Najmanje 8 karaktera"
                  placeholderTextColor="#9ca3af"
                  value={formData.password}
                  onChangeText={(text) =>
                    setFormData({ ...formData, password: text })
                  }
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  editable={!isLoading}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  className="pr-3"
                >
                  <Feather
                    name={showPassword ? "eye-off" : "eye"}
                    size={20}
                    color="#6b7280"
                  />
                </TouchableOpacity>
              </View>
              <Text className="text-xs text-gray-500 mt-1">
                Lozinka mora imati najmanje 8 karaktera i sadržavati slova i brojeve
              </Text>
            </View>

            {/* Potvrda lozinke */}
            <View className="mb-4">
              <Text className="text-gray-700 font-medium mb-2">Potvrda lozinke</Text>
              <View className="flex-row items-center border border-gray-300 rounded-lg bg-white">
                <View className="pl-3">
                  <Feather name="lock" size={20} color="#9ca3af" />
                </View>
                <TextInput
                  className="flex-1 px-3 py-3 text-base text-gray-900"
                  placeholder="Ponovite lozinku"
                  placeholderTextColor="#9ca3af"
                  value={formData.confirmPassword}
                  onChangeText={(text) =>
                    setFormData({ ...formData, confirmPassword: text })
                  }
                  secureTextEntry={!showConfirmPassword}
                  autoCapitalize="none"
                  editable={!isLoading}
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="pr-3"
                >
                  <Feather
                    name={showConfirmPassword ? "eye-off" : "eye"}
                    size={20}
                    color="#6b7280"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Tip korisnika */}
            <View className="mb-4">
              <Text className="text-gray-700 font-medium mb-2">Tip korisnika</Text>
              <View className="flex-row gap-3">
                <TouchableOpacity
                  className={`flex-1 border rounded-lg p-3 ${
                    formData.userType === "parent"
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-300 bg-white"
                  }`}
                  onPress={() => setFormData({ ...formData, userType: "parent" })}
                  disabled={isLoading}
                >
                  <Text
                    className={`text-center font-medium ${
                      formData.userType === "parent"
                        ? "text-blue-700"
                        : "text-gray-700"
                    }`}
                  >
                    Roditelj
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  className={`flex-1 border rounded-lg p-3 ${
                    formData.userType === "student"
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-300 bg-white"
                  }`}
                  onPress={() => setFormData({ ...formData, userType: "student" })}
                  disabled={isLoading}
                >
                  <Text
                    className={`text-center font-medium ${
                      formData.userType === "student"
                        ? "text-blue-700"
                        : "text-gray-700"
                    }`}
                  >
                    Učenik
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Mekteb */}
            <View className="mb-6">
              <Text className="text-gray-700 font-medium mb-2">Mekteb</Text>
              {isLoadingOrgs ? (
                <View className="border border-gray-300 rounded-lg bg-white p-3">
                  <Text className="text-gray-500 text-center">Učitavanje...</Text>
                </View>
              ) : (
                <View className="border border-gray-300 rounded-lg bg-white">
                  {organizations.map((org) => (
                    <TouchableOpacity
                      key={org.id}
                      className={`p-3 border-b border-gray-200 ${
                        formData.organizationId === org.id ? "bg-blue-50" : ""
                      }`}
                      onPress={() =>
                        setFormData({ ...formData, organizationId: org.id })
                      }
                      disabled={isLoading}
                    >
                      <Text
                        className={`font-medium ${
                          formData.organizationId === org.id
                            ? "text-blue-700"
                            : "text-gray-900"
                        }`}
                      >
                        {org.name}
                      </Text>
                      {org.city && (
                        <Text className="text-sm text-gray-500">{org.city}</Text>
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            {/* Register Button */}
            <Button
              variant="primary"
              size="lg"
              onPress={handleRegister}
              disabled={isLoading || isLoadingOrgs}
              className="w-full"
            >
              {isLoading ? (
                <Text className="text-white font-semibold text-base">
                  Registrovanje...
                </Text>
              ) : (
                <Text className="text-white font-semibold text-base">
                  Registruj se
                </Text>
              )}
            </Button>
          </Card>

          {/* Link za login */}
          <View className="items-center mb-6">
            <Text className="text-gray-500 text-sm">
              Već imate nalog?{" "}
              <Text
                className="text-blue-600 font-medium"
                onPress={() => router.push("/login")}
              >
                Prijavite se
              </Text>
            </Text>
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
