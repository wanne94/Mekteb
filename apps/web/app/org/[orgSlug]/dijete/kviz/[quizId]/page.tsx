"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/Header";
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import { QuizResults } from "@/components/quiz/QuizResults";
import { useAuth } from "@/hooks/useAuth";
import { useQuizzes, type AttemptWithDetails, type QuizWithDetails } from "@/hooks/useQuizzes";
import { apiClient } from "@/lib/api/client";
import { FileQuestion, Clock, ArrowLeft, PlayCircle } from "lucide-react";
import { toast } from "sonner";

interface PageProps {
  params: Promise<{
    orgSlug: string;
    quizId: string;
  }>;
}

type QuizState = "loading" | "intro" | "playing" | "completed" | "error";

export default function QuizPage({ params }: PageProps) {
  const router = useRouter();
  const { orgSlug, quizId } = React.use(params);
  const { user, isLoading: authLoading, getOrganizationIdBySlug } = useAuth();

  const organizationId = getOrganizationIdBySlug(orgSlug);

  const [quiz, setQuiz] = useState<QuizWithDetails | null>(null);
  const [studentId, setStudentId] = useState<string | null>(null);
  const [quizState, setQuizState] = useState<QuizState>("loading");
  const [currentAttempt, setCurrentAttempt] = useState<AttemptWithDetails | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [attemptsCount, setAttemptsCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const { startAttempt, submitAnswer, completeAttempt, getAttempt } = useQuizzes({
    organizationId: organizationId || undefined,
    autoFetch: false,
  });

  // Fetch quiz and student data
  useEffect(() => {
    async function loadData() {
      if (!organizationId || !user?.id) return;

      try {
        // Fetch student data to get studentId
        const studentData = await apiClient.get<{ id: string }>(
          `/students?organizationId=${organizationId}&userId=${user.id}`
        );
        setStudentId(studentData.id);

        // Fetch quiz
        const quizData = await apiClient.get<QuizWithDetails>(
          `/quizzes/${quizId}?organizationId=${organizationId}`
        );
        setQuiz(quizData);

        // Fetch attempts count
        const attempts = await apiClient.get<Array<{ id: string; studentId: string }>>(
          `/quizzes/${quizId}/attempts`
        );
        const studentAttempts = attempts.filter(
          (a) => a.studentId === studentData.id
        );
        setAttemptsCount(studentAttempts.length);

        setQuizState("intro");
      } catch (err) {
        console.error("Error loading quiz:", err);
        setError("Greska pri ucitavanju kviza");
        setQuizState("error");
      }
    }

    if (!authLoading && organizationId && user?.id) {
      loadData();
    }
  }, [authLoading, organizationId, user?.id, quizId]);

  // Start quiz
  const handleStartQuiz = async () => {
    if (!studentId || !quiz) return;

    try {
      const attempt = await startAttempt(quizId);
      if (attempt) {
        setCurrentAttempt(attempt);
        setCurrentQuestionIndex(0);
        setQuizState("playing");
      } else {
        toast.error("Greska pri pokretanju kviza");
      }
    } catch (err) {
      console.error("Error starting quiz:", err);
      toast.error("Greska pri pokretanju kviza");
    }
  };

  // Submit answer
  const handleAnswer = async (questionId: string, selectedAnswer: number) => {
    if (!currentAttempt) return;

    try {
      await submitAnswer(currentAttempt.id, questionId, selectedAnswer);
    } catch (err) {
      console.error("Error submitting answer:", err);
    }
  };

  // Complete quiz
  const handleComplete = async () => {
    if (!currentAttempt) return;

    try {
      const completed = await completeAttempt(currentAttempt.id);
      if (completed) {
        setCurrentAttempt(completed);
        setAttemptsCount((prev) => prev + 1);
        setQuizState("completed");
      }
    } catch (err) {
      console.error("Error completing quiz:", err);
      toast.error("Greska pri zavrsavanju kviza");
    }
  };

  // Loading state
  if (authLoading || quizState === "loading") {
    return (
      <>
        <Header role="dijete" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Ucitavanje kviza...</p>
          </div>
        </div>
      </>
    );
  }

  // Error state
  if (quizState === "error" || !quiz) {
    return (
      <>
        <Header role="dijete" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-6 text-center">
                <p className="text-red-600 mb-4">{error || "Kviz nije pronadjen"}</p>
                <Button asChild variant="outline">
                  <Link href={`/org/${orgSlug}/dijete`}>
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Nazad
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    );
  }

  const canAttempt = attemptsCount < quiz.maxAttempts;

  return (
    <>
      <Header
        role="dijete"
        userName={user?.name || undefined}
        userEmail={user?.email || undefined}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Intro State */}
          {quizState === "intro" && (
            <>
              <div className="mb-6">
                <Button asChild variant="ghost" size="sm">
                  <Link href={`/org/${orgSlug}/dijete`}>
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Nazad
                  </Link>
                </Button>
              </div>

              <Card>
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4">
                    <FileQuestion className="h-16 w-16 text-blue-600" />
                  </div>
                  <CardTitle className="text-2xl">{quiz.title}</CardTitle>
                  {quiz.description && (
                    <CardDescription className="text-base">
                      {quiz.description}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Quiz Info */}
                  <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-slate-900">
                        {quiz.questions.length}
                      </p>
                      <p className="text-sm text-slate-600">pitanja</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-slate-900">
                        {quiz.timePerQuestion}s
                      </p>
                      <p className="text-sm text-slate-600">po pitanju</p>
                    </div>
                  </div>

                  {/* Attempts Info */}
                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                    <div>
                      <p className="font-medium text-blue-900">Pokusaji</p>
                      <p className="text-sm text-blue-700">
                        Iskoristeno {attemptsCount} od {quiz.maxAttempts}
                      </p>
                    </div>
                    <Badge
                      variant={canAttempt ? "default" : "secondary"}
                      className={canAttempt ? "bg-green-600" : ""}
                    >
                      {canAttempt
                        ? `${quiz.maxAttempts - attemptsCount} preostalo`
                        : "Nema vise pokusaja"}
                    </Badge>
                  </div>

                  {/* Instructions */}
                  <div className="space-y-2 text-sm text-slate-600">
                    <p className="font-medium text-slate-900">Upute:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>
                        Imas {quiz.timePerQuestion} sekundi za svako pitanje
                      </li>
                      <li>Odaberi jedan od ponudjenih odgovora</li>
                      <li>Ako vrijeme istekne, pitanje ce biti preskoceno</li>
                      <li>Na kraju ces vidjeti sve tacne odgovore</li>
                    </ul>
                  </div>

                  {/* Start Button */}
                  {canAttempt ? (
                    <Button
                      onClick={handleStartQuiz}
                      size="lg"
                      className="w-full"
                    >
                      <PlayCircle className="h-5 w-5 mr-2" />
                      Zapocni kviz
                    </Button>
                  ) : (
                    <div className="text-center">
                      <p className="text-slate-600 mb-4">
                        Iskoristio si sve pokusaje za ovaj kviz.
                      </p>
                      <Button asChild variant="outline">
                        <Link href={`/org/${orgSlug}/dijete`}>
                          Nazad na pocetnu
                        </Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </>
          )}

          {/* Playing State */}
          {quizState === "playing" && currentAttempt && quiz && (
            <QuizPlayer
              questions={quiz.questions}
              timePerQuestion={quiz.timePerQuestion}
              onAnswer={handleAnswer}
              onComplete={handleComplete}
              currentQuestionIndex={currentQuestionIndex}
              setCurrentQuestionIndex={setCurrentQuestionIndex}
            />
          )}

          {/* Completed State */}
          {quizState === "completed" && currentAttempt && (
            <QuizResults
              attempt={currentAttempt}
              orgSlug={orgSlug}
              canRetry={attemptsCount < quiz.maxAttempts}
            />
          )}
        </div>
      </div>
    </>
  );
}
