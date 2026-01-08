import React, { useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useMessage, useMarkMessageRead } from "@/lib/hooks";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { LoadingScreen } from "@/components/shared/LoadingScreen";

/**
 * Get initials from sender name
 */
function getInitials(name: string): string {
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
}

/**
 * Format full date for message detail
 */
function formatFullDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("bs-BA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Message Detail Screen
 *
 * Displays:
 * - Sender info with avatar
 * - Subject
 * - Full message content
 * - Date
 */
export default function MessageDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const messageId = parseInt(id, 10);

  // Fetch message details
  const { data: message, isLoading } = useMessage(messageId);

  // Mark as read mutation
  const markAsRead = useMarkMessageRead();

  // Mark as read on view
  useEffect(() => {
    if (message && !message.read) {
      markAsRead.mutate(messageId);
    }
  }, [message?.read, messageId]);

  // Loading state
  if (isLoading && !message) {
    return <LoadingScreen message="Ucitavanje poruke..." />;
  }

  // Not found state
  if (!message) {
    return (
      <SafeAreaView className="flex-1 bg-background-light">
        <View className="flex-1 items-center justify-center p-6">
          <Feather name="alert-circle" size={48} color="#94a3b8" />
          <Text className="text-text-primary text-xl font-bold text-center mt-4">
            Poruka nije pronadjena
          </Text>
          <Button className="mt-4" onPress={() => router.back()}>
            Nazad na listu
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background-light" edges={["top"]}>
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 bg-white border-b border-border">
        <TouchableOpacity
          onPress={() => router.back()}
          className="p-2 -ml-2 mr-2"
        >
          <Feather name="arrow-left" size={24} color="#1e293b" />
        </TouchableOpacity>
        <View className="flex-1">
          <Text
            className="text-text-primary font-semibold text-lg"
            numberOfLines={1}
          >
            Poruka
          </Text>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16 }}
      >
        {/* Sender Card */}
        <Card className="mb-4">
          <View className="flex-row items-center">
            {/* Avatar */}
            <View className="w-12 h-12 rounded-full bg-primary-500 items-center justify-center mr-3">
              <Text className="text-white font-semibold text-lg">
                {getInitials(message.senderName)}
              </Text>
            </View>

            {/* Sender Info */}
            <View className="flex-1">
              <Text className="text-text-primary font-semibold text-base">
                {message.senderName}
              </Text>
              <Text className="text-text-secondary text-sm">
                {formatFullDate(message.createdAt)}
              </Text>
            </View>
          </View>
        </Card>

        {/* Subject */}
        <Text className="text-text-primary text-xl font-bold mb-4">
          {message.subject}
        </Text>

        {/* Child Name (if applicable) */}
        {message.childName && (
          <View className="flex-row items-center mb-4 p-3 bg-primary-50 rounded-lg">
            <Feather name="user" size={16} color="#3b82f6" />
            <Text className="text-primary-700 ml-2">
              U vezi sa: {message.childName}
            </Text>
          </View>
        )}

        {/* Message Content */}
        <Card>
          <Text className="text-text-primary text-base leading-7">
            {message.content}
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
