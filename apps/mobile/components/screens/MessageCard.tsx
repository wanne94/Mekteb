import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { MobileMessage } from "@/lib/types";

interface MessageCardProps {
  message: MobileMessage;
  onPress?: () => void;
}

/**
 * Format date for message display
 */
function formatMessageDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) {
    // Today - show time
    return date.toLocaleTimeString("bs-BA", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } else if (days === 1) {
    return "Jucer";
  } else if (days < 7) {
    return date.toLocaleDateString("bs-BA", { weekday: "short" });
  } else {
    return date.toLocaleDateString("bs-BA", {
      day: "numeric",
      month: "short",
    });
  }
}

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
 * MessageCard Component
 *
 * Displays a single message with:
 * - Sender avatar (initials or image)
 * - Sender name
 * - Subject
 * - Preview of content
 * - Date
 * - Read/unread indicator
 */
export function MessageCard({ message, onPress }: MessageCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <View
        className={`flex-row p-4 border-b border-border ${
          !message.read ? "bg-primary-50" : "bg-white"
        }`}
      >
        {/* Avatar */}
        <View
          className={`w-12 h-12 rounded-full items-center justify-center mr-3 ${
            !message.read ? "bg-primary-500" : "bg-surface"
          }`}
        >
          <Text
            className={`font-semibold ${
              !message.read ? "text-white" : "text-text-secondary"
            }`}
          >
            {getInitials(message.senderName)}
          </Text>
        </View>

        {/* Content */}
        <View className="flex-1">
          {/* Header Row */}
          <View className="flex-row items-center justify-between mb-1">
            <Text
              className={`font-semibold ${
                !message.read ? "text-text-primary" : "text-text-secondary"
              }`}
              numberOfLines={1}
            >
              {message.senderName}
            </Text>
            <Text className="text-text-secondary text-xs">
              {formatMessageDate(message.createdAt)}
            </Text>
          </View>

          {/* Subject */}
          <Text
            className={`text-base mb-1 ${
              !message.read
                ? "text-text-primary font-medium"
                : "text-text-secondary"
            }`}
            numberOfLines={1}
          >
            {message.subject}
          </Text>

          {/* Preview */}
          <Text className="text-text-secondary text-sm" numberOfLines={2}>
            {message.content}
          </Text>

          {/* Child Name (if applicable) */}
          {message.childName && (
            <View className="flex-row items-center mt-2">
              <Feather name="user" size={12} color="#64748b" />
              <Text className="text-text-secondary text-xs ml-1">
                {message.childName}
              </Text>
            </View>
          )}
        </View>

        {/* Unread Indicator */}
        {!message.read && (
          <View className="absolute right-4 top-4">
            <View className="w-2 h-2 rounded-full bg-primary-500" />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

/**
 * Compact version for dashboard
 */
export function MessageCardCompact({ message, onPress }: MessageCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <View
        className={`flex-row items-center py-3 px-4 ${
          !message.read ? "bg-primary-50" : "bg-white"
        } border-b border-border`}
      >
        {/* Icon */}
        <View className="mr-3">
          {!message.read ? (
            <Feather name="mail" size={24} color="#3b82f6" />
          ) : (
            <Feather name="mail" size={24} color="#94a3b8" />
          )}
        </View>

        {/* Content */}
        <View className="flex-1">
          <Text
            className={`text-base ${
              !message.read
                ? "text-text-primary font-medium"
                : "text-text-secondary"
            }`}
            numberOfLines={1}
          >
            {message.subject}
          </Text>
          <Text className="text-text-secondary text-sm" numberOfLines={1}>
            {message.senderName}
          </Text>
        </View>

        {/* Arrow */}
        <Feather name="chevron-right" size={20} color="#94a3b8" />
      </View>
    </TouchableOpacity>
  );
}

/**
 * Empty state for messages
 */
export function MessageEmptyState() {
  return (
    <View className="flex-1 items-center justify-center p-6">
      <View className="bg-surface rounded-full p-4 mb-4">
        <Feather name="inbox" size={48} color="#94a3b8" />
      </View>
      <Text className="text-text-primary text-xl font-bold text-center mb-2">
        Nema poruka
      </Text>
      <Text className="text-text-secondary text-center">
        Vase poruke ce se prikazati ovdje
      </Text>
    </View>
  );
}
