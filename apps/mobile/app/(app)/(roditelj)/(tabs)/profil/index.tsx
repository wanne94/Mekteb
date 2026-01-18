import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useParent, useParentChildren } from "@/lib/hooks/useParent";
import { useAuthStore } from "@/lib/store/authStore";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import { ChildCardCompact } from "@/components/screens/ChildCard";

/**
 * Get initials from name
 */
function getInitials(firstName: string, lastName: string): string {
  return `${firstName[0] || ""}${lastName[0] || ""}`.toUpperCase();
}

/**
 * Profile Settings Item Component
 */
function SettingsItem({
  icon,
  label,
  onPress,
  danger,
  testID,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  onPress: () => void;
  danger?: boolean;
  testID?: string;
}) {
  return (
    <TouchableOpacity
      className="flex-row items-center py-4 border-b border-border"
      onPress={onPress}
      activeOpacity={0.7}
      testID={testID}
    >
      <View
        className={`w-10 h-10 rounded-full items-center justify-center mr-3 ${
          danger ? "bg-error-100" : "bg-surface"
        }`}
      >
        <Feather
          name={icon}
          size={20}
          color={danger ? "#ef4444" : "#64748b"}
        />
      </View>
      <Text
        className={`flex-1 font-medium ${
          danger ? "text-error-500" : "text-text-primary"
        }`}
      >
        {label}
      </Text>
      <Feather name="chevron-right" size={20} color="#94a3b8" />
    </TouchableOpacity>
  );
}

/**
 * RODITELJ Profil Screen
 *
 * Shows parent profile with:
 * - Avatar with initials
 * - Parent info (name, email, children count)
 * - Children list (compact)
 * - Settings options (placeholder)
 * - Logout button
 */
export default function ProfilScreen() {
  const router = useRouter();
  const { data: parent, isLoading: parentLoading } = useParent();
  const { data: children, isLoading: childrenLoading } = useParentChildren();
  const logout = useAuthStore((state) => state.logout);

  const isLoading = parentLoading || childrenLoading;

  const handleLogout = () => {
    Alert.alert("Odjava", "Da li ste sigurni da zelite da se odjavite?", [
      { text: "Odustani", style: "cancel" },
      {
        text: "Odjavi se",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/(auth)/login");
        },
      },
    ]);
  };

  const handleSettingsPress = (setting: string) => {
    Alert.alert(
      "Uskoro dostupno",
      `Funkcija "${setting}" ce biti dostupna u sledecoj verziji.`
    );
  };

  if (isLoading) {
    return <LoadingScreen message="Ucitavanje profila..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        testID="profil-scroll"
      >
        {/* Header */}
        <View className="px-4 pt-4 pb-2">
          <Text className="text-text-primary text-2xl font-bold">Profil</Text>
        </View>

        {/* Profile Card */}
        <View className="px-4 py-4">
          <Card elevated>
            <View className="items-center">
              {/* Avatar */}
              {parent?.profileImage ? (
                <Image
                  source={{ uri: parent.profileImage }}
                  className="w-24 h-24 rounded-full mb-4"
                />
              ) : (
                <View className="w-24 h-24 rounded-full bg-primary-100 items-center justify-center mb-4">
                  <Text className="text-primary-600 font-bold text-3xl">
                    {parent
                      ? getInitials(parent.firstName, parent.lastName)
                      : "?"}
                  </Text>
                </View>
              )}

              {/* Name */}
              <Text className="text-text-primary font-bold text-xl">
                {parent?.firstName} {parent?.lastName}
              </Text>

              {/* Email */}
              <Text className="text-text-secondary mt-1">{parent?.email}</Text>

              {/* Stats */}
              <View className="flex-row mt-4 w-full">
                <View className="flex-1 items-center py-3 border-r border-border">
                  <Text className="text-primary-500 font-bold text-xl">
                    {children?.length || 0}
                  </Text>
                  <Text className="text-text-secondary text-sm">Djece</Text>
                </View>
                {parent?.phone && (
                  <View className="flex-1 items-center py-3">
                    <View className="flex-row items-center">
                      <Feather name="phone" size={16} color="#64748b" />
                      <Text className="text-text-secondary text-sm ml-1">
                        {parent.phone}
                      </Text>
                    </View>
                  </View>
                )}
              </View>
            </View>
          </Card>
        </View>

        {/* Children List */}
        {children && children.length > 0 && (
          <View className="px-4 mb-4">
            <Text className="text-text-primary font-semibold text-lg mb-3">
              Vasa djeca
            </Text>
            <Card className="p-0 overflow-hidden">
              {children.map((child, index) => (
                <ChildCardCompact
                  key={child.id}
                  child={child}
                  onPress={() =>
                    router.push(`/(app)/(roditelj)/(tabs)/djeca/${child.id}`)
                  }
                  testID={`child-compact-${child.id}`}
                />
              ))}
            </Card>
          </View>
        )}

        {/* Profile Actions */}
        <View className="px-4 mb-4">
          <Text className="text-text-primary font-semibold text-lg mb-3">
            Profil
          </Text>
          <Card className="p-0 px-4">
            <SettingsItem
              icon="edit-2"
              label="Uredi profil"
              onPress={() => router.push("/(app)/(roditelj)/(tabs)/profil/uredi")}
              testID="edit-profile"
            />
          </Card>
        </View>

        {/* Settings */}
        <View className="px-4 mb-4">
          <Text className="text-text-primary font-semibold text-lg mb-3">
            Postavke
          </Text>
          <Card className="p-0 px-4">
            <SettingsItem
              icon="bell"
              label="Notifikacije"
              onPress={() => handleSettingsPress("Notifikacije")}
              testID="settings-notifications"
            />
            <SettingsItem
              icon="lock"
              label="Privatnost"
              onPress={() => handleSettingsPress("Privatnost")}
              testID="settings-privacy"
            />
            <SettingsItem
              icon="help-circle"
              label="Pomoc i podrska"
              onPress={() => handleSettingsPress("Pomoc i podrska")}
              testID="settings-help"
            />
            <SettingsItem
              icon="info"
              label="O aplikaciji"
              onPress={() => handleSettingsPress("O aplikaciji")}
              testID="settings-about"
            />
          </Card>
        </View>

        {/* Logout */}
        <View className="px-4 mb-8">
          <Card className="p-0 px-4">
            <SettingsItem
              icon="log-out"
              label="Odjavi se"
              onPress={handleLogout}
              danger
              testID="logout-button"
            />
          </Card>
        </View>

        {/* App Version */}
        <View className="items-center mb-8">
          <Text className="text-text-secondary text-sm">Mekteb Mobile</Text>
          <Text className="text-text-secondary text-xs">Verzija 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
