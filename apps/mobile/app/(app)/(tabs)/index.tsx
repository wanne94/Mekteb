import React from "react";
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useAuthStore } from "@/lib/store/authStore";
import { useStudent, useStudentProgress, useRecentActivity } from "@/lib/hooks";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import {
  ProgressByStepen,
  CurrentStepenCard,
  createProgressData,
} from "@/components/screens/ProgressByStepen";
import { getTotalItemsForStepen } from "@/lib/constants";

/**
 * Dashboard/Home Screen for DIJETE (Student)
 *
 * Displays:
 * - Welcome message
 * - Current stepen progress card
 * - Progress by all stepens
 * - Quick actions
 * - Recent activity
 */
export default function DashboardScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);

  // Fetch data
  const {
    data: studentData,
    isLoading: studentLoading,
    refetch: refetchStudent,
  } = useStudent();

  const {
    data: progressData,
    isLoading: progressLoading,
    refetch: refetchProgress,
  } = useStudentProgress();

  const {
    data: activityData,
    isLoading: activityLoading,
    refetch: refetchActivity,
  } = useRecentActivity();

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await Promise.all([refetchStudent(), refetchProgress(), refetchActivity()]);
    setRefreshing(false);
  }, [refetchStudent, refetchProgress, refetchActivity]);

  // Loading state
  if (studentLoading && !studentData) {
    return <LoadingScreen message="Ucitavanje..." />;
  }

  // Create progress data for ProgressByStepen component
  const stepenProgressData = progressData
    ? createProgressData(
        {
          1: progressData.stepen1 || {},
          2: progressData.stepen2 || {},
          3: progressData.stepen3 || {},
          4: progressData.stepen4 || {},
          5: progressData.stepen5 || {},
        },
        studentData?.stepen || 1
      )
    : [];

  // Get current stepen info
  const currentStepen = studentData?.stepen || 1;
  const currentProgress = progressData
    ? progressData[`stepen${currentStepen}` as keyof typeof progressData] || {}
    : {};
  const currentCompleted = Object.values(currentProgress).filter(Boolean).length;
  const currentTotal = getTotalItemsForStepen(currentStepen as 1 | 2 | 3 | 4 | 5);

  return (
    <SafeAreaView className="flex-1 bg-background-light" edges={["top"]}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View className="px-4 pt-4 pb-2">
          <Text className="text-text-secondary text-base">Selam alejkum,</Text>
          <Text className="text-text-primary text-2xl font-bold">
            {user?.firstName || "Ucenik"}
          </Text>
        </View>

        {/* Current Stepen Progress */}
        <View className="px-4 mt-4">
          <CurrentStepenCard
            stepen={currentStepen as 1 | 2 | 3 | 4 | 5}
            completed={currentCompleted}
            total={currentTotal}
            onPress={() => router.push("/(app)/(tabs)/lekcije")}
          />
        </View>

        {/* Progress by Stepen */}
        <View className="mt-4">
          <View className="px-4 mb-3">
            <Text className="text-text-primary font-semibold text-lg">
              Napredak po stepenima
            </Text>
          </View>
          <ProgressByStepen
            progressData={stepenProgressData}
            onStepenPress={(stepen) =>
              router.push({
                pathname: "/(app)/(tabs)/lekcije",
                params: { stepen: stepen.toString() },
              })
            }
          />
        </View>

        {/* Quick Actions */}
        <View className="px-4 mt-6">
          <Text className="text-text-primary font-semibold text-lg mb-3">
            Brze akcije
          </Text>
          <View className="flex-row gap-3">
            <TouchableOpacity
              className="flex-1"
              onPress={() => router.push("/(app)/(tabs)/lekcije")}
            >
              <Card className="items-center py-4">
                <View className="bg-primary-100 rounded-full p-3 mb-2">
                  <Feather name="book-open" size={24} color="#3b82f6" />
                </View>
                <Text className="text-text-primary font-medium">
                  Nova lekcija
                </Text>
              </Card>
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-1"
              onPress={() => router.push("/(app)/(tabs)/kvizovi")}
            >
              <Card className="items-center py-4">
                <View className="bg-success-100 rounded-full p-3 mb-2">
                  <Feather name="check-square" size={24} color="#10b981" />
                </View>
                <Text className="text-text-primary font-medium">
                  Moji kvizovi
                </Text>
              </Card>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Activity */}
        <View className="px-4 mt-6 mb-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-text-primary font-semibold text-lg">
              Nedavne aktivnosti
            </Text>
          </View>

          {activityLoading && !activityData ? (
            <Card>
              <Text className="text-text-secondary text-center py-4">
                Ucitavanje...
              </Text>
            </Card>
          ) : activityData && activityData.length > 0 ? (
            <Card>
              {activityData.slice(0, 5).map((activity, index) => (
                <View
                  key={activity.id}
                  className={`flex-row items-center py-3 ${
                    index !== activityData.length - 1 && index !== 4
                      ? "border-b border-border"
                      : ""
                  }`}
                >
                  {/* Activity Icon */}
                  <View
                    className={`rounded-full p-2 mr-3 ${
                      activity.type === "lesson"
                        ? "bg-primary-100"
                        : activity.type === "quiz"
                        ? "bg-success-100"
                        : "bg-warning-100"
                    }`}
                  >
                    <Feather
                      name={
                        activity.type === "lesson"
                          ? "book-open"
                          : activity.type === "quiz"
                          ? "check-square"
                          : "award"
                      }
                      size={16}
                      color={
                        activity.type === "lesson"
                          ? "#3b82f6"
                          : activity.type === "quiz"
                          ? "#10b981"
                          : "#f59e0b"
                      }
                    />
                  </View>

                  {/* Activity Content */}
                  <View className="flex-1">
                    <Text
                      className="text-text-primary font-medium"
                      numberOfLines={1}
                    >
                      {activity.title}
                    </Text>
                    <Text className="text-text-secondary text-sm">
                      {activity.description}
                    </Text>
                  </View>

                  {/* Date */}
                  <Text className="text-text-secondary text-xs">
                    {new Date(activity.date).toLocaleDateString("bs-BA", {
                      day: "numeric",
                      month: "short",
                    })}
                  </Text>
                </View>
              ))}
            </Card>
          ) : (
            <Card>
              <View className="items-center py-6">
                <Feather name="clock" size={32} color="#94a3b8" />
                <Text className="text-text-secondary mt-2 text-center">
                  Nema nedavnih aktivnosti
                </Text>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2"
                  onPress={() => router.push("/(app)/(tabs)/lekcije")}
                >
                  Zapocni prvu lekciju
                </Button>
              </View>
            </Card>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
