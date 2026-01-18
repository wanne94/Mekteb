import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useLessons } from "@/lib/hooks";
import { LessonCard } from "@/components/screens/LessonCard";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import { EmptyState } from "@/components/shared/EmptyState";
import { getStepenLabel, STEPEN_NAMES_SHORT } from "@/lib/constants";
import type { MobileLesson } from "@/lib/types";

/**
 * Filter tabs for stepen selection
 */
const FILTER_OPTIONS = [
  { value: 0, label: "Svi" },
  { value: 1, label: "I" },
  { value: 2, label: "II" },
  { value: 3, label: "III" },
  { value: 4, label: "IV" },
  { value: 5, label: "V" },
];

/**
 * Lekcije List Screen
 *
 * Displays:
 * - Filter tabs by stepen
 * - List of lessons
 * - Pull-to-refresh
 */
export default function LekcijeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ stepen?: string }>();

  // Parse initial stepen from params
  const initialStepen = params.stepen ? parseInt(params.stepen, 10) : 0;
  const [selectedStepen, setSelectedStepen] = useState(initialStepen);

  // Fetch lessons (filter by stepen if selected)
  const {
    data: lessonsData,
    isLoading,
    refetch,
    isRefetching,
  } = useLessons(selectedStepen > 0 ? selectedStepen : undefined);

  // Extract lessons array from response
  const lessons = lessonsData?.lessons || [];

  // Group lessons by stepen for section display
  const groupedLessons = useMemo(() => {
    if (!lessons || lessons.length === 0) return [];

    if (selectedStepen > 0) {
      // If filtering by specific stepen, return as single group
      return [{ stepen: selectedStepen, lessons: lessons as MobileLesson[] }];
    }

    // Group all lessons by stepen
    const groups: { stepen: number; lessons: MobileLesson[] }[] = [];
    const grouped: Record<number, MobileLesson[]> = {};

    lessons.forEach((lesson: MobileLesson) => {
      if (!grouped[lesson.stepen]) {
        grouped[lesson.stepen] = [];
      }
      grouped[lesson.stepen].push(lesson);
    });

    // Sort stepens and create groups
    Object.keys(grouped)
      .map(Number)
      .sort((a, b) => a - b)
      .forEach((stepen) => {
        groups.push({
          stepen,
          lessons: grouped[stepen].sort(
            (a, b) => a.orderIndex - b.orderIndex
          ),
        });
      });

    return groups;
  }, [lessons, selectedStepen]);

  // Handle lesson press
  const handleLessonPress = (lessonId: string) => {
    router.push(`/(app)/(dijete)/lekcije/${lessonId}`);
  };

  // Loading state
  if (isLoading && !lessonsData) {
    return <LoadingScreen message="Ucitavanje lekcija..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-background-light" edges={["top"]}>
      {/* Header */}
      <View className="px-4 pt-4 pb-2">
        <Text className="text-text-primary text-2xl font-bold">Lekcije</Text>
        <Text className="text-text-secondary text-base">
          Odaberi stepen za pregled lekcija
        </Text>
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
              onPress={() => setSelectedStepen(option.value)}
              className={`px-4 py-2 rounded-full ${
                selectedStepen === option.value
                  ? "bg-primary-500"
                  : "bg-surface border border-border"
              }`}
            >
              <Text
                className={`font-medium ${
                  selectedStepen === option.value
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

      {/* Lessons List */}
      {groupedLessons.length === 0 ? (
        <EmptyState
          icon={<Feather name="book-open" size={48} color="#94a3b8" />}
          title="Nema lekcija"
          description="Lekcije ce se pojaviti ovdje kada budu dostupne"
        />
      ) : (
        <FlatList
          data={groupedLessons}
          keyExtractor={(item) => `stepen-${item.stepen}`}
          renderItem={({ item: group }) => (
            <View className="mb-4">
              {/* Stepen Header (only show when viewing all) */}
              {selectedStepen === 0 && (
                <View className="px-4 py-2 bg-surface border-y border-border">
                  <Text className="text-text-primary font-semibold text-base">
                    {getStepenLabel(group.stepen, true)}
                  </Text>
                  <Text className="text-text-secondary text-sm">
                    {group.lessons.length} lekcija
                  </Text>
                </View>
              )}

              {/* Lessons in group */}
              <View className="px-4 mt-2">
                {group.lessons.map((lesson) => (
                  <LessonCard
                    key={lesson.id}
                    lesson={lesson}
                    onPress={() => handleLessonPress(lesson.id)}
                  />
                ))}
              </View>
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
