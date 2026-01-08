import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Card } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import {
  getStepenLabel,
  STEPEN_NAMES_DETAILED,
  getTotalItemsForStepen,
} from "@/lib/constants";

interface StepenProgress {
  stepen: 1 | 2 | 3 | 4 | 5;
  completed: number;
  total: number;
  percentage: number;
  isActive?: boolean;
}

interface ProgressByStepenProps {
  progressData: StepenProgress[];
  onStepenPress?: (stepen: number) => void;
}

/**
 * Get color based on stepen number
 */
function getStepenColor(stepen: number): string {
  switch (stepen) {
    case 1:
      return "bg-blue-500";
    case 2:
      return "bg-green-500";
    case 3:
      return "bg-purple-500";
    case 4:
      return "bg-orange-500";
    case 5:
      return "bg-red-500";
    default:
      return "bg-primary-500";
  }
}

/**
 * Get icon based on stepen number
 */
function getStepenIcon(
  stepen: number
): "book" | "book-open" | "award" | "star" | "sun" {
  switch (stepen) {
    case 1:
      return "book";
    case 2:
      return "book-open";
    case 3:
      return "award";
    case 4:
      return "star";
    case 5:
      return "sun";
    default:
      return "book";
  }
}

/**
 * Single Progress Card for a Stepen
 */
function StepenProgressCard({
  data,
  onPress,
}: {
  data: StepenProgress;
  onPress?: () => void;
}) {
  const isCompleted = data.percentage >= 100;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card
        className={`w-40 mr-3 ${
          data.isActive ? "border-2 border-primary-500" : ""
        }`}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between mb-3">
          <View
            className={`${getStepenColor(data.stepen)} rounded-full p-2`}
          >
            <Feather name={getStepenIcon(data.stepen)} size={16} color="white" />
          </View>
          {isCompleted && (
            <View className="bg-success-100 rounded-full p-1">
              <Feather name="check" size={12} color="#10b981" />
            </View>
          )}
        </View>

        {/* Stepen Label */}
        <Text className="text-text-primary font-semibold text-sm mb-1">
          {getStepenLabel(data.stepen)}
        </Text>

        {/* Progress Info */}
        <Text className="text-text-secondary text-xs mb-2">
          {data.completed}/{data.total} lekcija
        </Text>

        {/* Progress Bar */}
        <Progress
          value={data.percentage}
          color={isCompleted ? "bg-success-500" : getStepenColor(data.stepen)}
        />

        {/* Percentage */}
        <Text
          className={`text-xs font-medium mt-1 ${
            isCompleted ? "text-success-600" : "text-text-secondary"
          }`}
        >
          {data.percentage}%
        </Text>
      </Card>
    </TouchableOpacity>
  );
}

/**
 * ProgressByStepen Component
 *
 * Horizontal scrollable progress cards showing progress for each stepen (1-5)
 */
export function ProgressByStepen({
  progressData,
  onStepenPress,
}: ProgressByStepenProps) {
  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 4 }}
      >
        {progressData.map((data) => (
          <StepenProgressCard
            key={data.stepen}
            data={data}
            onPress={() => onStepenPress?.(data.stepen)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

/**
 * Current Stepen Progress Card (larger, for dashboard)
 */
interface CurrentStepenCardProps {
  stepen: 1 | 2 | 3 | 4 | 5;
  completed: number;
  total: number;
  onPress?: () => void;
}

export function CurrentStepenCard({
  stepen,
  completed,
  total,
  onPress,
}: CurrentStepenCardProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  const isCompleted = percentage >= 100;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card elevated className="mb-4">
        {/* Header */}
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center">
            <View className={`${getStepenColor(stepen)} rounded-full p-3 mr-3`}>
              <Feather name={getStepenIcon(stepen)} size={24} color="white" />
            </View>
            <View>
              <Text className="text-text-secondary text-sm">
                Trenutni stepen
              </Text>
              <Text className="text-text-primary font-bold text-lg">
                {STEPEN_NAMES_DETAILED[stepen]}
              </Text>
            </View>
          </View>
          {isCompleted && (
            <View className="bg-success-100 rounded-full px-3 py-1 flex-row items-center">
              <Feather name="award" size={16} color="#10b981" />
              <Text className="text-success-700 font-medium text-sm ml-1">
                Zavrsen
              </Text>
            </View>
          )}
        </View>

        {/* Progress Section */}
        <View className="mb-2">
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-text-secondary text-sm">Napredak</Text>
            <Text className="text-text-primary font-semibold">
              {completed}/{total}
            </Text>
          </View>
          <Progress
            value={percentage}
            color={isCompleted ? "bg-success-500" : getStepenColor(stepen)}
            className="h-3"
          />
        </View>

        {/* Percentage and CTA */}
        <View className="flex-row items-center justify-between mt-3">
          <Text
            className={`font-bold text-lg ${
              isCompleted ? "text-success-600" : "text-primary-500"
            }`}
          >
            {percentage}%
          </Text>
          <View className="flex-row items-center">
            <Text className="text-primary-500 font-medium text-sm mr-1">
              {isCompleted ? "Pregledaj" : "Nastavi"}
            </Text>
            <Feather name="arrow-right" size={16} color="#3b82f6" />
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

/**
 * Helper to create progress data from API response
 */
export function createProgressData(
  progressByStepen: Record<number, Record<string, boolean>>,
  currentStepen: 1 | 2 | 3 | 4 | 5
): StepenProgress[] {
  return [1, 2, 3, 4, 5].map((stepen) => {
    const progress = progressByStepen[stepen] || {};
    const completed = Object.values(progress).filter(Boolean).length;
    const total = getTotalItemsForStepen(stepen as 1 | 2 | 3 | 4 | 5);
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      stepen: stepen as 1 | 2 | 3 | 4 | 5,
      completed,
      total,
      percentage,
      isActive: stepen === currentStepen,
    };
  });
}
