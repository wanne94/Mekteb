import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { Card } from "@/components/ui/Card";

/**
 * Mock data za development
 */
const MOCK_PARENT = {
  firstName: "Test",
  lastName: "Roditelj",
};

const MOCK_CHILDREN = [
  {
    id: "1",
    firstName: "Ahmed",
    lastName: "Kovačević",
    stepen: 2,
    progress: { percentage: 65 },
    mualim: { firstName: "Hfz. Muhamed", lastName: "Efendić" },
  },
  {
    id: "2",
    firstName: "Amina",
    lastName: "Kovačević",
    stepen: 1,
    progress: { percentage: 40 },
    mualim: { firstName: "Hfz. Muhamed", lastName: "Efendić" },
  },
];

/**
 * RODITELJ Dashboard Screen - Development Mode
 *
 * Prikazuje mock podatke bez API poziva.
 */
export default function RoditeljDashboard() {
  const router = useRouter();

  const handleBackToLogin = () => {
    router.replace("/(auth)/login");
  };

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Dobro jutro";
    if (hour < 18) return "Dobar dan";
    return "Dobro veče";
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        testID="roditelj-dashboard-scroll"
      >
        {/* Header */}
        <View className="px-4 pt-4 pb-6">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-text-secondary text-base">{greeting()}</Text>
              <Text className="text-text-primary text-2xl font-bold">
                {MOCK_PARENT.firstName} {MOCK_PARENT.lastName}
              </Text>
            </View>
            <TouchableOpacity
              onPress={handleBackToLogin}
              className="bg-error-100 p-3 rounded-full"
              testID="back-to-login-button"
            >
              <Feather name="log-out" size={20} color="#ef4444" />
            </TouchableOpacity>
          </View>
        </View>

        {/* DEV MODE Banner */}
        <View className="px-4 mb-4">
          <View className="bg-green-100 border border-green-400 rounded-lg p-3 flex-row items-center">
            <Feather name="check-circle" size={16} color="#16a34a" />
            <Text className="text-green-800 text-sm ml-2 font-medium">
              RODITELJ Dashboard - Dev Mode (Mock Data)
            </Text>
          </View>
        </View>

        {/* Quick Stats */}
        <View className="px-4 mb-6">
          <View className="flex-row">
            {/* Children count */}
            <View className="flex-1 mr-2">
              <Card className="items-center py-4">
                <View className="bg-primary-100 rounded-full p-3 mb-2">
                  <Feather name="users" size={24} color="#3b82f6" />
                </View>
                <Text className="text-text-primary font-bold text-xl">
                  {MOCK_CHILDREN.length}
                </Text>
                <Text className="text-text-secondary text-sm">Djece</Text>
              </Card>
            </View>

            {/* Pending absences */}
            <View className="flex-1 ml-2">
              <Card className="items-center py-4">
                <View className="bg-warning-100 rounded-full p-3 mb-2">
                  <Feather name="clock" size={24} color="#f59e0b" />
                </View>
                <Text className="text-text-primary font-bold text-xl">1</Text>
                <Text className="text-text-secondary text-sm">Na čekanju</Text>
              </Card>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View className="px-4 mb-6">
          <Text className="text-text-primary font-semibold text-lg mb-3">
            Brze akcije
          </Text>
          <View className="flex-row">
            <TouchableOpacity
              className="flex-1 mr-2"
              onPress={() => {}}
              activeOpacity={0.7}
              testID="quick-action-odsustvo"
            >
              <Card className="items-center py-4">
                <View className="bg-success-100 rounded-full p-3 mb-2">
                  <Feather name="calendar" size={20} color="#10b981" />
                </View>
                <Text className="text-text-primary font-medium text-sm text-center">
                  Najavi odsustvo
                </Text>
              </Card>
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-1 ml-2"
              onPress={() => {}}
              activeOpacity={0.7}
              testID="quick-action-poruka"
            >
              <Card className="items-center py-4">
                <View className="bg-primary-100 rounded-full p-3 mb-2">
                  <Feather name="send" size={20} color="#3b82f6" />
                </View>
                <Text className="text-text-primary font-medium text-sm text-center">
                  Poruka mualim-u
                </Text>
              </Card>
            </TouchableOpacity>
          </View>
        </View>

        {/* Children List */}
        <View className="px-4 mb-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-text-primary font-semibold text-lg">
              Vaša djeca
            </Text>
          </View>

          {MOCK_CHILDREN.map((child) => (
            <Card key={child.id} className="mb-3">
              <View className="flex-row items-center">
                {/* Avatar */}
                <View className="bg-primary-100 rounded-full w-12 h-12 items-center justify-center mr-3">
                  <Text className="text-primary-600 font-bold text-lg">
                    {child.firstName[0]}
                  </Text>
                </View>

                {/* Info */}
                <View className="flex-1">
                  <Text className="text-text-primary font-semibold text-base">
                    {child.firstName} {child.lastName}
                  </Text>
                  <Text className="text-text-secondary text-sm">
                    {child.stepen}. stepen • {child.mualim.firstName}
                  </Text>
                </View>

                {/* Progress */}
                <View className="items-end">
                  <Text className="text-primary-500 font-bold text-lg">
                    {child.progress.percentage}%
                  </Text>
                  <Text className="text-text-muted text-xs">napredak</Text>
                </View>
              </View>

              {/* Progress Bar */}
              <View className="mt-3 bg-gray-200 rounded-full h-2">
                <View
                  className="bg-primary-500 rounded-full h-2"
                  style={{ width: `${child.progress.percentage}%` }}
                />
              </View>
            </Card>
          ))}
        </View>

        {/* Bottom padding */}
        <View className="h-4" />
      </ScrollView>
    </SafeAreaView>
  );
}
