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
import { useRazred } from "@/lib/hooks/useRazred";
import {
  useStudentNotes,
  useMarkNoteAsRead,
  getNoteIcon,
  getNoteIconColor,
  getNoteCategoryLabel,
} from "@/lib/hooks/useStudentNotes";
import { useAuthStore, useUser } from "@/lib/store/authStore";
import { STEPEN_CONFIG } from "@/lib/constants";
import { formatDateShort } from "@/lib/utils/helpers";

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
  const { data: razredData, isLoading: razredLoading, refetch: refetchRazred } = useRazred();
  const { data: notesData, isLoading: notesLoading, refetch: refetchNotes } = useStudentNotes(true); // only unread
  const markNoteAsRead = useMarkNoteAsRead();

  const isLoading = studentLoading || lessonsLoading;
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await Promise.all([refetchStudent(), refetchLessons(), refetchQuizzes(), refetchRazred(), refetchNotes()]);
    setRefreshing(false);
  }, [refetchStudent, refetchLessons, refetchQuizzes, refetchRazred, refetchNotes]);

  // Handle marking note as read
  const handleMarkNoteRead = async (noteId: string) => {
    try {
      await markNoteAsRead.mutateAsync(noteId);
    } catch (error) {
      console.error("Error marking note as read:", error);
    }
  };

  // Format time ago
  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "Upravo sada";
    if (diffMins < 60) return `Prije ${diffMins} min`;
    if (diffHours < 24) return `Prije ${diffHours}h`;
    if (diffDays < 7) return `Prije ${diffDays} dana`;
    return formatDateShort(date);
  };

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  // Calculate progress - using new API response format
  const student = studentData; // API returns student data directly, not wrapped in .student
  const currentStepen = student?.stepen || 1;
  const progress = lessonsData?.meta
    ? {
        completed: lessonsData.meta.completed,
        total: lessonsData.meta.total,
        percent: lessonsData.meta.percentage,
      }
    : { completed: 0, total: 0, percent: 0 };

  // Get stepen name
  const stepenConfig = STEPEN_CONFIG[currentStepen as keyof typeof STEPEN_CONFIG];
  const stepenName = stepenConfig?.name || `Stepen ${currentStepen}`;

  // Filter available quizzes
  const availableQuizzes = quizzesData?.quizzes?.filter(
    (q: any) => q.status === "PENDING" || q.status === "IN_PROGRESS"
  ) || [];

  // Greeting - always "Esselamu alejkum"
  const getGreeting = () => {
    return "Esselamu alejkum";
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
        <ActivityIndicator size="large" color="#E5A800" />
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
              onPress={() => router.push("/(app)/(dijete)/lekcije")}
            >
              <Card className="items-center justify-center bg-blue-50 border-blue-100" style={{ height: 140 }}>
                <View className="bg-blue-100 rounded-full p-3 mb-2">
                  <Feather name="book-open" size={24} color="#E5A800" />
                </View>
                <Text className="text-text-primary font-medium">Lekcije</Text>
                <Text className="text-text-muted text-xs mt-1">
                  {progress.total - progress.completed} preostalo
                </Text>
              </Card>
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-1"
              onPress={() => router.push("/(app)/(dijete)/kvizovi")}
            >
              <Card className="items-center justify-center bg-green-50 border-green-100" style={{ height: 140 }}>
                <View className="bg-green-100 rounded-full p-3 mb-2">
                  <Feather name="check-square" size={24} color="#10b981" />
                </View>
                <Text className="text-text-primary font-medium">Kvizovi</Text>
                <Text className="text-text-muted text-xs mt-1">
                  {availableQuizzes.length > 0 ? `${availableQuizzes.length} dostupno` : "Nema novih"}
                </Text>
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
              <TouchableOpacity onPress={() => router.push("/(app)/(dijete)/kvizovi")}>
                <Text className="text-primary-500 text-sm">Vidi sve</Text>
              </TouchableOpacity>
            </View>
            {availableQuizzes.slice(0, 2).map((quiz: any) => (
              <TouchableOpacity
                key={quiz.id}
                onPress={() => router.push(`/(app)/(dijete)/kvizovi/${quiz.id}`)}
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

        {/* Moj razred */}
        {razredData && (
          <View className="px-4 mt-6">
            <Text className="text-text-primary font-semibold text-lg mb-3">
              Moj razred
            </Text>
            <Card className="bg-blue-50 border-blue-100">
              {/* Razred info */}
              <View className="flex-row items-center mb-4">
                <View className="bg-blue-100 rounded-full p-3 mr-3">
                  <Feather name="users" size={20} color="#3b82f6" />
                </View>
                <View className="flex-1">
                  <Text className="text-text-primary font-semibold text-lg">
                    {razredData.razred.name}
                  </Text>
                  <Text className="text-text-secondary text-sm">
                    Stepen {razredData.razred.stepen} • {razredData.drugovi.length + 1} učenika
                  </Text>
                </View>
              </View>

              {/* Mualim info */}
              <View className="flex-row items-center mb-4 bg-white/50 rounded-lg p-3">
                <View className="bg-primary-100 rounded-full p-2 mr-3">
                  <Feather name="user" size={16} color="#E5A800" />
                </View>
                <View>
                  <Text className="text-text-muted text-xs">Mualim</Text>
                  <Text className="text-text-primary font-medium">
                    {razredData.mualim.firstName} {razredData.mualim.lastName}
                  </Text>
                </View>
              </View>

            </Card>
          </View>
        )}

        {/* Napomene od mualima */}
        {notesData && notesData.notes.length > 0 && (
          <View className="px-4 mt-6">
            <View className="flex-row items-center justify-between mb-3">
              <View className="flex-row items-center">
                <Text className="text-text-primary font-semibold text-lg">
                  Napomene od mualima
                </Text>
                {notesData.unreadCount > 0 && (
                  <Badge variant="error" className="ml-2">
                    {notesData.unreadCount}
                  </Badge>
                )}
              </View>
            </View>
            {notesData.notes.slice(0, 3).map((note) => (
              <Card key={note.id} className="mb-2">
                <View className="flex-row">
                  {/* Icon */}
                  <View
                    className="rounded-full p-2 mr-3"
                    style={{ backgroundColor: `${getNoteIconColor(note.category)}20` }}
                  >
                    <Feather
                      name={getNoteIcon(note.category) as any}
                      size={18}
                      color={getNoteIconColor(note.category)}
                    />
                  </View>

                  {/* Content */}
                  <View className="flex-1">
                    <View className="flex-row items-center justify-between mb-1">
                      <Badge variant="secondary">
                        {getNoteCategoryLabel(note.category)}
                      </Badge>
                      <Text className="text-text-muted text-xs">
                        {formatTimeAgo(note.createdAt)}
                      </Text>
                    </View>
                    <Text
                      className="text-text-primary text-sm mb-1"
                      numberOfLines={2}
                    >
                      {note.content}
                    </Text>
                    <View className="flex-row items-center justify-between">
                      <Text className="text-text-muted text-xs">
                        {note.mualimName}
                      </Text>
                      {!note.read && (
                        <TouchableOpacity
                          onPress={() => handleMarkNoteRead(note.id)}
                          className="flex-row items-center"
                        >
                          <Feather name="check" size={14} color="#10b981" />
                          <Text className="text-success-500 text-xs ml-1">
                            Označi pročitano
                          </Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                </View>
              </Card>
            ))}
          </View>
        )}

        {/* Messages/Notes Preview */}
        <View className="px-4 mt-6 mb-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-text-primary font-semibold text-lg">
              Poruke
            </Text>
            <TouchableOpacity onPress={() => router.push("/(app)/(dijete)/poruke")}>
              <Text className="text-primary-500 text-sm">Vidi sve</Text>
            </TouchableOpacity>
          </View>
          <Card className="bg-gray-50">
            <View className="flex-row items-center">
              <View className="bg-primary-100 rounded-full p-3 mr-3">
                <Feather name="mail" size={20} color="#E5A800" />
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
