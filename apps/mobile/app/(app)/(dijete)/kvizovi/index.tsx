import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useQuizzes, type QuizStatus } from "@/lib/hooks";
import { QuizCard } from "@/components/screens/QuizCard";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import { EmptyState } from "@/components/shared/EmptyState";

/**
 * Filter options for quiz status
 */
const FILTER_OPTIONS: { value: QuizStatus | "ALL"; label: string }[] = [
  { value: "ALL", label: "Svi" },
  { value: "PENDING", label: "Novi" },
  { value: "IN_PROGRESS", label: "U toku" },
  { value: "COMPLETED", label: "Zavrseni" },
];

/**
 * Kvizovi List Screen
 *
 * Displays:
 * - Filter tabs by status
 * - List of quizzes
 * - Pull-to-refresh
 */
export default function KvizoviScreen() {
  const router = useRouter();
  const [selectedStatus, setSelectedStatus] = useState<QuizStatus | "ALL">(
    "ALL"
  );

  // Fetch quizzes
  const {
    data: quizzesData,
    isLoading,
    refetch,
    isRefetching,
  } = useQuizzes(selectedStatus !== "ALL" ? selectedStatus : undefined);

  // Extract quizzes array from response
  const quizzes = quizzesData?.quizzes || [];

  // Stats for tabs - use meta if available, otherwise calculate from array
  const stats = useMemo(() => {
    if (!quizzesData) return { all: 0, pending: 0, inProgress: 0, completed: 0 };

    // Use meta if available for accurate counts
    if (quizzesData.meta) {
      return {
        all: quizzesData.meta.total,
        pending: quizzesData.meta.pending,
        inProgress: quizzesData.meta.inProgress,
        completed: quizzesData.meta.completed,
      };
    }

    // Fallback to calculating from array
    return {
      all: quizzes.length,
      pending: quizzes.filter((q) => q.status === "PENDING").length,
      inProgress: quizzes.filter((q) => q.status === "IN_PROGRESS").length,
      completed: quizzes.filter((q) => q.status === "COMPLETED").length,
    };
  }, [quizzesData, quizzes]);

  // Handle quiz press
  const handleQuizPress = (quizId: string) => {
    router.push(`/(app)/(dijete)/kvizovi/${quizId}`);
  };

  // Loading state
  if (isLoading && !quizzesData) {
    return <LoadingScreen message="Ucitavanje kvizova..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-background-light" edges={["top"]}>
      {/* Header */}
      <View className="px-4 pt-4 pb-2">
        <Text className="text-text-primary text-2xl font-bold">Kvizovi</Text>
        <Text className="text-text-secondary text-base">
          Testira svoje znanje kroz kvizove
        </Text>
      </View>

      {/* Stats Cards */}
      <View className="px-4 py-3">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 12 }}
        >
          {/* Pending */}
          <View className="bg-primary-50 rounded-xl px-4 py-3 min-w-[100]">
            <Text className="text-primary-600 text-2xl font-bold">
              {stats.pending}
            </Text>
            <Text className="text-primary-600 text-sm">Novi</Text>
          </View>

          {/* In Progress */}
          <View className="bg-warning-50 rounded-xl px-4 py-3 min-w-[100]">
            <Text className="text-warning-600 text-2xl font-bold">
              {stats.inProgress}
            </Text>
            <Text className="text-warning-600 text-sm">U toku</Text>
          </View>

          {/* Completed */}
          <View className="bg-success-50 rounded-xl px-4 py-3 min-w-[100]">
            <Text className="text-success-600 text-2xl font-bold">
              {stats.completed}
            </Text>
            <Text className="text-success-600 text-sm">Zavrseni</Text>
          </View>
        </ScrollView>
      </View>

      {/* Filter Tabs */}
      <View className="px-4 py-3">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          {FILTER_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.value}
              onPress={() => setSelectedStatus(option.value)}
              className={`px-4 py-2 rounded-full ${
                selectedStatus === option.value
                  ? "bg-primary-500"
                  : "bg-surface border border-border"
              }`}
            >
              <Text
                className={`font-medium ${
                  selectedStatus === option.value
                    ? "text-white"
                    : "text-text-secondary"
                }`}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Quizzes List */}
      {!quizzes || quizzes.length === 0 ? (
        <EmptyState
          icon={<Feather name="check-square" size={48} color="#94a3b8" />}
          title={
            selectedStatus === "ALL"
              ? "Nema kvizova"
              : `Nema ${
                  selectedStatus === "PENDING"
                    ? "novih"
                    : selectedStatus === "IN_PROGRESS"
                    ? "aktivnih"
                    : "zavrsenih"
                } kvizova`
          }
          description="Kvizovi ce se pojaviti ovdje kada budu dostupni"
        />
      ) : (
        <FlatList
          data={quizzes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View className="px-4">
              <QuizCard quiz={item} onPress={() => handleQuizPress(item.id)} />
            </View>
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
    </SafeAreaView>
  );
}
