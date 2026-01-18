import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useAuthStore } from "@/lib/store/authStore";
import { useStudent, useStudentProgress } from "@/lib/hooks";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import {
  getStepenLabel,
  STEPEN_NAMES_DETAILED,
  getTotalItemsForStepen,
} from "@/lib/constants";

/**
 * Get initials from name
 */
function getInitials(firstName?: string, lastName?: string): string {
  if (!firstName) return "??";
  if (!lastName) return firstName.substring(0, 2).toUpperCase();
  return `${firstName[0]}${lastName[0]}`.toUpperCase();
}

/**
 * Calculate overall progress percentage across all stepens
 */
function calculateOverallProgress(
  progressData: Record<number, Record<string, boolean>> | undefined
): number {
  if (!progressData) return 0;

  let totalCompleted = 0;
  let totalItems = 0;

  [1, 2, 3, 4, 5].forEach((stepen) => {
    const progress = progressData[stepen] || {};
    const completed = Object.values(progress).filter(Boolean).length;
    const total = getTotalItemsForStepen(stepen as 1 | 2 | 3 | 4 | 5);
    totalCompleted += completed;
    totalItems += total;
  });

  if (totalItems === 0) return 0;
  return Math.round((totalCompleted / totalItems) * 100);
}

/**
 * Profile Screen for DIJETE (Student)
 *
 * Displays:
 * - Avatar with initials
 * - Name and email
 * - Current stepen
 * - Overall progress
 * - Settings and logout
 */
