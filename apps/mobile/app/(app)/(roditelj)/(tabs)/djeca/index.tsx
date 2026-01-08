import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useParentChildren } from "@/lib/hooks/useParent";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import { ChildCard, ChildrenEmptyState } from "@/components/screens/ChildCard";
import { ChildSummary } from "@/lib/types";

/**
 * Djeca (Children) List Screen
 *
 * Shows list of parent's children with:
 * - Search functionality
 * - Sort by stepen
 * - Pull-to-refresh
 */
export default function DjecaListScreen() {
  const router = useRouter();
  const { data: children, isLoading, refetch } = useParentChildren();
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  // Filter and sort children
  const filteredChildren = useMemo(() => {
    if (!children) return [];

    let result = [...children];

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (child) =>
          child.firstName.toLowerCase().includes(query) ||
          child.lastName.toLowerCase().includes(query)
      );
    }

    // Sort by stepen (ascending)
    result.sort((a, b) => a.stepen - b.stepen);

    return result;
  }, [children, searchQuery]);

  if (isLoading && !refreshing) {
    return <LoadingScreen message="Ucitavanje djece..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      {/* Header */}
      <View className="px-4 pt-4 pb-2">
        <Text className="text-text-primary text-2xl font-bold">Djeca</Text>
        <Text className="text-text-secondary">
          {children?.length || 0} djece ukupno
        </Text>
      </View>

      {/* Search */}
      <View className="px-4 py-3">
        <View className="flex-row items-center bg-white rounded-lg border border-border px-3 py-2">
          <Feather name="search" size={20} color="#94a3b8" />
          <TextInput
            className="flex-1 ml-2 text-text-primary"
            placeholder="Pretrazi djecu..."
            placeholderTextColor="#94a3b8"
            value={searchQuery}
            onChangeText={setSearchQuery}
            testID="djeca-search-input"
          />
          {searchQuery.length > 0 && (
            <Feather
              name="x"
              size={20}
              color="#94a3b8"
              onPress={() => setSearchQuery("")}
            />
          )}
        </View>
      </View>

      {/* Children List */}
      <ScrollView
        className="flex-1 px-4"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
        testID="djeca-list-scroll"
      >
        {filteredChildren.length > 0 ? (
          <>
            {filteredChildren.map((child) => (
              <ChildCard
                key={child.id}
                child={child}
                onPress={() =>
                  router.push(`/(app)/(roditelj)/(tabs)/djeca/${child.id}`)
                }
                testID={`child-card-${child.id}`}
              />
            ))}
            {/* Bottom padding */}
            <View className="h-4" />
          </>
        ) : searchQuery.trim() ? (
          <View className="flex-1 items-center justify-center py-12">
            <View className="bg-surface rounded-full p-4 mb-4">
              <Feather name="search" size={48} color="#94a3b8" />
            </View>
            <Text className="text-text-primary text-lg font-semibold text-center mb-2">
              Nema rezultata
            </Text>
            <Text className="text-text-secondary text-center">
              Nijedna djeca ne odgovaraju pretrazi "{searchQuery}"
            </Text>
          </View>
        ) : (
          <ChildrenEmptyState />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
