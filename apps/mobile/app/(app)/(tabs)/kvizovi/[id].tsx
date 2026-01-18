import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  BackHandler,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useQuiz, useSubmitQuiz, useStartQuiz, type QuizAnswer } from "@/lib/hooks";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import { QuizLeaderboard } from "@/components/screens/QuizLeaderboard";

/**
 * Quiz Solving Screen
 *
 * Features:
 * - Progress indicator
 * - Question display
 * - Multiple choice or text answers
 * - Navigation (previous/next)
 * - Submit quiz
 */
export default function QuizScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  // State
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [showResults, setShowResults] = useState(false);
  const [quizResult, setQuizResult] = useState<{
    score: number;
    totalQuestions: number;
    correctAnswers: number;
    passed: boolean;
  } | null>(null);

  // Fetch quiz details
  const { data: quiz, isLoading } = useQuiz(id);

  // Mutations
  const startQuiz = useStartQuiz();
  const submitQuiz = useSubmitQuiz();

  // Start quiz on mount if not already started
  useEffect(() => {
    if (quiz && quiz.status === "PENDING") {
      startQuiz.mutate(id);
    }
  }, [quiz?.status, id]);

  // Handle back button press
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (!showResults) {
          Alert.alert(
            "Napusti kviz?",
            "Ako napustis kviz, tvoj napredak nece biti sacuvan.",
            [
              { text: "Ostani", style: "cancel" },
              {
                text: "Napusti",
                style: "destructive",
                onPress: () => router.back(),
              },
            ]
          );
          return true;
        }
        return false;
      }
    );

    return () => backHandler.remove();
  }, [showResults, router]);

  // Handle answer selection
  const handleAnswer = (questionId: string, answer: string | number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  // Navigate to previous question
  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  // Navigate to next question
  const goToNext = () => {
    if (quiz && currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  // Submit quiz
  const handleSubmit = async () => {
    if (!quiz) return;

    // Check if all questions are answered
    const unanswered = quiz.questions.filter((q) => answers[q.id] === undefined);
    if (unanswered.length > 0) {
      Alert.alert(
        "Nedovrseno",
        `Imas jos ${unanswered.length} neodgovorenih pitanja. Zelis li ipak predati kviz?`,
        [
          { text: "Ne", style: "cancel" },
          {
            text: "Da, predaj",
            onPress: () => submitQuizAnswers(),
          },
        ]
      );
      return;
    }

    Alert.alert(
      "Predaj kviz",
      "Jesi li siguran da zelis predati kviz? Neces moci promijeniti odgovore.",
      [
        { text: "Ne", style: "cancel" },
        {
          text: "Da, predaj",
          onPress: () => submitQuizAnswers(),
        },
      ]
    );
  };

  // Actually submit the quiz
  const submitQuizAnswers = async () => {
    if (!quiz) return;

    try {
      const quizAnswers: QuizAnswer[] = Object.entries(answers).map(
        ([questionId, answer]) => ({
          questionId,
          answer,
        })
      );

      const result = await submitQuiz.mutateAsync({
        quizId: id,
        answers: quizAnswers,
      });

      setQuizResult(result.data);
      setShowResults(true);
    } catch (error) {
      Alert.alert("Greska", "Doslo je do greske prilikom predaje kviza.");
    }
  };

  // Loading state
  if (isLoading && !quiz) {
    return <LoadingScreen message="Ucitavanje kviza..." />;
  }

  // Not found state
  if (!quiz) {
    return (
      <SafeAreaView className="flex-1 bg-background-light">
        <View className="flex-1 items-center justify-center p-6">
          <Feather name="alert-circle" size={48} color="#94a3b8" />
          <Text className="text-text-primary text-xl font-bold text-center mt-4">
            Kviz nije pronadjen
          </Text>
          <Button className="mt-4" onPress={() => router.back()}>
            Nazad na listu
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  // Results Screen
  if (showResults && quizResult) {
    const isPassed = quizResult.passed;

    return (
      <SafeAreaView className="flex-1 bg-background-light" edges={["top"]}>
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 24 }}
        >
          {/* Result Header */}
          <View className="items-center mb-6">
            {/* Result Icon */}
            <View
              className={`rounded-full p-6 mb-4 ${
                isPassed ? "bg-success-100" : "bg-warning-100"
              }`}
            >
              <Feather
                name={isPassed ? "award" : "refresh-cw"}
                size={48}
                color={isPassed ? "#10b981" : "#f59e0b"}
              />
            </View>

            {/* Result Text */}
            <Text className="text-text-primary text-2xl font-bold text-center mb-2">
              {isPassed ? "Cestitamo!" : "Pokusaj ponovo"}
            </Text>
            <Text className="text-text-secondary text-center">
              {isPassed
                ? "Uspjesno si zavrsio kviz!"
                : "Ne brini, mozes uvijek pokusati ponovo."}
            </Text>
          </View>

          {/* Score Card */}
          <Card elevated className="w-full mb-6">
            <View className="items-center">
              <Text
                className={`text-5xl font-bold ${
                  isPassed ? "text-success-600" : "text-warning-600"
                }`}
              >
                {quizResult.score}%
              </Text>
              <Text className="text-text-secondary mt-2">
                {quizResult.correctAnswers} od {quizResult.totalQuestions} tacnih
                odgovora
              </Text>
            </View>
          </Card>

          {/* Leaderboard */}
          <View className="mb-6">
            <QuizLeaderboard quizId={id} maxEntries={5} />
          </View>

          {/* Actions */}
          <View className="gap-3">
            <Button onPress={() => router.back()}>Zavrsi</Button>
            {!isPassed && (
              <Button
                variant="outline"
                onPress={() => {
                  setShowResults(false);
                  setAnswers({});
                  setCurrentQuestion(0);
                  setQuizResult(null);
                }}
              >
                Pokusaj ponovo
              </Button>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Current question
  const question = quiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;
  const isAnswered = answers[question.id] !== undefined;
  const isLastQuestion = currentQuestion === quiz.questions.length - 1;

  return (
    <SafeAreaView className="flex-1 bg-background-light" edges={["top"]}>
      {/* Header */}
      <View className="px-4 py-3 bg-white border-b border-border">
        <View className="flex-row items-center justify-between mb-3">
          <TouchableOpacity
            onPress={() => {
              Alert.alert(
                "Napusti kviz?",
                "Ako napustis kviz, tvoj napredak nece biti sacuvan.",
                [
                  { text: "Ostani", style: "cancel" },
                  {
                    text: "Napusti",
                    style: "destructive",
                    onPress: () => router.back(),
                  },
                ]
              );
            }}
            className="p-2 -ml-2"
          >
            <Feather name="x" size={24} color="#1e293b" />
          </TouchableOpacity>
          <Text className="text-text-primary font-semibold">
            Pitanje {currentQuestion + 1} od {quiz.questions.length}
          </Text>
          <View className="w-8" />
        </View>

        {/* Progress Bar */}
        <Progress value={progress} className="h-2" />
      </View>

      {/* Question Content */}
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16 }}
      >
        {/* Quiz Title */}
        <Text className="text-text-secondary text-sm mb-2">{quiz.title}</Text>

        {/* Question Text */}
        <Text className="text-text-primary text-xl font-semibold mb-6">
          {question.question}
        </Text>

        {/* Answer Options */}
        {question.type === "MULTIPLE_CHOICE" && question.options && (
          <View className="gap-3">
            {question.options.map((option, index) => {
              const isSelected = answers[question.id] === index;

              return (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleAnswer(question.id, index)}
                  activeOpacity={0.7}
                >
                  <Card
                    className={`flex-row items-center ${
                      isSelected ? "border-2 border-primary-500" : ""
                    }`}
                  >
                    {/* Option Letter */}
                    <View
                      className={`w-8 h-8 rounded-full items-center justify-center mr-3 ${
                        isSelected ? "bg-primary-500" : "bg-surface"
                      }`}
                    >
                      <Text
                        className={`font-semibold ${
                          isSelected ? "text-white" : "text-text-secondary"
                        }`}
                      >
                        {String.fromCharCode(65 + index)}
                      </Text>
                    </View>

                    {/* Option Text */}
                    <Text
                      className={`flex-1 text-base ${
                        isSelected
                          ? "text-primary-700 font-medium"
                          : "text-text-primary"
                      }`}
                    >
                      {option}
                    </Text>

                    {/* Checkmark */}
                    {isSelected && (
                      <Feather name="check-circle" size={20} color="#E5A800" />
                    )}
                  </Card>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* Text Input (for TEXT type questions) */}
        {question.type === "TEXT" && (
          <Card>
            <Text className="text-text-secondary text-sm mb-2">
              Upisi svoj odgovor:
            </Text>
            {/* Note: Using a simple text display for now */}
            <Text className="text-text-primary">
              {answers[question.id] || "Klikni za unos odgovora"}
            </Text>
          </Card>
        )}
      </ScrollView>

      {/* Footer Navigation */}
      <View className="px-4 py-4 bg-white border-t border-border">
        <View className="flex-row gap-3">
          {/* Previous Button */}
          <Button
            variant="outline"
            onPress={goToPrevious}
            disabled={currentQuestion === 0}
            className="flex-1"
          >
            Prethodno
          </Button>

          {/* Next / Submit Button */}
          {isLastQuestion ? (
            <Button
              onPress={handleSubmit}
              isLoading={submitQuiz.isPending}
              className="flex-1"
            >
              Zavrsi kviz
            </Button>
          ) : (
            <Button onPress={goToNext} className="flex-1">
              Sljedece
            </Button>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
