"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/EmptyState";
import { useQuizzes, type QuizWithDetails } from "@/hooks/useQuizzes";
import { FileQuestion, Clock, PlayCircle, CheckCircle, Trophy } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { bs, de } from "date-fns/locale";
import { useLanguage } from "@/lib/contexts/LanguageContext";

interface AvailableQuizzesProps {
  organizationId: string;
  studentId: string;
  orgSlug: string;
}

interface QuizWithAttempts extends QuizWithDetails {
  attempts?: Array<{
    id: string;
    status: string;
    totalScore: number;
    maxScore: number;
  }>;
}

export function AvailableQuizzes({
  organizationId,
  studentId,
  orgSlug,
}: AvailableQuizzesProps) {
  const { t, locale } = useLanguage();
  const dateLocale = locale === "de" ? de : bs;
  const { quizzes, loading, error } = useQuizzes({
    organizationId,
    studentId,
    autoFetch: true,
  });

  // Debug log
  console.log('[AvailableQuizzes] Props and state:', {
    organizationId,
    studentId,
    quizzesCount: quizzes?.length,
    loading,
    error,
    quizTitles: quizzes?.map(q => q.title)
  });

  if (loading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-slate-600">{t("availableQuizzes.loading")}</p>
        </CardContent>
      </Card>
    );
  }

  if (quizzes.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{t("availableQuizzes.title")}</CardTitle>
          <CardDescription>{t("availableQuizzes.subtitle")}</CardDescription>
        </CardHeader>
        <CardContent>
          <EmptyState
            icon={FileQuestion}
            title={String(t("availableQuizzes.noQuizzes"))}
            description={String(t("availableQuizzes.noQuizzesDesc"))}
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{t("availableQuizzes.title")}</CardTitle>
            <CardDescription>{t("availableQuizzes.subtitle")}</CardDescription>
          </div>
          <Badge variant="secondary">{quizzes.length} {t("availableQuizzes.available")}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {(quizzes as QuizWithAttempts[]).map((quiz) => {
            const completedAttempts = quiz.attempts?.filter(
              (a) => a.status === "COMPLETED"
            ) || [];
            const hasCompleted = completedAttempts.length > 0;
            const bestScore = hasCompleted
              ? Math.max(...completedAttempts.map((a) => a.totalScore))
              : 0;
            const maxScore = quiz.attempts?.[0]?.maxScore ||
              quiz.questions.reduce((sum, q) => sum + (q.points || 1), 0);
            const attemptsLeft = quiz.maxAttempts - (quiz.attempts?.length || 0);
            const canAttempt = attemptsLeft > 0;

            return (
              <div
                key={quiz.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-lg">{quiz.title}</h3>
                    {hasCompleted && (
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {t("availableQuizzes.completed")}
                      </Badge>
                    )}
                  </div>
                  {quiz.description && (
                    <p className="text-sm text-slate-600 mb-2">
                      {quiz.description}
                    </p>
                  )}
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <FileQuestion className="h-4 w-4" />
                      {quiz.questions.length} {t("availableQuizzes.questions")}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {quiz.timePerQuestion}{t("availableQuizzes.secondsPerQuestion")}
                    </span>
                    {hasCompleted && (
                      <span className="flex items-center gap-1">
                        <Trophy className="h-4 w-4 text-yellow-500" />
                        {t("availableQuizzes.best")}: {bestScore}/{maxScore}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-2">
                    {quiz.razred.naziv} - {quiz.mualim.firstName} {quiz.mualim.lastName}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  {canAttempt ? (
                    <>
                      <Button asChild>
                        <Link href={`/org/${orgSlug}/dijete/kviz/${quiz.id}`}>
                          <PlayCircle className="h-4 w-4 mr-2" />
                          {hasCompleted ? t("availableQuizzes.tryAgain") : t("availableQuizzes.start")}
                        </Link>
                      </Button>
                      <span className="text-xs text-slate-500">
                        {String(t("availableQuizzes.attemptsLeft")).replace("{left}", String(attemptsLeft)).replace("{max}", String(quiz.maxAttempts))}
                      </span>
                    </>
                  ) : (
                    <div className="text-right">
                      <Badge variant="secondary">{t("availableQuizzes.allAttemptsUsed")}</Badge>
                      {hasCompleted && (
                        <p className="text-sm text-slate-600 mt-2">
                          {t("availableQuizzes.result")}: {bestScore}/{maxScore} (
                          {Math.round((bestScore / maxScore) * 100)}%)
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
