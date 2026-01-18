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
import { useParent, useUpdateParentProfile } from "@/lib/hooks";
import { Button } from "@/components/ui/Button";
import { LoadingScreen } from "@/components/shared/LoadingScreen";

/**
 * Edit Profile Screen - RODITELJ
 *
 * Parents can edit:
 * - First name
 * - Last name
 * - Phone number
 * - Profile image URL
 */
export default function UrediProfilScreen() {
  const router = useRouter();

  // Get parent profile
  const { data: parent, isLoading: parentLoading } = useParent();
  const updateProfile = useUpdateParentProfile();

  // Form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [errors, setErrors] = useState<{
    firstName?: string;
    lastName?: string;
    phone?: string;
    profileImage?: string;
  }>({});

  // Initialize form with current data
  useEffect(() => {
    if (parent) {
      setFirstName(parent.firstName || "");
      setLastName(parent.lastName || "");
      setPhone(parent.phone || "");
      setProfileImage(parent.profileImage || "");
    }
  }, [parent]);

  // Validate form
  const validate = (): boolean => {
    const newErrors: typeof errors = {};

    if (!firstName.trim() || firstName.trim().length < 2) {
      newErrors.firstName = "Ime mora imati najmanje 2 karaktera";
    }

    if (!lastName.trim() || lastName.trim().length < 2) {
      newErrors.lastName = "Prezime mora imati najmanje 2 karaktera";
    }

    if (phone.trim()) {
      const phoneRegex = /^[\d\s\-+()]+$/;
      if (!phoneRegex.test(phone)) {
        newErrors.phone = "Nevazeci format telefona";
      }
    }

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
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim() || undefined,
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
  if (parentLoading) {
    return <LoadingScreen message="Ucitavanje..." />;
  }

  // Get initials
  const initials = `${firstName?.[0] || ""}${lastName?.[0] || ""}` || "??";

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
        </View>

        {/* First Name */}
        <View className="mb-4">
          <Text className="text-text-primary font-medium mb-2">Ime *</Text>
          <TextInput
            className={`bg-white border rounded-lg px-4 py-3 text-text-primary ${
              errors.firstName ? "border-error-500" : "border-border"
            }`}
            placeholder="Unesite ime..."
            placeholderTextColor="#94a3b8"
            value={firstName}
            onChangeText={(text) => {
              setFirstName(text);
              setErrors({ ...errors, firstName: undefined });
            }}
            autoCapitalize="words"
            testID="first-name-input"
          />
          {errors.firstName && (
            <Text className="text-error-500 text-sm mt-1">
              {errors.firstName}
            </Text>
          )}
        </View>

        {/* Last Name */}
        <View className="mb-4">
          <Text className="text-text-primary font-medium mb-2">Prezime *</Text>
          <TextInput
            className={`bg-white border rounded-lg px-4 py-3 text-text-primary ${
              errors.lastName ? "border-error-500" : "border-border"
            }`}
            placeholder="Unesite prezime..."
            placeholderTextColor="#94a3b8"
            value={lastName}
            onChangeText={(text) => {
              setLastName(text);
              setErrors({ ...errors, lastName: undefined });
            }}
            autoCapitalize="words"
            testID="last-name-input"
          />
          {errors.lastName && (
            <Text className="text-error-500 text-sm mt-1">
              {errors.lastName}
            </Text>
          )}
        </View>

        {/* Phone */}
        <View className="mb-4">
          <Text className="text-text-primary font-medium mb-2">Telefon</Text>
          <TextInput
            className={`bg-white border rounded-lg px-4 py-3 text-text-primary ${
              errors.phone ? "border-error-500" : "border-border"
            }`}
            placeholder="+387 61 234 567"
            placeholderTextColor="#94a3b8"
            value={phone}
            onChangeText={(text) => {
              setPhone(text);
              setErrors({ ...errors, phone: undefined });
            }}
            keyboardType="phone-pad"
            testID="phone-input"
          />
          {errors.phone && (
            <Text className="text-error-500 text-sm mt-1">{errors.phone}</Text>
          )}
        </View>

        {/* Profile Image URL */}
        <View className="mb-6">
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
