import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { MobileLesson } from "@/lib/types";
import { getStepenLabel } from "@/lib/constants";

interface LessonCardProps {
  lesson: MobileLesson;
  onPress?: () => void;
}

/**
 * LessonCard Component
 *
 * Displays a single lesson with:
 * - Title
 * - Stepen badge
 * - Completion status icon
 * - Progress indicator (optional)
 */
export function LessonCard({ lesson, onPress }: LessonCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card className="mb-3">
        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-3">
            {/* Stepen Badge */}
            <Badge variant="primary" className="self-start mb-2">
              {getStepenLabel(lesson.stepen)}
            </Badge>

            {/* Title */}
            <Text
              className="text-text-primary font-semibold text-base mb-1"
              numberOfLines={2}
            >
              {lesson.title}
            </Text>

            {/* Lesson Order */}
            <Text className="text-text-secondary text-sm">
              Lekcija {lesson.orderIndex}
            </Text>
          </View>

          {/* Completion Status */}
          <View className="items-center justify-center">
            {lesson.isCompleted ? (
              <View className="bg-success-100 rounded-full p-2">
                <Feather name="check" size={20} color="#10b981" />
              </View>
            ) : (
              <View className="bg-surface rounded-full p-2">
                <Feather name="circle" size={20} color="#94a3b8" />
              </View>
            )}
          </View>
        </View>

        {/* Progress Bar (shown if lesson is not completed) */}
        {!lesson.isCompleted && (
          <View className="mt-3">
            <Progress value={0} className="h-1" />
          </View>
        )}

        {/* Completed Date */}
        {lesson.isCompleted && lesson.completedAt && (
          <View className="mt-3 flex-row items-center">
            <Feather name="check-circle" size={14} color="#10b981" />
            <Text className="text-success-600 text-xs ml-1">
              Zavrseno{" "}
              {new Date(lesson.completedAt).toLocaleDateString("bs-BA", {
                day: "numeric",
                month: "short",
              })}
            </Text>
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );
}

/**
 * Compact version of LessonCard for lists
 */
export function LessonCardCompact({ lesson, onPress }: LessonCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <View className="flex-row items-center py-3 px-4 bg-white border-b border-border">
        {/* Status Icon */}
        <View className="mr-3">
          {lesson.isCompleted ? (
            <Feather name="check-circle" size={24} color="#10b981" />
          ) : (
            <Feather name="circle" size={24} color="#cbd5e1" />
          )}
        </View>

        {/* Content */}
        <View className="flex-1">
          <Text
            className="text-text-primary font-medium text-base"
            numberOfLines={1}
          >
            {lesson.title}
          </Text>
          <Text className="text-text-secondary text-sm">
            Lekcija {lesson.orderIndex}
          </Text>
        </View>

        {/* Arrow */}
        <Feather name="chevron-right" size={20} color="#94a3b8" />
      </View>
    </TouchableOpacity>
  );
}
