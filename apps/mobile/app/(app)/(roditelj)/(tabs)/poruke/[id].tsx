import React, { useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import {
  useParentMessage,
  useMarkParentMessageRead,
} from "@/lib/hooks/useParentMessages";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { LoadingScreen } from "@/components/shared/LoadingScreen";

/**
 * Format date for display
 */
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("bs-BA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Get initials from name
 */
function getInitials(name: string): string {
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
}

/**
 * Message Details Screen for RODITELJ
 *
 * Shows full message with:
 * - Sender info with avatar
 * - Subject
 * - Full content
 * - Timestamp
 * - Reply button
 */
export default function PorukaDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const messageId = parseInt(id, 10);

  const { data: message, isLoading, refetch } = useParentMessage(messageId);
  const markAsRead = useMarkParentMessageRead();

  const [refreshing, setRefreshing] = React.useState(false);

  // Mark message as read when opened
  useEffect(() => {
    if (message && !message.read) {
      markAsRead.mutate(messageId);
    }
  }, [message, messageId]);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  const handleReply = () => {
    // Navigate to nova poruka with mualim pre-selected
    // We need to extract mualim ID from message - for now just pass subject
    router.push({
      pathname: "/(app)/(roditelj)/(tabs)/poruke/nova",
      params: {
        subject: message?.subject,
      },
    });
  };

  if (isLoading && !refreshing) {
    return <LoadingScreen message="Ucitavanje poruke..." />;
  }

  if (!message) {
    return (
      <SafeAreaView className="flex-1 bg-background items-center justify-center">
        <Text className="text-text-secondary">Poruka nije pronadjena</Text>
        <Button onPress={() => router.back()} className="mt-4">
          Nazad
        </Button>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 border-b border-border bg-white">
        <TouchableOpacity
          onPress={() => router.back()}
          className="mr-3"
          testID="back-button"
        >
          <Feather name="arrow-left" size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text
          className="text-text-primary font-semibold text-lg flex-1"
          numberOfLines={1}
        >
          Poruka
        </Text>
      </View>

      <ScrollView
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
        testID="poruka-details-scroll"
      >
        <View className="p-4">
          <Card elevated>
            {/* Sender Info */}
            <View className="flex-row items-center mb-4 pb-4 border-b border-border">
              <View className="w-12 h-12 rounded-full bg-primary-100 items-center justify-center mr-3">
                <Text className="text-primary-600 font-semibold">
                  {getInitials(message.senderName)}
                </Text>
              </View>
              <View className="flex-1">
                <Text className="text-text-primary font-semibold">
                  {message.senderName}
                </Text>
                <Text className="text-text-secondary text-sm">
                  {formatDate(message.createdAt)}
                </Text>
              </View>
            </View>

            {/* Subject */}
            <Text className="text-text-primary font-bold text-lg mb-2">
              {message.subject}
            </Text>

            {/* Child info if applicable */}
            {message.childName && (
              <View className="flex-row items-center mb-4">
                <View className="bg-primary-50 rounded-full px-3 py-1 flex-row items-center">
                  <Feather name="user" size={14} color="#E5A800" />
                  <Text className="text-primary-600 text-sm ml-1">
                    {message.childName}
                  </Text>
                </View>
              </View>
            )}

            {/* Content */}
            <View className="bg-surface rounded-lg p-4">
              <Text className="text-text-primary leading-6">
                {message.content}
              </Text>
            </View>
          </Card>

          {/* Reply Button */}
          <View className="mt-4">
            <Button
              onPress={handleReply}
              variant="secondary"
              testID="reply-button"
            >
              <View className="flex-row items-center">
                <Feather name="corner-up-left" size={18} color="#E5A800" />
                <Text className="text-primary-500 font-medium ml-2">
                  Odgovori
                </Text>
              </View>
            </Button>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
