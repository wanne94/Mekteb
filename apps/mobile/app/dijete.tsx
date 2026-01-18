import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { Card } from "@/components/ui/Card";
import { formatDateShort } from "@/lib/utils/helpers";

/**
 * Mock data za development
 */
const MOCK_STUDENT = {
  firstName: "Ahmed",
  lastName: "Kovačević",
  stepen: 2,
};

const MOCK_PROGRESS = {
  stepen1: { completed: 23, total: 23 },
  stepen2: { completed: 15, total: 28 },
  stepen3: { completed: 0, total: 50 },
  stepen4: { completed: 0, total: 14 },
};

const MOCK_ACTIVITIES = [
  { id: "1", type: "lesson", title: "Sura Ihlas", description: "Završena lekcija", date: new Date() },
  { id: "2", type: "quiz", title: "Kviz: Arapska slova", description: "Rezultat: 85%", date: new Date(Date.now() - 86400000) },
  { id: "3", type: "lesson", title: "Ba - ب", description: "Završena lekcija", date: new Date(Date.now() - 172800000) },
];

/**
 * DIJETE Dashboard Screen - Development Mode
 */
export default function DijeteDashboard() {
  const router = useRouter();

  const handleBackToLogin = () => {
    router.replace("/(auth)/login");
  };

  const currentStepen = MOCK_STUDENT.stepen;
  const currentProgress = MOCK_PROGRESS[`stepen${currentStepen}` as keyof typeof MOCK_PROGRESS];
  const progressPercent = Math.round((currentProgress.completed / currentProgress.total) * 100);

  return (
    <SafeAreaView className="flex-1 bg-background-light" edges={["top"]}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-4 pt-4 pb-2">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-text-secondary text-base">Selam alejkum,</Text>
              <Text className="text-text-primary text-2xl font-bold">
                {MOCK_STUDENT.firstName}
              </Text>
            </View>
            <TouchableOpacity
              onPress={handleBackToLogin}
              className="bg-error-100 p-3 rounded-full"
            >
              <Feather name="log-out" size={20} color="#ef4444" />
            </TouchableOpacity>
          </View>
        </View>

        {/* DEV MODE Banner */}
        <View className="px-4 mb-4">
          <View className="bg-blue-100 border border-blue-400 rounded-lg p-3 flex-row items-center">
            <Feather name="check-circle" size={16} color="#CA8A04" />
            <Text className="text-blue-800 text-sm ml-2 font-medium">
              DIJETE Dashboard - Dev Mode
            </Text>
          </View>
        </View>

        {/* Current Stepen Progress */}
        <View className="px-4">
          <Card className="bg-primary-500">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-white/80 text-sm">Trenutni stepen</Text>
                <Text className="text-white text-2xl font-bold">
                  {currentStepen}. Stepen
                </Text>
                <Text className="text-white/80 text-sm mt-1">
                  {currentProgress.completed}/{currentProgress.total} lekcija
                </Text>
              </View>
              <View className="items-center">
                <Text className="text-white text-4xl font-bold">
                  {progressPercent}%
                </Text>
                <Text className="text-white/80 text-xs">završeno</Text>
              </View>
            </View>
            <View className="mt-4 bg-white/30 rounded-full h-3">
              <View
                className="bg-white rounded-full h-3"
                style={{ width: `${progressPercent}%` }}
              />
            </View>
          </Card>
        </View>

        {/* Progress by Stepen */}
        <View className="px-4 mt-6">
          <Text className="text-text-primary font-semibold text-lg mb-3">
            Napredak po stepenima
          </Text>
          <View className="flex-row flex-wrap">
            {[1, 2, 3, 4].map((stepen) => {
              const progress = MOCK_PROGRESS[`stepen${stepen}` as keyof typeof MOCK_PROGRESS];
              const percent = Math.round((progress.completed / progress.total) * 100);
              const isActive = stepen === currentStepen;
              const isCompleted = percent === 100;
              const isLocked = stepen > currentStepen;

              return (
                <View key={stepen} className="w-1/2 p-1">
                  <Card
                    className={`${isActive ? "border-2 border-primary-500" : ""} ${
                      isLocked ? "opacity-50" : ""
                    }`}
                  >
                    <View className="flex-row items-center justify-between mb-2">
                      <Text className="text-text-primary font-semibold">
                        {stepen}. Stepen
                      </Text>
                      {isCompleted && (
                        <Feather name="check-circle" size={16} color="#10b981" />
                      )}
                      {isLocked && (
                        <Feather name="lock" size={16} color="#94a3b8" />
                      )}
                    </View>
                    <Text className="text-text-secondary text-xs mb-2">
                      {progress.completed}/{progress.total} lekcija
                    </Text>
                    <View className="bg-gray-200 rounded-full h-2">
                      <View
                        className={`rounded-full h-2 ${
                          isCompleted ? "bg-success-500" : "bg-primary-500"
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </View>
                  </Card>
                </View>
              );
            })}
          </View>
        </View>

        {/* Quick Actions */}
        <View className="px-4 mt-6">
          <Text className="text-text-primary font-semibold text-lg mb-3">
            Brze akcije
          </Text>
          <View className="flex-row gap-3">
            <TouchableOpacity className="flex-1" onPress={() => {}}>
              <Card className="items-center py-4">
                <View className="bg-primary-100 rounded-full p-3 mb-2">
                  <Feather name="book-open" size={24} color="#E5A800" />
                </View>
                <Text className="text-text-primary font-medium">Nova lekcija</Text>
              </Card>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1" onPress={() => {}}>
              <Card className="items-center py-4">
                <View className="bg-success-100 rounded-full p-3 mb-2">
                  <Feather name="check-square" size={24} color="#10b981" />
                </View>
                <Text className="text-text-primary font-medium">Moji kvizovi</Text>
              </Card>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Activity */}
        <View className="px-4 mt-6 mb-6">
          <Text className="text-text-primary font-semibold text-lg mb-3">
            Nedavne aktivnosti
          </Text>
          <Card>
            {MOCK_ACTIVITIES.map((activity, index) => (
              <View
                key={activity.id}
                className={`flex-row items-center py-3 ${
                  index !== MOCK_ACTIVITIES.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <View
                  className={`rounded-full p-2 mr-3 ${
                    activity.type === "lesson" ? "bg-primary-100" : "bg-success-100"
                  }`}
                >
                  <Feather
                    name={activity.type === "lesson" ? "book-open" : "check-square"}
                    size={16}
                    color={activity.type === "lesson" ? "#E5A800" : "#10b981"}
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-text-primary font-medium">{activity.title}</Text>
                  <Text className="text-text-secondary text-sm">{activity.description}</Text>
                </View>
                <Text className="text-text-secondary text-xs">
                  {formatDateShort(activity.date)}
                </Text>
              </View>
            ))}
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
