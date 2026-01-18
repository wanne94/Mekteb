import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  BackHandler,
  Platform,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useQuiz, useSubmitQuiz, type QuizAnswer, type QuizQuestionResult } from "@/lib/hooks";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import { QuizLeaderboard } from "@/components/screens/QuizLeaderboard";

/**
 * Cross-platform confirm dialog
 */
const confirmDialog = (
  title: string,
  message: string,
  onConfirm: () => void,
  onCancel?: () => void
) => {
  if (Platform.OS === "web") {
    // Use window.confirm for web
    const confirmed = window.confirm(`${title}\n\n${message}`);
    if (confirmed) {
      onConfirm();
    } else if (onCancel) {
      onCancel();
    }
  } else {
    // Use Alert for native
    Alert.alert(title, message, [
      { text: "Ne", style: "cancel", onPress: onCancel },
      { text: "Da, predaj", onPress: onConfirm },
    ]);
  }
};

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
    totalScore: number;
    maxScore: number;
    percentage: number;
    correctCount: number;
    totalQuestions: number;
    questions: QuizQuestionResult[];
  } | null>(null);
  const [isRetrying, setIsRetrying] = useState(false);

  // Fetch quiz details
  const { data: quiz, isLoading, refetch } = useQuiz(id);

  // Mutations
  const submitQuiz = useSubmitQuiz();

  // NOTE: startQuiz functionality disabled - endpoint doesn't exist yet
  // Quiz status will be updated on submit

  // Handle back button press
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (!showResults) {
          confirmDialog(
            "Napusti kviz?",
            "Ako napustis kviz, tvoj napredak nece biti sacuvan.",
            () => router.back()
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
    console.log("📝 Answer selected:", { questionId, answer });
    setAnswers((prev) => {
      const newAnswers = {
        ...prev,
        [questionId]: answer,
      };
      console.log("📋 All answers now:", newAnswers);
      return newAnswers;
    });
  };

  // Navigate to previous question
  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  // Navigate to next question
  const goToNext = () => {
    console.log("➡️ goToNext called, current:", currentQuestion);
    if (quiz && currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      console.log("✅ Moving to next question");
    } else {
      console.log("❌ Already at last question or no quiz");
    }
  };

  // Submit quiz
  const handleSubmit = async () => {
    console.log("🎯 handleSubmit called");
    console.log("📋 Quiz exists:", !!quiz);
    console.log("📝 Current answers:", answers);

    if (!quiz) {
      console.log("❌ No quiz, returning");
      return;
    }

    // Check if all questions are answered
    const unanswered = quiz.questions.filter((q) => answers[q.id] === undefined);
    console.log("❓ Unanswered questions:", unanswered.length);

    if (unanswered.length > 0) {
      console.log("⚠️ Showing unanswered alert");
      confirmDialog(
        "Nedovrseno",
        `Imas jos ${unanswered.length} neodgovorenih pitanja. Zelis li ipak predati kviz?`,
        () => {
          console.log("✅ User confirmed submit with missing answers");
          submitQuizAnswers();
        }
      );
      return;
    }

    console.log("✅ All questions answered, showing confirmation alert");
    confirmDialog(
      "Predaj kviz",
      "Jesi li siguran da zelis predati kviz? Neces moci promijeniti odgovore.",
      () => {
        console.log("✅ User confirmed submit");
        submitQuizAnswers();
      },
      () => console.log("❌ User cancelled")
    );
  };

  // Actually submit the quiz
  const submitQuizAnswers = async () => {
    console.log("🚀 submitQuizAnswers called");
    console.log("📋 Quiz:", quiz);
    console.log("🎯 Quiz attemptId:", quiz?.attemptId);
    console.log("📝 Answers:", answers);

    if (!quiz || !quiz.attemptId) {
      console.log("❌ Missing quiz or attemptId, returning early");
      return;
    }

    try {
      const quizAnswers: QuizAnswer[] = Object.entries(answers).map(
        ([questionId, answer]) => ({
          questionId,
          answer,
        })
      );

      console.log("📤 Submitting quiz with:", {
        quizId: id,
        attemptId: quiz.attemptId,
        answers: quizAnswers,
      });

      const result = await submitQuiz.mutateAsync({
        quizId: id,
        attemptId: quiz.attemptId,
        answers: quizAnswers,
      });

      console.log("✅ Submit successful:", result);
      console.log("📊 Results:", result.results);

      setQuizResult(result.results);
      setShowResults(true);
    } catch (error) {
      console.error("❌ Submit error:", error);
      if (Platform.OS === "web") {
        window.alert("Greška: Došlo je do greške prilikom predaje kviza.");
      } else {
        Alert.alert("Greska", "Doslo je do greske prilikom predaje kviza.");
      }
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
    const isPassed = quizResult.percentage >= 60; // 60% is passing grade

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
                {quizResult.percentage}%
              </Text>
              <Text className="text-text-secondary mt-2">
                {quizResult.correctCount} od {quizResult.totalQuestions} tacnih
                odgovora
              </Text>
              <Text className="text-text-secondary text-sm mt-1">
                {quizResult.totalScore} / {quizResult.maxScore} bodova
              </Text>
            </View>
          </Card>

          {/* Detailed Question Results */}
          <View className="mb-6">
            <Text className="text-text-primary text-lg font-bold mb-4">
              Pregled odgovora
            </Text>

            {quizResult.questions.map((q, index) => (
              <Card key={q.questionId} className="mb-3">
                {/* Question Header */}
                <View className="flex-row items-center mb-3">
                  <Text className="text-text-primary text-base font-semibold mr-3">
                    {index + 1}
                  </Text>
                  <Text
                    className={`text-sm font-medium flex-1 ${
                      q.isCorrect ? "text-success-600" : "text-error-600"
                    }`}
                  >
                    {q.isCorrect ? "✓ Tačan odgovor" : "✗ Netačan odgovor"}
                  </Text>
                  <Text
                    className={`text-sm font-medium ${
                      q.isCorrect ? "text-success-600" : "text-error-600"
                    }`}
                  >
                    {q.pointsEarned}/{q.maxPoints} bod
                  </Text>
                </View>

                {/* Question Text */}
                <Text className="text-text-primary font-medium mb-3">
                  {q.questionText}
                </Text>

                {/* Options */}
                <View className="gap-2">
                  {q.options.map((option, optIndex) => {
                    const isSelected = q.selectedAnswer === optIndex;
                    const isCorrect = q.correctAnswer === optIndex;
                    const showOption = isSelected || isCorrect;

                    // Only show selected and correct options prominently
                    // Others are dimmed/hidden for cleaner view
                    if (!showOption) {
                      return (
                        <View
                          key={optIndex}
                          className="p-3 rounded-lg bg-gray-50 opacity-50"
                        >
                          <View className="flex-row items-center">
                            <View className="w-6 h-6 rounded-full items-center justify-center mr-3 bg-gray-200">
                              <Text className="text-xs font-semibold text-gray-500">
                                {String.fromCharCode(65 + optIndex)}
                              </Text>
                            </View>
                            <Text className="flex-1 text-gray-400">{option}</Text>
                          </View>
                        </View>
                      );
                    }

                    // Styling for selected/correct options
                    const isCorrectAnswer = isCorrect && isSelected;
                    const isWrongAnswer = isSelected && !isCorrect;
                    const isUnselectedCorrect = isCorrect && !isSelected;

                    return (
                      <View
                        key={optIndex}
                        className={`p-4 rounded-xl ${
                          isCorrectAnswer
                            ? "bg-success-50 border-2 border-success-400"
                            : isWrongAnswer
                            ? "bg-error-50 border-2 border-error-400"
                            : "bg-success-50 border-2 border-success-400"
                        }`}
                      >
                        <View className="flex-row items-center">
                          {/* Option Letter Badge */}
                          <View
                            className={`w-8 h-8 rounded-full items-center justify-center mr-3 ${
                              isCorrect ? "bg-success-500" : "bg-error-500"
                            }`}
                          >
                            <Text className="text-sm font-bold text-white">
                              {String.fromCharCode(65 + optIndex)}
                            </Text>
                          </View>

                          {/* Option Text */}
                          <Text
                            className={`flex-1 font-medium ${
                              isCorrect ? "text-success-700" : "text-error-700"
                            }`}
                          >
                            {option}
                          </Text>

                          {/* Status Icon */}
                          <View
                            className={`w-8 h-8 rounded-full items-center justify-center ${
                              isCorrect ? "bg-success-500" : "bg-error-500"
                            }`}
                          >
                            <Feather
                              name={isCorrect ? "check" : "x"}
                              size={18}
                              color="white"
                            />
                          </View>
                        </View>

                        {/* Status Label */}
                        <View className="mt-2 ml-11">
                          {isCorrectAnswer && (
                            <Text className="text-sm font-semibold text-success-600">
                              ✓ Tvoj odgovor - Tačno!
                            </Text>
                          )}
                          {isWrongAnswer && (
                            <Text className="text-sm font-semibold text-error-600">
                              ✗ Tvoj odgovor - Netačno
                            </Text>
                          )}
                          {isUnselectedCorrect && (
                            <Text className="text-sm font-semibold text-success-600">
                              ✓ Tačan odgovor
                            </Text>
                          )}
                        </View>
                      </View>
                    );
                  })}
                </View>
              </Card>
            ))}
          </View>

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
                isLoading={isRetrying}
                onPress={async () => {
                  setIsRetrying(true);
                  try {
                    // First refetch quiz to get a new attemptId
                    // This must happen BEFORE resetting state to avoid using old attemptId
                    await refetch();
                    // Then reset local state
                    setShowResults(false);
                    setAnswers({});
                    setCurrentQuestion(0);
                    setQuizResult(null);
                  } finally {
                    setIsRetrying(false);
                  }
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
              confirmDialog(
                "Napusti kviz?",
                "Ako napustis kviz, tvoj napredak nece biti sacuvan.",
                () => router.back()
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
          {question.questionText}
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
