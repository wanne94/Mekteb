import React from "react";
import { View, Text, FlatList, RefreshControl, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useMessages, useMarkAllMessagesRead } from "@/lib/hooks";
import { MessageCard, MessageEmptyState } from "@/components/screens/MessageCard";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import { Button } from "@/components/ui/Button";

/**
 * Poruke List Screen
 *
 * Displays:
 * - Unread count header
 * - List of messages
 * - Pull-to-refresh
 * - Mark all as read action
 */
export default function PorukeScreen() {
  const router = useRouter();

  // Fetch messages
  const { data: messagesData, isLoading, refetch, isRefetching } = useMessages();

  // Mark all read mutation
  const markAllRead = useMarkAllMessagesRead();

  // Handle message press
  const handleMessagePress = (messageId: number) => {
    router.push(`/(app)/(tabs)/poruke/${messageId}`);
  };

  // Handle new message
  const handleNewMessage = () => {
    router.push("/(app)/(tabs)/poruke/nova");
  };

  // Handle mark all as read
  const handleMarkAllRead = async () => {
    try {
      await markAllRead.mutateAsync();
    } catch (error) {
      console.error("Failed to mark all as read:", error);
    }
  };

  // Loading state
  if (isLoading && !messagesData) {
    return <LoadingScreen message="Ucitavanje poruka..." />;
  }

  const messages = messagesData?.data || [];
  const unreadCount = messagesData?.unreadCount || 0;

  return (
    <SafeAreaView className="flex-1 bg-background-light" edges={["top"]}>
      {/* Header */}
      <View className="px-4 pt-4 pb-2 bg-white border-b border-border">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-text-primary text-2xl font-bold">Poruke</Text>
            {unreadCount > 0 && (
              <Text className="text-text-secondary text-base">
                {unreadCount} neprocitanih
              </Text>
            )}
          </View>

          {/* Mark all as read button */}
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onPress={handleMarkAllRead}
              isLoading={markAllRead.isPending}
            >
              Oznaci sve
            </Button>
          )}
        </View>
      </View>

      {/* Messages List */}
      {messages.length === 0 ? (
        <MessageEmptyState />
      ) : (
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <MessageCard
              message={item}
              onPress={() => handleMessagePress(item.id)}
            />
          )}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={refetch}
              tintColor="#E5A800"
            />
          }
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Floating Action Button - New Message */}
      <TouchableOpacity
        onPress={handleNewMessage}
        className="absolute bottom-6 right-6 w-14 h-14 bg-primary rounded-full items-center justify-center shadow-lg"
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,
          elevation: 5,
        }}
        testID="fab-new-message"
      >
        <Feather name="edit" size={24} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
