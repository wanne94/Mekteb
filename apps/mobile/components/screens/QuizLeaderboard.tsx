import React from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useQuizLeaderboard, LeaderboardEntry } from "@/lib/hooks";
import { Card } from "@/components/ui/Card";

/**
 * Medal icon for top 3 positions
 */
function MedalIcon({ rank }: { rank: number }) {
  if (rank === 1) {
    return (
      <View className="w-8 h-8 rounded-full bg-yellow-400 items-center justify-center">
        <Text className="text-white font-bold">1</Text>
      </View>
    );
  }
  if (rank === 2) {
    return (
      <View className="w-8 h-8 rounded-full bg-gray-400 items-center justify-center">
        <Text className="text-white font-bold">2</Text>
      </View>
    );
  }
  if (rank === 3) {
    return (
      <View className="w-8 h-8 rounded-full bg-amber-700 items-center justify-center">
        <Text className="text-white font-bold">3</Text>
      </View>
    );
  }
  return (
    <View className="w-8 h-8 rounded-full bg-gray-200 items-center justify-center">
      <Text className="text-gray-600 font-medium text-sm">{rank}</Text>
    </View>
  );
}

/**
 * Leaderboard Entry Row
 */
function LeaderboardRow({
  entry,
  isFirst,
  isLast,
}: {
  entry: LeaderboardEntry;
  isFirst: boolean;
  isLast: boolean;
}) {
  return (
    <View
      className={`flex-row items-center py-3 px-4 ${
        entry.isCurrentUser ? "bg-primary-50" : ""
      } ${!isLast ? "border-b border-border" : ""}`}
    >
      {/* Rank */}
      <MedalIcon rank={entry.rank} />

      {/* Name */}
      <View className="flex-1 ml-3">
        <Text
          className={`font-medium ${
            entry.isCurrentUser ? "text-primary-600" : "text-text-primary"
          }`}
        >
          {entry.studentName}
          {entry.isCurrentUser && " (Ti)"}
        </Text>
      </View>

      {/* Score */}
      <View className="items-end">
        <Text className="text-text-primary font-semibold">
          {entry.totalScore}/{entry.maxScore}
        </Text>
        <Text className="text-text-secondary text-xs">{entry.percentage}%</Text>
      </View>
    </View>
  );
}

/**
 * Props for QuizLeaderboard component
 */
interface QuizLeaderboardProps {
  quizId: string;
  showTitle?: boolean;
  maxEntries?: number;
}

/**
 * QuizLeaderboard Component
 *
 * Displays quiz leaderboard with:
 * - Top participants with scores
 * - Medal icons for top 3
 * - Highlight current user
 * - Total participants count
 */
export function QuizLeaderboard({
  quizId,
  showTitle = true,
  maxEntries = 10,
}: QuizLeaderboardProps) {
  const { data: leaderboard, isLoading, error } = useQuizLeaderboard(quizId);

  if (isLoading) {
    return (
      <Card className="p-6">
        <ActivityIndicator color="#E5A800" />
        <Text className="text-text-secondary text-center mt-2">
          Ucitavanje rang liste...
        </Text>
      </Card>
    );
  }

  if (error || !leaderboard) {
    return (
      <Card className="p-6">
        <View className="items-center">
          <Feather name="alert-circle" size={32} color="#ef4444" />
          <Text className="text-text-secondary text-center mt-2">
            Greska prilikom ucitavanja rang liste
          </Text>
        </View>
      </Card>
    );
  }

  if (leaderboard.leaderboard.length === 0) {
    return (
      <Card className="p-6">
        <View className="items-center">
          <Feather name="users" size={32} color="#94a3b8" />
          <Text className="text-text-secondary text-center mt-2">
            Niko jos nije zavrsio ovaj kviz
          </Text>
        </View>
      </Card>
    );
  }

  const displayedEntries = leaderboard.leaderboard.slice(0, maxEntries);

  return (
    <Card className="overflow-hidden">
      {/* Header */}
      {showTitle && (
        <View className="bg-primary-50 px-4 py-3 border-b border-border">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Feather name="award" size={20} color="#E5A800" />
              <Text className="text-primary-600 font-semibold ml-2">
                Rang lista
              </Text>
            </View>
            <Text className="text-text-secondary text-sm">
              {leaderboard.totalParticipants} ucenika
            </Text>
          </View>
        </View>
      )}

      {/* Current User Rank Banner */}
      {leaderboard.currentUserRank !== null && (
        <View className="bg-primary-100 px-4 py-2 border-b border-border">
          <Text className="text-primary-700 text-center text-sm">
            Tvoja pozicija:{" "}
            <Text className="font-bold">
              {leaderboard.currentUserRank}. mjesto
            </Text>{" "}
            od {leaderboard.totalParticipants}
          </Text>
        </View>
      )}

      {/* Leaderboard List */}
      <FlatList
        data={displayedEntries}
        keyExtractor={(item) => item.studentId}
        renderItem={({ item, index }) => (
          <LeaderboardRow
            entry={item}
            isFirst={index === 0}
            isLast={index === displayedEntries.length - 1}
          />
        )}
        scrollEnabled={false}
      />

      {/* Show more indicator */}
      {leaderboard.leaderboard.length > maxEntries && (
        <View className="py-3 border-t border-border">
          <Text className="text-text-secondary text-center text-sm">
            +{leaderboard.leaderboard.length - maxEntries} vise ucenika
          </Text>
        </View>
      )}
    </Card>
  );
}

export default QuizLeaderboard;
