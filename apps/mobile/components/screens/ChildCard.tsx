import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ChildSummary } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import { Badge } from "@/components/ui/Badge";
import { getStepenLabel } from "@/lib/constants";
import { formatDateShort } from "@/lib/utils/helpers";

interface ChildCardProps {
  child: ChildSummary;
  onPress?: () => void;
  testID?: string;
}

/**
 * Get initials from name
 */
function getInitials(firstName: string, lastName: string): string {
  return `${firstName[0] || ""}${lastName[0] || ""}`.toUpperCase();
}

/**
 * Get color class based on progress percentage
 */
function getProgressColor(percentage: number): string {
  if (percentage >= 80) return "bg-success-500";
  if (percentage >= 50) return "bg-primary-500";
  if (percentage >= 25) return "bg-warning-500";
  return "bg-error-500";
}

/**
 * Format last activity date
 */
function formatLastActivity(dateString?: string): string {
  if (!dateString) return "Nema aktivnosti";

  const date = new Date(dateString);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return "Danas";
  if (days === 1) return "Jucer";
  if (days < 7) return `Prije ${days} dana`;
  return formatDateShort(date);
}

/**
 * ChildCard Component
 *
 * Displays child information with:
 * - Avatar with initials or profile image
 * - Name and stepen
 * - Progress bar
 * - Last activity
 * - Mualim name
 */
export function ChildCard({ child, onPress, testID }: ChildCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      testID={testID}
    >
      <Card elevated className="mb-3">
        <View className="flex-row items-center">
          {/* Avatar */}
          <View className="mr-4">
            {child.profileImage ? (
              <Image
                source={{ uri: child.profileImage }}
                className="w-14 h-14 rounded-full"
              />
            ) : (
              <View className="w-14 h-14 rounded-full bg-primary-100 items-center justify-center">
                <Text className="text-primary-600 font-bold text-lg">
                  {getInitials(child.firstName, child.lastName)}
                </Text>
              </View>
            )}
          </View>

          {/* Content */}
          <View className="flex-1">
            {/* Name and Stepen */}
            <View className="flex-row items-center justify-between mb-1">
              <Text className="text-text-primary font-semibold text-lg">
                {child.firstName} {child.lastName}
              </Text>
              <Badge variant="primary">
                {getStepenLabel(child.stepen)}
              </Badge>
            </View>

            {/* Progress Bar */}
            <View className="mb-2">
              <View className="flex-row items-center justify-between mb-1">
                <Text className="text-text-secondary text-sm">Napredak</Text>
                <Text className="text-text-primary font-medium text-sm">
                  {child.progressPercentage}%
                </Text>
              </View>
              <Progress
                value={child.progressPercentage}
                color={getProgressColor(child.progressPercentage)}
              />
            </View>

            {/* Footer info */}
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Feather name="user" size={12} color="#64748b" />
                <Text className="text-text-secondary text-xs ml-1">
                  {child.mualimName}
                </Text>
              </View>
              <View className="flex-row items-center">
                <Feather name="clock" size={12} color="#64748b" />
                <Text className="text-text-secondary text-xs ml-1">
                  {formatLastActivity(child.lastActivity)}
                </Text>
              </View>
            </View>
          </View>

          {/* Arrow */}
          <View className="ml-2">
            <Feather name="chevron-right" size={20} color="#94a3b8" />
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

/**
 * Compact version for dashboard
 */
export function ChildCardCompact({ child, onPress, testID }: ChildCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      testID={testID}
    >
      <View className="flex-row items-center py-3 px-4 bg-white border-b border-border">
        {/* Avatar */}
        {child.profileImage ? (
          <Image
            source={{ uri: child.profileImage }}
            className="w-10 h-10 rounded-full mr-3"
          />
        ) : (
          <View className="w-10 h-10 rounded-full bg-primary-100 items-center justify-center mr-3">
            <Text className="text-primary-600 font-semibold">
              {getInitials(child.firstName, child.lastName)}
            </Text>
          </View>
        )}

        {/* Content */}
        <View className="flex-1">
          <Text className="text-text-primary font-medium">
            {child.firstName} {child.lastName}
          </Text>
          <Text className="text-text-secondary text-sm">
            {getStepenLabel(child.stepen)} - {child.progressPercentage}%
          </Text>
        </View>

        {/* Arrow */}
        <Feather name="chevron-right" size={20} color="#94a3b8" />
      </View>
    </TouchableOpacity>
  );
}

/**
 * Empty state for children list
 */
export function ChildrenEmptyState() {
  return (
    <View className="flex-1 items-center justify-center p-6">
      <View className="bg-surface rounded-full p-4 mb-4">
        <Feather name="users" size={48} color="#94a3b8" />
      </View>
      <Text className="text-text-primary text-xl font-bold text-center mb-2">
        Nema djece
      </Text>
      <Text className="text-text-secondary text-center">
        Vasa djeca ce se prikazati ovdje
      </Text>
    </View>
  );
}
