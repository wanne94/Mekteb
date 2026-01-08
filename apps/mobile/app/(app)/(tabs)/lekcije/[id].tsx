import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useLesson, useMarkLessonComplete } from "@/lib/hooks";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import { getStepenLabel } from "@/lib/constants";

/**
 * Material type icon mapping
 */
function getMaterialIcon(
  type: "PDF" | "VIDEO" | "IMAGE" | "AUDIO"
): "file-text" | "play-circle" | "image" | "headphones" {
  switch (type) {
    case "PDF":
      return "file-text";
    case "VIDEO":
      return "play-circle";
    case "IMAGE":
      return "image";
    case "AUDIO":
      return "headphones";
    default:
      return "file-text";
  }
}

/**
 * Material type color mapping
 */
function getMaterialColor(type: "PDF" | "VIDEO" | "IMAGE" | "AUDIO"): string {
  switch (type) {
    case "PDF":
      return "#ef4444";
    case "VIDEO":
      return "#8b5cf6";
    case "IMAGE":
      return "#10b981";
    case "AUDIO":
      return "#f59e0b";
    default:
      return "#64748b";
  }
}

/**
 * Lesson Detail Screen
 *
 * Displays:
 * - Lesson title and description
 * - Stepen badge
 * - Materials list
 * - Mark as complete button
 */
export default function LessonDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  // Fetch lesson details
  const { data: lesson, isLoading } = useLesson(id);

  // Mark complete mutation
  const markComplete = useMarkLessonComplete();

  // Handle mark as complete
  const handleMarkComplete = async () => {
    if (!id) return;

    try {
      await markComplete.mutateAsync(id);
      Alert.alert(
        "Uspjesno!",
        "Lekcija je oznacena kao zavrsena.",
        [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        "Greska",
        "Doslo je do greske prilikom oznacavanja lekcije."
      );
    }
  };

  // Handle material press
  const handleMaterialPress = async (url: string, title: string) => {
    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
      } else {
        Alert.alert("Greska", "Nije moguce otvoriti ovaj materijal.");
      }
    } catch (error) {
      Alert.alert("Greska", "Doslo je do greske prilikom otvaranja materijala.");
    }
  };

  // Loading state
  if (isLoading && !lesson) {
    return <LoadingScreen message="Ucitavanje lekcije..." />;
  }

  // Not found state
  if (!lesson) {
    return (
      <SafeAreaView className="flex-1 bg-background-light">
        <View className="flex-1 items-center justify-center p-6">
          <Feather name="alert-circle" size={48} color="#94a3b8" />
          <Text className="text-text-primary text-xl font-bold text-center mt-4">
            Lekcija nije pronadjena
          </Text>
          <Button className="mt-4" onPress={() => router.back()}>
            Nazad na listu
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background-light" edges={["top"]}>
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 bg-white border-b border-border">
        <TouchableOpacity
          onPress={() => router.back()}
          className="p-2 -ml-2 mr-2"
        >
          <Feather name="arrow-left" size={24} color="#1e293b" />
        </TouchableOpacity>
        <View className="flex-1">
          <Text className="text-text-primary font-semibold text-lg" numberOfLines={1}>
            Lekcija {lesson.orderIndex}
          </Text>
        </View>
        {lesson.isCompleted && (
          <View className="bg-success-100 rounded-full p-2">
            <Feather name="check" size={20} color="#10b981" />
          </View>
        )}
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Lesson Info */}
        <View className="px-4 py-4">
          <Badge variant="primary" className="self-start mb-3">
            {getStepenLabel(lesson.stepen)}
          </Badge>

          <Text className="text-text-primary text-2xl font-bold mb-2">
            {lesson.title}
          </Text>

          {lesson.description && (
            <Text className="text-text-secondary text-base leading-6">
              {lesson.description}
            </Text>
          )}

          {/* Completion Status */}
          {lesson.isCompleted && lesson.completedAt && (
            <View className="flex-row items-center mt-4 p-3 bg-success-50 rounded-lg">
              <Feather name="check-circle" size={20} color="#10b981" />
              <Text className="text-success-700 ml-2">
                Zavrseno{" "}
                {new Date(lesson.completedAt).toLocaleDateString("bs-BA", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </Text>
            </View>
          )}
        </View>

        {/* Materials Section */}
        {lesson.materials && lesson.materials.length > 0 && (
          <View className="px-4 mt-2">
            <Text className="text-text-primary font-semibold text-lg mb-3">
              Materijali
            </Text>

            {lesson.materials.map((material) => (
              <TouchableOpacity
                key={material.id}
                onPress={() => handleMaterialPress(material.url, material.title)}
                activeOpacity={0.7}
              >
                <Card className="mb-3 flex-row items-center">
                  {/* Icon */}
                  <View
                    className="rounded-lg p-3 mr-3"
                    style={{ backgroundColor: `${getMaterialColor(material.type)}20` }}
                  >
                    <Feather
                      name={getMaterialIcon(material.type)}
                      size={24}
                      color={getMaterialColor(material.type)}
                    />
                  </View>

                  {/* Content */}
                  <View className="flex-1">
                    <Text
                      className="text-text-primary font-medium text-base"
                      numberOfLines={2}
                    >
                      {material.title}
                    </Text>
                    <Text className="text-text-secondary text-sm">
                      {material.type}
                    </Text>
                  </View>

                  {/* Arrow */}
                  <Feather name="external-link" size={20} color="#94a3b8" />
                </Card>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Empty Materials State */}
        {(!lesson.materials || lesson.materials.length === 0) && (
          <View className="px-4 mt-2">
            <Card className="items-center py-6">
              <Feather name="folder" size={32} color="#94a3b8" />
              <Text className="text-text-secondary mt-2">
                Nema dostupnih materijala
              </Text>
            </Card>
          </View>
        )}
      </ScrollView>

      {/* Footer - Mark Complete Button */}
      {!lesson.isCompleted && (
        <View className="px-4 py-4 bg-white border-t border-border">
          <Button
            onPress={handleMarkComplete}
            isLoading={markComplete.isPending}
            className="w-full"
          >
            Oznaci kao zavrseno
          </Button>
        </View>
      )}
    </SafeAreaView>
  );
}
