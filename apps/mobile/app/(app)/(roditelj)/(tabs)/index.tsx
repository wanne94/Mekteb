import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { Card } from "@/components/ui/Card";
import { useParent, useParentChildren } from "@/lib/hooks/useParent";
import { useAuthStore } from "@/lib/store/authStore";

/**
 * RODITELJ Dashboard Screen
 *
 * Prikazuje podatke o roditelju i njegovoj djeci iz API-ja.
 */
export default function RoditeljDashboard() {
  const router = useRouter();
  const { logout } = useAuthStore();

  // Fetch data from API
  const {
    data: parentData,
    isLoading: parentLoading,
    refetch: refetchParent,
  } = useParent();
  const {
    data: childrenData,
    isLoading: childrenLoading,
    refetch: refetchChildren,
  } = useParentChildren();

  const isLoading = parentLoading || childrenLoading;
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await Promise.all([refetchParent(), refetchChildren()]);
    setRefreshing(false);
  }, [refetchParent, refetchChildren]);

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  // Greeting - always "Esselamu alejkum"
  const greeting = () => {
    return "Esselamu alejkum";
  };

  // Loading state
  if (isLoading && !refreshing) {
    return (
      <SafeAreaView className="flex-1 bg-background items-center justify-center">
        <ActivityIndicator size="large" color="#E5A800" />
        <Text className="text-text-secondary mt-4">Učitavanje...</Text>
      </SafeAreaView>
    );
  }

  // Get children array (ensure it's always an array)
  const children = childrenData || [];

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        testID="roditelj-dashboard-scroll"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View className="px-4 pt-4 pb-6">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-text-secondary text-base">{greeting()}</Text>
              <Text className="text-text-primary text-2xl font-bold">
                {parentData?.firstName || "Roditelj"} {parentData?.lastName || ""}
              </Text>
            </View>
            <TouchableOpacity
              onPress={handleLogout}
              className="bg-error-100 p-3 rounded-full"
              testID="logout-button"
            >
              <Feather name="log-out" size={20} color="#ef4444" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Stats */}
        <View className="px-4 mb-6">
          <View className="flex-row">
            {/* Children count */}
            <View className="flex-1 mr-2">
              <Card className="items-center py-4">
                <View className="bg-primary-100 rounded-full p-3 mb-2">
                  <Feather name="users" size={24} color="#E5A800" />
                </View>
                <Text className="text-text-primary font-bold text-xl">
                  {children.length}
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
              onPress={() => router.push("/(app)/(roditelj)/(tabs)/odsustva/novo")}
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
              onPress={() => router.push("/(app)/(roditelj)/(tabs)/poruke")}
              activeOpacity={0.7}
              testID="quick-action-poruka"
            >
              <Card className="items-center py-4">
                <View className="bg-primary-100 rounded-full p-3 mb-2">
                  <Feather name="send" size={20} color="#E5A800" />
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

          {children.length === 0 ? (
            <Card className="items-center py-6">
              <Feather name="users" size={40} color="#94a3b8" />
              <Text className="text-text-secondary mt-3 text-center">
                Nema povezane djece
              </Text>
            </Card>
          ) : (
            children.map((child) => (
              <TouchableOpacity
                key={child.id}
                onPress={() => router.push(`/(app)/(roditelj)/(tabs)/djeca/${child.id}`)}
                activeOpacity={0.7}
              >
                <Card className="mb-3">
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
                        {child.stepen}. stepen • {child.mualim?.firstName} {child.mualim?.lastName}
                      </Text>
                    </View>

                    {/* Progress */}
                    <View className="items-end">
                      <Text className="text-primary-500 font-bold text-lg">
                        {child.progress?.percentage ?? 0}%
                      </Text>
                      <Text className="text-text-muted text-xs">napredak</Text>
                    </View>
                  </View>

                  {/* Progress Bar */}
                  <View className="mt-3 bg-gray-200 rounded-full h-2">
                    <View
                      className="bg-primary-500 rounded-full h-2"
                      style={{ width: `${child.progress?.percentage ?? 0}%` }}
                    />
                  </View>
                </Card>
              </TouchableOpacity>
            ))
          )}
        </View>

        {/* Bottom padding */}
        <View className="h-4" />
      </ScrollView>
    </SafeAreaView>
  );
}
