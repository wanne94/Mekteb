import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useStudent } from "@/lib/hooks/useStudent";
import { useLessons } from "@/lib/hooks/useLessons";
import { useQuizzes } from "@/lib/hooks/useQuizzes";
import { useAuthStore, useUser } from "@/lib/store/authStore";
import { STEPEN_CONFIG } from "@/lib/constants";

/**
 * Dashboard/Home Screen for DIJETE (Student)
 *
 * Prikazuje:
 * - Napredak po stepenima
 * - Dostupne kvizove
 * - Napomene od mualima
 */
export default function DashboardScreen() {
  const router = useRouter();
  const user = useUser();
  const { logout } = useAuthStore();

  // Fetch data
  const { data: studentData, isLoading: studentLoading, refetch: refetchStudent } = useStudent();
  const { data: lessonsData, isLoading: lessonsLoading, refetch: refetchLessons } = useLessons();
  const { data: quizzesData, isLoading: quizzesLoading, refetch: refetchQuizzes } = useQuizzes();

  const isLoading = studentLoading || lessonsLoading;
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await Promise.all([refetchStudent(), refetchLessons(), refetchQuizzes()]);
    setRefreshing(false);
  }, [refetchStudent, refetchLessons, refetchQuizzes]);

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  // Calculate progress
  const student = studentData?.student;
  const currentStepen = student?.stepen || 1;
  const progress = lessonsData?.progress || { completed: 0, total: 0, percent: 0 };

  // Get stepen name
  const stepenConfig = STEPEN_CONFIG[currentStepen as keyof typeof STEPEN_CONFIG];
  const stepenName = stepenConfig?.name || `Stepen ${currentStepen}`;

  // Filter available quizzes
  const availableQuizzes = quizzesData?.quizzes?.filter(
    (q: any) => q.status === "PENDING" || q.status === "IN_PROGRESS"
  ) || [];

  // Get greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Sabah el hajr";
    if (hour < 18) return "Selam alejkum";
    return "Merhaba";
  };

  // Format date in Bosnian
  const formatDate = () => {
    return new Date().toLocaleDateString("bs-BA", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  };

  if (isLoading && !refreshing) {
    return (
      <SafeAreaView className="flex-1 bg-background-light items-center justify-center">
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text className="text-text-secondary mt-4">Učitavanje...</Text>
      </SafeAreaView>
    );
  }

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
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-text-secondary text-sm">{getGreeting()},</Text>
              <Text className="text-text-primary text-2xl font-bold">
                {user?.firstName || student?.firstName || "Učenik"}
              </Text>
              <Text className="text-text-muted text-xs mt-1">{formatDate()}</Text>
            </View>
            <TouchableOpacity
              onPress={handleLogout}
              className="bg-red-50 p-3 rounded-full"
            >
              <Feather name="log-out" size={20} color="#ef4444" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Current Stepen Progress */}
        <View className="px-4 mt-4">
          <Card className="bg-gradient-to-r from-primary-500 to-primary-600 border-0">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="text-white/80 text-sm">Moj napredak</Text>
                <Text className="text-white text-xl font-bold mt-1">
                  {stepenName}
                </Text>
                <Text className="text-white/80 text-sm mt-1">
                  {progress.completed} / {progress.total} lekcija završeno
                </Text>
              </View>
              <View className="items-center bg-white/20 rounded-xl px-4 py-3">
                <Text className="text-white text-3xl font-bold">
                  {progress.percent}%
                </Text>
              </View>
            </View>
            {/* Progress Bar */}
            <View className="mt-4 bg-white/30 rounded-full h-3">
              <View
                className="bg-white rounded-full h-3"
                style={{ width: `${progress.percent}%` }}
              />
            </View>
          </Card>
        </View>

        {/* Quick Actions */}
        <View className="px-4 mt-6">
          <Text className="text-text-primary font-semibold text-lg mb-3">
            Nastavi učenje
          </Text>
          <View className="flex-row gap-3">
            <TouchableOpacity
              className="flex-1"
              onPress={() => router.push("/(app)/(tabs)/lekcije")}
            >
              <Card className="items-center py-4 bg-blue-50 border-blue-100">
                <View className="bg-blue-100 rounded-full p-3 mb-2">
                  <Feather name="book-open" size={24} color="#3b82f6" />
                </View>
                <Text className="text-text-primary font-medium">Lekcije</Text>
                <Text className="text-text-muted text-xs mt-1">
                  {progress.total - progress.completed} preostalo
                </Text>
              </Card>
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-1"
              onPress={() => router.push("/(app)/(tabs)/kvizovi")}
            >
              <Card className="items-center py-4 bg-green-50 border-green-100">
                <View className="bg-green-100 rounded-full p-3 mb-2">
                  <Feather name="check-square" size={24} color="#10b981" />
                </View>
                <Text className="text-text-primary font-medium">Kvizovi</Text>
                {availableQuizzes.length > 0 && (
                  <Badge variant="success" className="mt-1">
                    {availableQuizzes.length} dostupno
                  </Badge>
                )}
              </Card>
            </TouchableOpacity>
          </View>
        </View>

        {/* Available Quizzes */}
        {availableQuizzes.length > 0 && (
          <View className="px-4 mt-6">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-text-primary font-semibold text-lg">
                Dostupni kvizovi
              </Text>
              <TouchableOpacity onPress={() => router.push("/(app)/(tabs)/kvizovi")}>
                <Text className="text-primary-500 text-sm">Vidi sve</Text>
              </TouchableOpacity>
            </View>
            {availableQuizzes.slice(0, 2).map((quiz: any) => (
              <TouchableOpacity
                key={quiz.id}
                onPress={() => router.push(`/(app)/(tabs)/kvizovi/${quiz.id}`)}
              >
                <Card className="mb-2 flex-row items-center">
                  <View className="bg-amber-100 rounded-full p-3 mr-3">
                    <Feather name="help-circle" size={20} color="#f59e0b" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-text-primary font-medium">{quiz.title}</Text>
                    <Text className="text-text-muted text-sm">
                      {quiz.questionsCount || quiz.questions?.length || 0} pitanja
                    </Text>
                  </View>
                  <Badge
                    variant={quiz.status === "IN_PROGRESS" ? "warning" : "secondary"}
                  >
                    {quiz.status === "IN_PROGRESS" ? "U toku" : "Novi"}
                  </Badge>
                </Card>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Progress by Stepen */}
        <View className="px-4 mt-6">
          <Text className="text-text-primary font-semibold text-lg mb-3">
            Pregled stepena
          </Text>
          <View className="flex-row flex-wrap">
            {[1, 2, 3, 4].map((stepen) => {
              const config = STEPEN_CONFIG[stepen as keyof typeof STEPEN_CONFIG];
              const isActive = stepen === currentStepen;
              const isCompleted = stepen < currentStepen;
              const isLocked = stepen > currentStepen;

              return (
                <View key={stepen} className="w-1/2 p-1">
                  <Card
                    className={`${isActive ? "border-2 border-primary-500 bg-primary-50" : ""} ${
                      isLocked ? "opacity-50" : ""
                    }`}
                  >
                    <View className="flex-row items-center justify-between mb-1">
                      <Text
                        className={`font-semibold ${
                          isActive ? "text-primary-600" : "text-text-primary"
                        }`}
                      >
                        {stepen}. Stepen
                      </Text>
                      {isCompleted && (
                        <Feather name="check-circle" size={16} color="#10b981" />
                      )}
                      {isLocked && (
                        <Feather name="lock" size={16} color="#94a3b8" />
                      )}
                      {isActive && (
                        <Feather name="play-circle" size={16} color="#3b82f6" />
                      )}
                    </View>
                    <Text className="text-text-muted text-xs">
                      {config?.name || ""}
                    </Text>
                    <Text className="text-text-secondary text-xs mt-1">
                      {config?.totalItems || 0} lekcija
                    </Text>
                  </Card>
                </View>
              );
            })}
          </View>
        </View>

        {/* Messages/Notes Preview */}
        <View className="px-4 mt-6 mb-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-text-primary font-semibold text-lg">
              Poruke
            </Text>
            <TouchableOpacity onPress={() => router.push("/(app)/(tabs)/poruke")}>
              <Text className="text-primary-500 text-sm">Vidi sve</Text>
            </TouchableOpacity>
          </View>
          <Card className="bg-gray-50">
            <View className="flex-row items-center">
              <View className="bg-primary-100 rounded-full p-3 mr-3">
                <Feather name="mail" size={20} color="#3b82f6" />
              </View>
              <View className="flex-1">
                <Text className="text-text-primary font-medium">
                  Inbox
                </Text>
                <Text className="text-text-muted text-sm">
                  Pogledaj poruke od mualima
                </Text>
              </View>
              <Feather name="chevron-right" size={20} color="#94a3b8" />
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