export default function ProfilScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  // Fetch student data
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

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await Promise.all([refetchStudent(), refetchProgress()]);
    setRefreshing(false);
  }, [refetchStudent, refetchProgress]);

  // Handle logout
  const handleLogout = () => {
    Alert.alert(
      "Odjava",
      "Jesi li siguran da se zelis odjaviti?",
      [
        { text: "Ne", style: "cancel" },
        {
          text: "Da, odjavi se",
          style: "destructive",
          onPress: async () => {
            await logout();
            router.replace("/(auth)/login");
          },
        },
      ]
    );
  };

  // Loading state
  if (studentLoading && !studentData) {
    return <LoadingScreen message="Ucitavanje profila..." />;
  }

  // Calculate progress
  const progressByStepen = progressData
    ? {
        1: progressData.stepen1 || {},
        2: progressData.stepen2 || {},
        3: progressData.stepen3 || {},
        4: progressData.stepen4 || {},
        5: progressData.stepen5 || {},
      }
    : undefined;

  const overallProgress = calculateOverallProgress(progressByStepen);
  const currentStepen = studentData?.stepen || 1;
  const currentStepenProgress = progressByStepen?.[currentStepen] || {};
  const currentCompleted = Object.values(currentStepenProgress).filter(Boolean).length;
  const currentTotal = getTotalItemsForStepen(currentStepen as 1 | 2 | 3 | 4 | 5);
  const currentPercentage =
    currentTotal > 0 ? Math.round((currentCompleted / currentTotal) * 100) : 0;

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
        <View className="items-center pt-6 pb-4 bg-white">
          {/* Avatar */}
          <View className="w-24 h-24 rounded-full bg-primary-500 items-center justify-center mb-4">
            <Text className="text-white text-3xl font-bold">
              {getInitials(user?.firstName, user?.lastName)}
            </Text>
          </View>

          {/* Name */}
          <Text className="text-text-primary text-2xl font-bold">
            {user?.firstName} {user?.lastName}
          </Text>

          {/* Email */}
          <Text className="text-text-secondary text-base mt-1">
            {user?.email}
          </Text>

          {/* Current Stepen Badge */}
          <Badge variant="primary" className="mt-3">
            {getStepenLabel(currentStepen)}
          </Badge>
        </View>

        {/* Stats Section */}
        <View className="px-4 py-4">
          <Text className="text-text-primary font-semibold text-lg mb-3">
            Tvoj napredak
          </Text>

          {/* Overall Progress Card */}
          <Card elevated className="mb-4">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-text-secondary text-base">
                Ukupan napredak
              </Text>
              <Text className="text-primary-500 font-bold text-2xl">
                {overallProgress}%
              </Text>
            </View>
            <Progress value={overallProgress} className="h-3" />
          </Card>

          {/* Current Stepen Progress */}
          <Card className="mb-4">
            <View className="flex-row items-center mb-3">
              <View className="bg-primary-100 rounded-full p-2 mr-3">
                <Feather name="book-open" size={20} color="#E5A800" />
              </View>
              <View className="flex-1">
                <Text className="text-text-secondary text-sm">
                  Trenutni stepen
                </Text>
                <Text className="text-text-primary font-semibold">
                  {STEPEN_NAMES_DETAILED[currentStepen]}
                </Text>
              </View>
            </View>

            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-text-secondary text-sm">
                Zavrseno lekcija
              </Text>
              <Text className="text-text-primary font-medium">
                {currentCompleted}/{currentTotal}
              </Text>
            </View>
            <Progress value={currentPercentage} className="h-2" />
          </Card>

          {/* Completed Lessons Count */}
          <View className="flex-row gap-3">
            <Card className="flex-1 items-center py-4">
              <Text className="text-primary-500 text-3xl font-bold">
                {studentData?.completedLessons || 0}
              </Text>
              <Text className="text-text-secondary text-sm mt-1">
                Zavrsenih lekcija
              </Text>
            </Card>

            <Card className="flex-1 items-center py-4">
              <Text className="text-success-500 text-3xl font-bold">
                {studentData?.badges?.length || 0}
              </Text>
              <Text className="text-text-secondary text-sm mt-1">
                Osvojenih bedževa
              </Text>
            </Card>
          </View>
        </View>

        {/* Profile Info Section */}
        <View className="px-4 py-4">
          <Text className="text-text-primary font-semibold text-lg mb-3">
            Informacije o profilu
          </Text>

          <Card className="mb-4">
            {/* Moj Mualim Link */}
            <TouchableOpacity
              className="flex-row items-center py-3 border-b border-border"
              onPress={() => router.push("/(app)/(tabs)/mualim")}
              testID="mualim-link"
            >
              <View className="bg-primary-100 rounded-full p-2 mr-3">
                <Feather name="user-check" size={20} color="#E5A800" />
              </View>
              <View className="flex-1">
                <Text className="text-text-primary text-base">Moj Mualim</Text>
                {studentData?.mualim && (
                  <Text className="text-text-secondary text-sm">
                    {studentData.mualim.firstName} {studentData.mualim.lastName}
                  </Text>
                )}
              </View>
              <Feather name="chevron-right" size={20} color="#94a3b8" />
            </TouchableOpacity>

            {/* Uredi Profil Link */}
            <TouchableOpacity
              className="flex-row items-center py-3"
              onPress={() => router.push("/(app)/(tabs)/profil/uredi")}
              testID="edit-profile-link"
            >
              <View className="bg-blue-100 rounded-full p-2 mr-3">
                <Feather name="edit-2" size={20} color="#3b82f6" />
              </View>
              <Text className="flex-1 text-text-primary text-base">
                Uredi profil
              </Text>
              <Feather name="chevron-right" size={20} color="#94a3b8" />
            </TouchableOpacity>
          </Card>
        </View>

        {/* Actions Section */}
        <View className="px-4 py-4">
          <Text className="text-text-primary font-semibold text-lg mb-3">
            Podesavanja
          </Text>

          {/* Settings Options */}
          <Card className="mb-4">
            <TouchableOpacity className="flex-row items-center py-3 border-b border-border">
              <View className="bg-surface rounded-full p-2 mr-3">
                <Feather name="bell" size={20} color="#64748b" />
              </View>
              <Text className="flex-1 text-text-primary text-base">
                Obavjestenja
              </Text>
              <Feather name="chevron-right" size={20} color="#94a3b8" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center py-3 border-b border-border">
              <View className="bg-surface rounded-full p-2 mr-3">
                <Feather name="help-circle" size={20} color="#64748b" />
              </View>
              <Text className="flex-1 text-text-primary text-base">
                Pomoc i podrska
              </Text>
              <Feather name="chevron-right" size={20} color="#94a3b8" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center py-3">
              <View className="bg-surface rounded-full p-2 mr-3">
                <Feather name="info" size={20} color="#64748b" />
              </View>
              <Text className="flex-1 text-text-primary text-base">
                O aplikaciji
              </Text>
              <Feather name="chevron-right" size={20} color="#94a3b8" />
            </TouchableOpacity>
          </Card>

          {/* Logout Button */}
          <Button variant="destructive" onPress={handleLogout} className="mb-8">
            Odjavi se
          </Button>

          {/* Version */}
          <Text className="text-text-secondary text-center text-sm mb-4">
            Verzija 1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
