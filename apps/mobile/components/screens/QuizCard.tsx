import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { Quiz, QuizStatus } from "@/lib/hooks/useQuizzes";

interface QuizCardProps {
  quiz: Quiz;
  onPress?: () => void;
}

/**
 * Get badge variant based on quiz status
 */
function getStatusVariant(
  status: QuizStatus
): "primary" | "warning" | "success" | "default" {
  switch (status) {
    case "PENDING":
      return "primary";
    case "IN_PROGRESS":
      return "warning";
    case "COMPLETED":
      return "success";
    default:
      return "default";
  }
}

/**
 * Get status label in Bosnian
 */
function getStatusLabel(status: QuizStatus): string {
  switch (status) {
    case "PENDING":
      return "Novi";
    case "IN_PROGRESS":
      return "U toku";
    case "COMPLETED":
      return "Zavrsen";
    default:
      return status;
  }
}

/**
 * Format deadline date
 */
function formatDeadline(deadline: string): string {
  const date = new Date(deadline);
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  if (days < 0) {
    return "Isteklo";
  } else if (days === 0) {
    return "Danas";
  } else if (days === 1) {
    return "Sutra";
  } else if (days < 7) {
    return `Za ${days} dana`;
  } else {
    return date.toLocaleDateString("bs-BA", {
      day: "numeric",
      month: "short",
    });
  }
}

/**
 * QuizCard Component
 *
 * Displays a single quiz with:
 * - Title
 * - Status badge
 * - Question count
 * - Deadline (if exists)
 * - Score (if completed)
 */
export function QuizCard({ quiz, onPress }: QuizCardProps) {
  const isExpired =
    quiz.deadline && new Date(quiz.deadline) < new Date() && quiz.status !== "COMPLETED";

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card className="mb-3">
        <View className="flex-row items-start justify-between mb-2">
          {/* Title */}
          <View className="flex-1 pr-3">
            <Text
              className="text-text-primary font-semibold text-base mb-1"
              numberOfLines={2}
            >
              {quiz.title}
            </Text>
            {quiz.description && (
              <Text
                className="text-text-secondary text-sm mb-2"
                numberOfLines={2}
              >
                {quiz.description}
              </Text>
            )}
          </View>

          {/* Status Badge */}
          <Badge variant={isExpired ? "error" : getStatusVariant(quiz.status)}>
            {isExpired ? "Isteklo" : getStatusLabel(quiz.status)}
          </Badge>
        </View>

        {/* Info Row */}
        <View className="flex-row items-center flex-wrap gap-4 mt-2">
          {/* Question Count */}
          <View className="flex-row items-center">
            <Feather name="help-circle" size={14} color="#64748b" />
            <Text className="text-text-secondary text-sm ml-1">
              {quiz.questionsCount} pitanja
            </Text>
          </View>

          {/* Deadline */}
          {quiz.deadline && quiz.status !== "COMPLETED" && (
            <View className="flex-row items-center">
              <Feather
                name="clock"
                size={14}
                color={isExpired ? "#ef4444" : "#64748b"}
              />
              <Text
                className={`text-sm ml-1 ${
                  isExpired ? "text-error-500" : "text-text-secondary"
                }`}
              >
                {formatDeadline(quiz.deadline)}
              </Text>
            </View>
          )}

          {/* Score (if completed) */}
          {quiz.status === "COMPLETED" && quiz.score !== undefined && (
            <View className="flex-row items-center">
              <Feather
                name="award"
                size={14}
                color={quiz.score >= 70 ? "#10b981" : "#f59e0b"}
              />
              <Text
                className={`text-sm font-medium ml-1 ${
                  quiz.score >= 70 ? "text-success-600" : "text-warning-600"
                }`}
              >
                {quiz.score}%
              </Text>
            </View>
          )}
        </View>

        {/* Completed Date */}
        {quiz.completedAt && (
          <View className="mt-3 pt-3 border-t border-border flex-row items-center">
            <Feather name="check" size={14} color="#10b981" />
            <Text className="text-text-secondary text-xs ml-1">
              Rijeseno{" "}
              {new Date(quiz.completedAt).toLocaleDateString("bs-BA", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </Text>
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );
}

/**
 * Compact version for dashboard recent quizzes
 */
export function QuizCardCompact({ quiz, onPress }: QuizCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <View className="flex-row items-center py-3 px-4 bg-white border-b border-border">
        {/* Icon */}
        <View className="mr-3">
          {quiz.status === "COMPLETED" ? (
            <Feather name="check-square" size={24} color="#10b981" />
          ) : quiz.status === "IN_PROGRESS" ? (
            <Feather name="play-circle" size={24} color="#f59e0b" />
          ) : (
            <Feather name="square" size={24} color="#E5A800" />
          )}
        </View>

        {/* Content */}
        <View className="flex-1">
          <Text
            className="text-text-primary font-medium text-base"
            numberOfLines={1}
          >
            {quiz.title}
          </Text>
          <Text className="text-text-secondary text-sm">
            {quiz.questionsCount} pitanja
            {quiz.score !== undefined && ` - ${quiz.score}%`}
          </Text>
        </View>

        {/* Arrow */}
        <Feather name="chevron-right" size={20} color="#94a3b8" />
      </View>
    </TouchableOpacity>
  );
}
