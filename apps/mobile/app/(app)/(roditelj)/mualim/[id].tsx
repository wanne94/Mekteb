import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Linking } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useMualim } from "@/lib/hooks";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { LoadingScreen } from "@/components/shared/LoadingScreen";

/**
 * Mualim Profile Screen - RODITELJ
 *
 * Displays mualim profile by ID:
 * - Mualim avatar with initials
 * - Full name
 * - Email (clickable)
 * - Phone (clickable, if available)
 * - Button to send message
 */
export default function MualimDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  // Get mualim profile
  const { data: mualim, isLoading, error } = useMualim(id);

  // Handle send message
  const handleSendMessage = () => {
    router.push({
      pathname: "/(app)/(roditelj)/(tabs)/poruke/nova",
      params: { mualimId: mualim?.id },
    });
  };

  // Handle email press
  const handleEmailPress = (email: string) => {
    Linking.openURL(`mailto:${email}`);
  };

  // Handle phone press
  const handlePhonePress = (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  // Loading state
  if (isLoading) {
    return <LoadingScreen message="Ucitavanje..." />;
  }

  // Error or not found state
  if (error || !mualim) {
    return (
      <SafeAreaView className="flex-1 bg-background-light" edges={["top"]}>
        <View className="flex-row items-center px-4 py-3 bg-white border-b border-border">
          <TouchableOpacity onPress={() => router.back()} className="mr-3">
            <Feather name="arrow-left" size={24} color="#1e293b" />
          </TouchableOpacity>
          <Text className="text-text-primary font-semibold text-lg">
            Profil Mualima
          </Text>
        </View>
        <View className="flex-1 items-center justify-center px-6">
          <View className="w-20 h-20 rounded-full bg-gray-200 items-center justify-center mb-4">
            <Feather name="user-x" size={40} color="#94a3b8" />
          </View>
          <Text className="text-text-primary text-lg font-medium text-center mb-2">
            Mualim nije pronadjen
          </Text>
          <Text className="text-text-secondary text-center">
            Ne mozemo pronaci informacije o ovom mualim-u.
          </Text>
          <Button onPress={() => router.back()} className="mt-4">
            Nazad
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  // Get initials
  const initials = mualim.firstName[0] + mualim.lastName[0];

  return (
    <SafeAreaView className="flex-1 bg-background-light" edges={["top"]}>
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 bg-white border-b border-border">
        <TouchableOpacity onPress={() => router.back()} className="mr-3">
          <Feather name="arrow-left" size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text className="text-text-primary font-semibold text-lg">
          Profil Mualima
        </Text>
      </View>

      <ScrollView
        className="flex-1 px-4 pt-4"
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card */}
        <Card className="mb-4">
          <View className="items-center py-6">
            {/* Avatar */}
            {mualim.profileImage ? (
              <View className="w-24 h-24 rounded-full bg-primary-100 items-center justify-center mb-4 overflow-hidden">
                {/* TODO: Add Image component when profileImage URL is available */}
                <Text className="text-primary-600 text-3xl font-bold">
                  {initials}
                </Text>
              </View>
            ) : (
              <View className="w-24 h-24 rounded-full bg-primary-100 items-center justify-center mb-4">
                <Text className="text-primary-600 text-3xl font-bold">
                  {initials}
                </Text>
              </View>
            )}

            {/* Name */}
            <Text className="text-text-primary text-xl font-bold mb-1">
              {mualim.firstName} {mualim.lastName}
            </Text>
            <Text className="text-text-secondary">Mualim</Text>
          </View>
        </Card>

        {/* Contact Info */}
        <Card className="mb-4">
          <Text className="text-text-primary font-semibold text-lg mb-4 px-4 pt-4">
            Kontakt informacije
          </Text>

          {/* Email */}
          {mualim.email && (
            <TouchableOpacity
              className="flex-row items-center px-4 py-3 border-t border-border"
              onPress={() => handleEmailPress(mualim.email)}
            >
              <View className="w-10 h-10 rounded-full bg-blue-100 items-center justify-center mr-3">
                <Feather name="mail" size={20} color="#3b82f6" />
              </View>
              <View className="flex-1">
                <Text className="text-text-secondary text-sm">Email</Text>
                <Text className="text-text-primary">{mualim.email}</Text>
              </View>
              <Feather name="chevron-right" size={20} color="#94a3b8" />
            </TouchableOpacity>
          )}

          {/* Phone */}
          {mualim.phone && (
            <TouchableOpacity
              className="flex-row items-center px-4 py-3 border-t border-border"
              onPress={() => handlePhonePress(mualim.phone!)}
            >
              <View className="w-10 h-10 rounded-full bg-green-100 items-center justify-center mr-3">
                <Feather name="phone" size={20} color="#22c55e" />
              </View>
              <View className="flex-1">
                <Text className="text-text-secondary text-sm">Telefon</Text>
                <Text className="text-text-primary">{mualim.phone}</Text>
              </View>
              <Feather name="chevron-right" size={20} color="#94a3b8" />
            </TouchableOpacity>
          )}

          {/* No phone */}
          {!mualim.phone && (
            <View className="flex-row items-center px-4 py-3 border-t border-border">
              <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center mr-3">
                <Feather name="phone-off" size={20} color="#94a3b8" />
              </View>
              <View className="flex-1">
                <Text className="text-text-secondary text-sm">Telefon</Text>
                <Text className="text-text-secondary italic">Nije dostupan</Text>
              </View>
            </View>
          )}
        </Card>

        {/* Send Message Button */}
        <Button onPress={handleSendMessage} className="mb-8" testID="send-message-btn">
          <View className="flex-row items-center justify-center">
            <Feather
              name="send"
              size={18}
              color="#fff"
              style={{ marginRight: 8 }}
            />
            <Text className="text-white font-semibold">Posalji poruku</Text>
          </View>
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}
