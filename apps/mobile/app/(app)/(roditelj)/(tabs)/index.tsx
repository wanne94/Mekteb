import React from "react";
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useParent, useParentChildren } from "@/lib/hooks/useParent";
import { useOdsustvaStats } from "@/lib/hooks/useOdsustva";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import {
  ChildCard,
  ChildCardCompact,
  ChildrenEmptyState,
} from "@/components/screens/ChildCard";

/**
 * RODITELJ Dashboard Screen
 *
 * Main screen for parents with:
 * - Welcome message with parent name
 * - Children list with progress
 * - Quick stats (total children, pending absences)
 * - Quick actions (report absence, send message)
 * - Pull-to-refresh
 */
export default function RoditeljDashboard() {
  const router = useRouter();
  const {
    data: parent,
    isLoading: parentLoading,
    refetch: refetchParent,
  } = useParent();
  const {
    data: children,
    isLoading: childrenLoading,
    refetch: refetchChildren,
  } = useParentChildren();
  const {
    data: odsustvaStats,
    isLoading: statsLoading,
    refetch: refetchStats,
  } = useOdsustvaStats();

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await Promise.all([refetchParent(), refetchChildren(), refetchStats()]);
    setRefreshing(false);
  }, [refetchParent, refetchChildren, refetchStats]);

  const isLoading = parentLoading || childrenLoading;

  if (isLoading && !refreshing) {
    return <LoadingScreen message="Ucitavanje..." />;
  }

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Dobro jutro";
    if (hour < 18) return "Dobar dan";
    return "Dobro vece";
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <ScrollView
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
        testID="roditelj-dashboard-scroll"
      >
        {/* Header */}
        <View className="px-4 pt-4 pb-6">
          <Text className="text-text-secondary text-base">{greeting()}</Text>
          <Text className="text-text-primary text-2xl font-bold">
            {parent?.firstName} {parent?.lastName}
          </Text>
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
                  {children?.length || 0}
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
                <Text className="text-text-primary font-bold text-xl">
                  {odsustvaStats?.pending || 0}
                </Text>
                <Text className="text-text-secondary text-sm">Na cekanju</Text>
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
              onPress={() => router.push("/(app)/(roditelj)/(tabs)/poruke/nova")}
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
              Vasa djeca
            </Text>
            {children && children.length > 0 && (
              <TouchableOpacity
                onPress={() => router.push("/(app)/(roditelj)/(tabs)/djeca")}
                activeOpacity={0.7}
              >
                <Text className="text-primary-500 font-medium">Vidi sve</Text>
              </TouchableOpacity>
            )}
          </View>

          {children && children.length > 0 ? (
            children.map((child) => (
              <ChildCard
                key={child.id}
                child={child}
                onPress={() =>
                  router.push(`/(app)/(roditelj)/(tabs)/djeca/${child.id}`)
                }
                testID={`child-card-${child.id}`}
              />
            ))
          ) : (
            <Card className="py-8">
              <ChildrenEmptyState />
            </Card>
          )}
        </View>

        {/* Bottom padding */}
        <View className="h-4" />
      </ScrollView>
    </SafeAreaView>
  );
}
