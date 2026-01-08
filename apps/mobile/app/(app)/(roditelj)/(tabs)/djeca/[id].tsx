import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import {
  useChildDetails,
  useChildLessons,
  useChildQuizzes,
  useChildNotes,
} from "@/lib/hooks/useParent";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { Button } from "@/components/ui/Button";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import {
  ProgressByStepen,
  createProgressData,
} from "@/components/screens/ProgressByStepen";
import { getStepenLabel, STEPEN_NAMES_DETAILED } from "@/lib/constants";

type TabType = "lekcije" | "kvizovi" | "biljeske";

/**
 * Get initials from name
 */
function getInitials(firstName: string, lastName: string): string {
  return `${firstName[0] || ""}${lastName[0] || ""}`.toUpperCase();
}

/**
 * Format date for display
 */
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("bs-BA", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Child Details Screen
 *
 * Shows detailed information about a child:
 * - Profile info (name, stepen, progress)
 * - Progress by stepen component
 * - Tabs: Lekcije, Kvizovi, Biljeske
 */
export default function ChildDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const childId = parseInt(id, 10);

  const { data: child, isLoading, refetch } = useChildDetails(childId);
  const { data: lessons, isLoading: lessonsLoading } = useChildLessons(childId);
  const { data: quizzes, isLoading: quizzesLoading } = useChildQuizzes(childId);
  const { data: notes, isLoading: notesLoading } = useChildNotes(childId);

  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("lekcije");

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  if (isLoading && !refreshing) {
    return <LoadingScreen message="Ucitavanje profila..." />;
  }

  if (!child) {
    return (
      <SafeAreaView className="flex-1 bg-background items-center justify-center">
        <Text className="text-text-secondary">Dijete nije pronadjeno</Text>
        <Button onPress={() => router.back()} className="mt-4">
          Nazad
        </Button>
      </SafeAreaView>
    );
  }

  // Create progress data for ProgressByStepen component
  const progressData = child.progress
    ? createProgressData(
        { [child.stepen]: child.progress },
        child.stepen as 1 | 2 | 3 | 4 | 5
      )
    : [];

  const renderTabContent = () => {
    switch (activeTab) {
      case "lekcije":
        return (
          <View>
            {lessonsLoading ? (
              <View className="py-8 items-center">
                <Text className="text-text-secondary">
                  Ucitavanje lekcija...
                </Text>
              </View>
            ) : lessons && lessons.length > 0 ? (
              lessons.map((lesson, index) => (
                <Card key={lesson.id} className="mb-2">
                  <View className="flex-row items-center">
                    <View className="bg-success-100 rounded-full p-2 mr-3">
                      <Feather name="check" size={16} color="#10b981" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-text-primary font-medium">
                        {lesson.title}
                      </Text>
                      <Text className="text-text-secondary text-sm">
                        {getStepenLabel(lesson.stepen)} -{" "}
                        {formatDate(lesson.completedAt)}
                      </Text>
                    </View>
                  </View>
                </Card>
              ))
            ) : (
              <View className="py-8 items-center">
                <Feather name="book-open" size={48} color="#94a3b8" />
                <Text className="text-text-secondary mt-3">
                  Nema zavrsenih lekcija
                </Text>
              </View>
            )}
          </View>
        );

      case "kvizovi":
        return (
          <View>
            {quizzesLoading ? (
              <View className="py-8 items-center">
                <Text className="text-text-secondary">
                  Ucitavanje kvizova...
                </Text>
              </View>
            ) : quizzes && quizzes.length > 0 ? (
              quizzes.map((quiz) => (
                <Card key={quiz.id} className="mb-2">
                  <View className="flex-row items-center justify-between">
                    <View className="flex-1">
                      <Text className="text-text-primary font-medium">
                        {quiz.title}
                      </Text>
                      <Text className="text-text-secondary text-sm">
                        {formatDate(quiz.completedAt)}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text
                        className={`font-bold text-lg ${
                          quiz.score / quiz.totalQuestions >= 0.7
                            ? "text-success-600"
                            : quiz.score / quiz.totalQuestions >= 0.5
                            ? "text-warning-600"
                            : "text-error-600"
                        }`}
                      >
                        {quiz.score}/{quiz.totalQuestions}
                      </Text>
                      <Text className="text-text-secondary text-xs">
                        {Math.round((quiz.score / quiz.totalQuestions) * 100)}%
                      </Text>
                    </View>
                  </View>
                </Card>
              ))
            ) : (
              <View className="py-8 items-center">
                <Feather name="check-square" size={48} color="#94a3b8" />
                <Text className="text-text-secondary mt-3">
                  Nema zavrsenih kvizova
                </Text>
              </View>
            )}
          </View>
        );

      case "biljeske":
        return (
          <View>
            {notesLoading ? (
              <View className="py-8 items-center">
                <Text className="text-text-secondary">
                  Ucitavanje biljeski...
                </Text>
              </View>
            ) : notes && notes.length > 0 ? (
              notes.map((note) => (
                <Card key={note.id} className="mb-2">
                  <View className="flex-row items-start">
                    <View className="bg-primary-100 rounded-full p-2 mr-3">
                      <Feather name="edit-3" size={16} color="#3b82f6" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-text-primary">{note.content}</Text>
                      <View className="flex-row items-center mt-2">
                        <Text className="text-text-secondary text-xs">
                          {note.mualimName} - {formatDate(note.createdAt)}
                        </Text>
                      </View>
                    </View>
                  </View>
                </Card>
              ))
            ) : (
              <View className="py-8 items-center">
                <Feather name="file-text" size={48} color="#94a3b8" />
                <Text className="text-text-secondary mt-3">
                  Nema biljeski od mualim-a
                </Text>
              </View>
            )}
          </View>
        );
    }
  };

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
        <Text className="text-text-primary font-semibold text-lg flex-1">
          Profil djeteta
        </Text>
      </View>

      <ScrollView
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
        testID="child-details-scroll"
      >
        {/* Profile Card */}
        <View className="px-4 pt-4">
          <Card elevated className="mb-4">
            <View className="items-center">
              {/* Avatar */}
              {child.profileImage ? (
                <Image
                  source={{ uri: child.profileImage }}
                  className="w-20 h-20 rounded-full mb-3"
                />
              ) : (
                <View className="w-20 h-20 rounded-full bg-primary-100 items-center justify-center mb-3">
                  <Text className="text-primary-600 font-bold text-2xl">
                    {getInitials(child.firstName, child.lastName)}
                  </Text>
                </View>
              )}

              {/* Name */}
              <Text className="text-text-primary font-bold text-xl">
                {child.firstName} {child.lastName}
              </Text>

              {/* Stepen Badge */}
              <View className="mt-2">
                <Badge variant="primary">
                  {STEPEN_NAMES_DETAILED[child.stepen]}
                </Badge>
              </View>

              {/* Mualim */}
              <View className="flex-row items-center mt-3">
                <Feather name="user" size={14} color="#64748b" />
                <Text className="text-text-secondary text-sm ml-1">
                  Mualim: {child.mualimName}
                </Text>
              </View>

              {/* Progress */}
              <View className="w-full mt-4">
                <View className="flex-row items-center justify-between mb-2">
                  <Text className="text-text-secondary">Ukupni napredak</Text>
                  <Text className="text-text-primary font-semibold">
                    {child.progressPercentage}%
                  </Text>
                </View>
                <Progress value={child.progressPercentage} />
              </View>

              {/* Stats */}
              <View className="flex-row mt-4 w-full">
                <View className="flex-1 items-center">
                  <Text className="text-text-primary font-bold text-lg">
                    {child.completedLessons}
                  </Text>
                  <Text className="text-text-secondary text-xs">
                    Zavrseno lekcija
                  </Text>
                </View>
                <View className="flex-1 items-center">
                  <Text className="text-text-primary font-bold text-lg">
                    {child.totalLessons}
                  </Text>
                  <Text className="text-text-secondary text-xs">
                    Ukupno lekcija
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        </View>

        {/* Progress by Stepen */}
        {progressData.length > 0 && (
          <View className="mb-4">
            <Text className="text-text-primary font-semibold text-lg px-4 mb-3">
              Napredak po stepenu
            </Text>
            <ProgressByStepen progressData={progressData} />
          </View>
        )}

        {/* Tabs */}
        <View className="px-4">
          <View className="flex-row bg-surface rounded-lg p-1 mb-4">
            {(["lekcije", "kvizovi", "biljeske"] as TabType[]).map((tab) => (
              <TouchableOpacity
                key={tab}
                className={`flex-1 py-2 rounded-md ${
                  activeTab === tab ? "bg-white" : ""
                }`}
                onPress={() => setActiveTab(tab)}
                testID={`tab-${tab}`}
              >
                <Text
                  className={`text-center font-medium ${
                    activeTab === tab
                      ? "text-primary-500"
                      : "text-text-secondary"
                  }`}
                >
                  {tab === "lekcije"
                    ? "Lekcije"
                    : tab === "kvizovi"
                    ? "Kvizovi"
                    : "Biljeske"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Tab Content */}
          {renderTabContent()}
        </View>

        {/* Bottom padding */}
        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
