import React, { useState, useMemo } from "react";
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
import { useOdsustva, useDeleteOdsustvo } from "@/lib/hooks/useOdsustva";
import { OdsustvoStatus } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import {
  OdsustvoCard,
  OdsustvoEmptyState,
} from "@/components/screens/OdsustvoCard";

type FilterType = "all" | OdsustvoStatus;

/**
 * Odsustva (Absences) List Screen
 *
 * Shows list of reported absences with:
 * - Filter by status (All, Pending, Approved, Rejected)
 * - Pull-to-refresh
 * - Delete pending absences
 * - FAB to create new absence
 */
export default function OdsustvaListScreen() {
  const router = useRouter();
  const { data: odsustvaData, isLoading, refetch } = useOdsustva();
  const deleteOdsustvo = useDeleteOdsustvo();
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<FilterType>("all");

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  // Filter odsustva by status
  const filteredOdsustva = useMemo(() => {
    if (!odsustvaData?.data) return [];

    if (filter === "all") {
      return odsustvaData.data;
    }

    return odsustvaData.data.filter((o) => o.status === filter);
  }, [odsustvaData, filter]);

  const handleDelete = async (id: number) => {
    try {
      await deleteOdsustvo.mutateAsync(id);
    } catch (error) {
      console.error("Error deleting odsustvo:", error);
    }
  };

  if (isLoading && !refreshing) {
    return <LoadingScreen message="Ucitavanje odsustva..." />;
  }

  const filters: { key: FilterType; label: string }[] = [
    { key: "all", label: "Svi" },
    { key: "PENDING", label: "Na cekanju" },
    { key: "APPROVED", label: "Odobreno" },
    { key: "REJECTED", label: "Odbijeno" },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      {/* Header */}
      <View className="px-4 pt-4 pb-2">
        <Text className="text-text-primary text-2xl font-bold">Odsustva</Text>
        <Text className="text-text-secondary">
          {odsustvaData?.data?.length || 0} ukupno
        </Text>
      </View>

      {/* Stats Row */}
      <View className="flex-row px-4 py-3">
        <View className="flex-1 items-center">
          <Text className="text-warning-500 font-bold text-lg">
            {odsustvaData?.pending || 0}
          </Text>
          <Text className="text-text-secondary text-xs">Na cekanju</Text>
        </View>
        <View className="flex-1 items-center">
          <Text className="text-success-500 font-bold text-lg">
            {odsustvaData?.approved || 0}
          </Text>
          <Text className="text-text-secondary text-xs">Odobreno</Text>
        </View>
        <View className="flex-1 items-center">
          <Text className="text-error-500 font-bold text-lg">
            {odsustvaData?.rejected || 0}
          </Text>
          <Text className="text-text-secondary text-xs">Odbijeno</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View className="px-4 py-2">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          {filters.map((f) => (
            <TouchableOpacity
              key={f.key}
              className={`px-4 py-2 rounded-full ${
                filter === f.key
                  ? "bg-primary-500"
                  : "bg-surface border border-border"
              }`}
              onPress={() => setFilter(f.key)}
              testID={`filter-${f.key}`}
            >
              <Text
                className={`font-medium ${
                  filter === f.key ? "text-white" : "text-text-secondary"
                }`}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Odsustva List */}
      <ScrollView
        className="flex-1 px-4"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
        testID="odsustva-list-scroll"
      >
        {filteredOdsustva.length > 0 ? (
          <>
            {filteredOdsustva.map((odsustvo) => (
              <OdsustvoCard
                key={odsustvo.id}
                odsustvo={odsustvo}
                onDelete={handleDelete}
                isDeleting={deleteOdsustvo.isPending}
                testID={`odsustvo-card-${odsustvo.id}`}
              />
            ))}
            {/* Bottom padding for FAB */}
            <View className="h-20" />
          </>
        ) : (
          <OdsustvoEmptyState />
        )}
      </ScrollView>

      {/* FAB - Create New Odsustvo */}
      <TouchableOpacity
        className="absolute bottom-6 right-6 bg-primary-500 w-14 h-14 rounded-full items-center justify-center shadow-lg"
        onPress={() => router.push("/(app)/(roditelj)/(tabs)/odsustva/novo")}
        activeOpacity={0.8}
        testID="fab-novo-odsustvo"
      >
        <Feather name="plus" size={24} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
