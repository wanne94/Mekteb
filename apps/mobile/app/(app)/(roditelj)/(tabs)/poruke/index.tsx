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
import { useParentMessages } from "@/lib/hooks/useParentMessages";
import { useParentChildren } from "@/lib/hooks/useParent";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import { MessageCard, MessageEmptyState } from "@/components/screens/MessageCard";

/**
 * Poruke (Messages) List Screen for RODITELJ
 *
 * Shows list of messages with:
 * - Filter by child
 * - Pull-to-refresh
 * - FAB to create new message
 */
export default function PorukeListScreen() {
  const router = useRouter();
  const { data: children } = useParentChildren();
  const [selectedChildId, setSelectedChildId] = useState<number | undefined>(
    undefined
  );
  const {
    data: messagesData,
    isLoading,
    refetch,
  } = useParentMessages(selectedChildId);
  const [refreshing, setRefreshing] = useState(false);
  const [showChildFilter, setShowChildFilter] = useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  const selectedChild = children?.find((c) => c.id === selectedChildId);

  if (isLoading && !refreshing) {
    return <LoadingScreen message="Ucitavanje poruka..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      {/* Header */}
      <View className="px-4 pt-4 pb-2">
        <Text className="text-text-primary text-2xl font-bold">Poruke</Text>
        <Text className="text-text-secondary">
          {messagesData?.unreadCount || 0} neprocitanih
        </Text>
      </View>

      {/* Child Filter */}
      {children && children.length > 1 && (
        <View className="px-4 py-2">
          <TouchableOpacity
            className="bg-white border border-border rounded-lg px-4 py-3 flex-row items-center justify-between"
            onPress={() => setShowChildFilter(!showChildFilter)}
            testID="child-filter"
          >
            <View className="flex-row items-center">
              <Feather name="filter" size={18} color="#64748b" />
              <Text className="text-text-primary ml-2">
                {selectedChild
                  ? `${selectedChild.firstName} ${selectedChild.lastName}`
                  : "Sve poruke"}
              </Text>
            </View>
            <Feather
              name={showChildFilter ? "chevron-up" : "chevron-down"}
              size={20}
              color="#64748b"
            />
          </TouchableOpacity>

          {/* Filter Options */}
          {showChildFilter && (
            <View className="bg-white border border-border rounded-lg mt-2 overflow-hidden">
              <TouchableOpacity
                className={`py-3 px-4 border-b border-border ${
                  !selectedChildId ? "bg-primary-50" : ""
                }`}
                onPress={() => {
                  setSelectedChildId(undefined);
                  setShowChildFilter(false);
                }}
                testID="filter-all"
              >
                <Text
                  className={
                    !selectedChildId
                      ? "text-primary-600 font-medium"
                      : "text-text-primary"
                  }
                >
                  Sve poruke
                </Text>
              </TouchableOpacity>
              {children.map((child) => (
                <TouchableOpacity
                  key={child.id}
                  className={`py-3 px-4 border-b border-border ${
                    selectedChildId === child.id ? "bg-primary-50" : ""
                  }`}
                  onPress={() => {
                    setSelectedChildId(child.id);
                    setShowChildFilter(false);
                  }}
                  testID={`filter-child-${child.id}`}
                >
                  <Text
                    className={
                      selectedChildId === child.id
                        ? "text-primary-600 font-medium"
                        : "text-text-primary"
                    }
                  >
                    {child.firstName} {child.lastName}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      )}

      {/* Messages List */}
      <ScrollView
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
        testID="poruke-list-scroll"
      >
        {messagesData?.data && messagesData.data.length > 0 ? (
          <>
            {messagesData.data.map((message) => (
              <MessageCard
                key={message.id}
                message={message}
                onPress={() =>
                  router.push(`/(app)/(roditelj)/(tabs)/poruke/${message.id}`)
                }
              />
            ))}
            {/* Bottom padding for FAB */}
            <View className="h-20" />
          </>
        ) : (
          <MessageEmptyState />
        )}
      </ScrollView>

      {/* FAB - Create New Message */}
      <TouchableOpacity
        className="absolute bottom-6 right-6 bg-primary-500 w-14 h-14 rounded-full items-center justify-center shadow-lg"
        onPress={() => router.push("/(app)/(roditelj)/(tabs)/poruke/nova")}
        activeOpacity={0.8}
        testID="fab-nova-poruka"
      >
        <Feather name="edit-2" size={24} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
