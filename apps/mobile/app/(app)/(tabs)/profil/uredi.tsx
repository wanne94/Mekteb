import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useStudent, useUpdateStudentProfile } from "@/lib/hooks";
import { Button } from "@/components/ui/Button";
import { LoadingScreen } from "@/components/shared/LoadingScreen";

/**
 * Edit Profile Screen - DIJETE
 *
 * Students can only edit:
 * - Profile image URL
 */
export default function UrediProfilScreen() {
  const router = useRouter();

  // Get student profile
  const { data: student, isLoading: studentLoading } = useStudent();
  const updateProfile = useUpdateStudentProfile();

  // Form state
  const [profileImage, setProfileImage] = useState("");
  const [errors, setErrors] = useState<{ profileImage?: string }>({});

  // Initialize form with current data
  useEffect(() => {
    if (student?.profileImage) {
      setProfileImage(student.profileImage);
    }
  }, [student]);

  // Validate form
  const validate = (): boolean => {
    const newErrors: typeof errors = {};

    if (profileImage && profileImage.trim()) {
      try {
        new URL(profileImage);
      } catch {
        newErrors.profileImage = "Unesite validan URL";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle save
  const handleSave = async () => {
    if (!validate()) return;

    try {
      await updateProfile.mutateAsync({
        profileImage: profileImage.trim() || undefined,
      });

      Alert.alert("Uspjesno", "Profil je uspjesno azuriran.", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert(
        "Greska",
        "Doslo je do greske prilikom azuriranja profila. Pokusajte ponovo."
      );
    }
  };

  // Loading state
  if (studentLoading) {
    return <LoadingScreen message="Ucitavanje..." />;
  }

  // Get initials
  const initials = student
    ? `${student.firstName?.[0] || ""}${student.lastName?.[0] || ""}`
    : "??";

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 border-b border-border bg-white">
        <TouchableOpacity
          onPress={() => router.back()}
          className="mr-3"
          testID="back-button"
        >
          <Feather name="x" size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text className="text-text-primary font-semibold text-lg flex-1">
          Uredi profil
        </Text>
      </View>

      <ScrollView
        className="flex-1 px-4 pt-4"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Profile Preview */}
        <View className="items-center mb-6">
          <View className="w-24 h-24 rounded-full bg-primary-500 items-center justify-center mb-2">
            <Text className="text-white text-3xl font-bold">{initials}</Text>
          </View>
          <Text className="text-text-primary text-lg font-medium">
            {student?.firstName} {student?.lastName}
          </Text>
          <Text className="text-text-secondary text-sm">
            Mozete promijeniti samo sliku profila
          </Text>
        </View>

        {/* Profile Image URL */}
        <View className="mb-4">
          <Text className="text-text-primary font-medium mb-2">
            URL slike profila
          </Text>
          <TextInput
            className={`bg-white border rounded-lg px-4 py-3 text-text-primary ${
              errors.profileImage ? "border-error-500" : "border-border"
            }`}
            placeholder="https://example.com/slika.jpg"
            placeholderTextColor="#94a3b8"
            value={profileImage}
            onChangeText={(text) => {
              setProfileImage(text);
              setErrors({ ...errors, profileImage: undefined });
            }}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
            testID="profile-image-input"
          />
          {errors.profileImage && (
            <Text className="text-error-500 text-sm mt-1">
              {errors.profileImage}
            </Text>
          )}
          <Text className="text-text-secondary text-xs mt-1">
            Unesite URL do vase profilne slike
          </Text>
        </View>

        {/* Info Box */}
        <View className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <View className="flex-row items-start">
            <Feather
              name="info"
              size={20}
              color="#3b82f6"
              style={{ marginRight: 12, marginTop: 2 }}
            />
            <View className="flex-1">
              <Text className="text-blue-800 font-medium mb-1">Napomena</Text>
              <Text className="text-blue-700 text-sm">
                Ucenički profil moze mijenjati samo sliku. Za promjenu ostalih
                podataka, obratite se svom mualim-u.
              </Text>
            </View>
          </View>
        </View>

        {/* Save Button */}
        <Button
          onPress={handleSave}
          isLoading={updateProfile.isPending}
          disabled={updateProfile.isPending}
          className="mb-8"
          testID="save-button"
        >
          Spremi promjene
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}
