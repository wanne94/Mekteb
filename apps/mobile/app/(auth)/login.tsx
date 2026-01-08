import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuthStore } from "@/lib/store/authStore";
import { api, ApiError } from "@/lib/api/client";
import { API_ENDPOINTS } from "@/lib/constants";

/**
 * Login form validation schema
 */
const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email je obavezan")
    .email("Nevažeći email format"),
  password: z
    .string()
    .min(6, "Lozinka mora imati najmanje 6 karaktera"),
  organizationId: z
    .string()
    .min(1, "Organization ID je obavezan"),
});

type LoginFormData = z.infer<typeof loginSchema>;

/**
 * API response type for login
 */
interface LoginResponse {
  success: boolean;
  token: string;
  user: {
    id: number;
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
 * Allows users to authenticate with email, password, and organization ID
 */
export default function LoginScreen() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      organizationId: "",
    },
  });

  /**
   * Handle form submission
   */
  const onSubmit = async (data: LoginFormData) => {
    try {
      setIsLoading(true);
      setErrorMessage(null);

      // Call login API
      const response = await api.post<LoginResponse>(
        API_ENDPOINTS.AUTH.LOGIN,
        {
          email: data.email,
          password: data.password,
          organizationId: data.organizationId,
        }
      );

      if (!response.success) {
        throw new Error("Login neuspješan");
      }

      // Store auth data in secure storage and update state
      await login(
        {
          id: response.user.id,
          email: response.user.email,
          firstName: response.user.firstName,
          lastName: response.user.lastName,
          role: response.user.role,
          profileImage: response.user.profileImage,
        },
        response.token,
        response.organizationId
      );

      // Navigation will be handled automatically by index.tsx
      // based on authentication state and role
    } catch (error) {
      console.error("Login error:", error);

      let message = "Neuspješna prijava. Pokušajte ponovo.";

      if (error instanceof ApiError) {
        message = error.message;
      } else if (error instanceof Error) {
        message = error.message;
      }

      setErrorMessage(message);
      Alert.alert("Greška", message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-background-light"
    >
      <ScrollView
        contentContainerClassName="flex-grow justify-center px-6 py-8"
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo/Title */}
        <View className="items-center mb-8">
          <Text className="text-4xl font-bold text-primary-500 mb-2">
            Mekteb
          </Text>
          <Text className="text-text-secondary text-base">
            Prijavite se na svoj račun
          </Text>
        </View>

        {/* Login Form */}
        <Card className="mb-6">
          <View className="gap-4">
            {/* Email Input */}
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Email"
                  placeholder="vas.email@primjer.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.email?.message}
                  editable={!isLoading}
                />
              )}
            />

            {/* Password Input */}
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Lozinka"
                  placeholder="Unesite lozinku"
                  secureTextEntry
                  autoCapitalize="none"
                  autoComplete="password"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.password?.message}
                  editable={!isLoading}
                />
              )}
            />

            {/* Organization ID Input */}
            <Controller
              control={control}
              name="organizationId"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Organization ID"
                  placeholder="Unesite organization ID"
                  autoCapitalize="none"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.organizationId?.message}
                  helperText="Dobili ste organization ID od vaše mekteb administratora"
                  editable={!isLoading}
                />
              )}
            />

            {/* Error Message */}
            {errorMessage && (
              <View className="bg-error-500/10 border border-error-500 rounded-lg p-3">
                <Text className="text-error-500 text-sm text-center">
                  {errorMessage}
                </Text>
              </View>
            )}

            {/* Submit Button */}
            <Button
              variant="primary"
              size="lg"
              onPress={handleSubmit(onSubmit)}
              isLoading={isLoading}
              disabled={isLoading}
              className="mt-2"
            >
              Prijavi se
            </Button>
          </View>
        </Card>

        {/* Help Text */}
        <View className="items-center mt-4">
          <Text className="text-text-muted text-sm text-center">
            Zaboravili ste lozinku?{"\n"}
            Kontaktirajte vašeg administratora.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
