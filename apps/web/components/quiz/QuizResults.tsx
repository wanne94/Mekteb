"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { AttemptWithDetails } from "@/hooks/useQuizzes";
import { CheckCircle, XCircle, Trophy, Home, RotateCcw } from "lucide-react";

interface QuizResultsProps {
  attempt: AttemptWithDetails;
  orgSlug: string;
  canRetry: boolean;
}

export function QuizResults({ attempt, orgSlug, canRetry }: QuizResultsProps) {
  const percentage = Math.round((attempt.totalScore / attempt.maxScore) * 100);

  const getResultMessage = () => {
    if (percentage >= 90) return "Odlicno!";
    if (percentage >= 70) return "Vrlo dobro!";
    if (percentage >= 50) return "Dobro!";
    return "Treba jos vjezbe";
  };

  const getResultColor = () => {
    if (percentage >= 90) return "text-green-600";
    if (percentage >= 70) return "text-blue-600";
    if (percentage >= 50) return "text-yellow-600";
    return "text-red-600";
  };

  const getResultBg = () => {
    if (percentage >= 90) return "bg-green-50 border-green-200";
    if (percentage >= 70) return "bg-blue-50 border-blue-200";
    if (percentage >= 50) return "bg-yellow-50 border-yellow-200";
    return "bg-red-50 border-red-200";
  };

  // Sort answers by question order
  const sortedAnswers = [...attempt.answers].sort(
    (a, b) => a.question.orderIndex - b.question.orderIndex
  );

  return (
    <div className="space-y-6">
      {/* Score Card */}
      <Card className={`border-2 ${getResultBg()}`}>
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <Trophy className="h-16 w-16 mx-auto text-yellow-500" />
            <h2 className={`text-3xl font-bold ${getResultColor()}`}>
              {getResultMessage()}
            </h2>
            <div className="text-5xl font-bold text-slate-900">
              {attempt.totalScore}/{attempt.maxScore}
            </div>
            <p className="text-lg text-slate-600">
              Osvojio si <span className="font-semibold">{percentage}%</span> bodova
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Answers Review */}
      <Card>
        <CardHeader>
          <CardTitle>Pregled odgovora</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {sortedAnswers.map((answer, index) => {
            const question = answer.question;
            const options = question.options as string[];
            const userAnswer = answer.selectedAnswer;
            const correctAnswer = question.correctAnswer;

            return (
              <div
                key={answer.id}
                className={`p-4 rounded-lg border-2 ${
                  answer.isCorrect
                    ? "bg-green-50 border-green-200"
                    : "bg-red-50 border-red-200"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="text-sm font-medium text-slate-500">
                    Pitanje {index + 1}
                  </span>
                  <Badge
                    variant={answer.isCorrect ? "default" : "destructive"}
                    className={answer.isCorrect ? "bg-green-600" : ""}
                  >
                    {answer.isCorrect ? (
                      <>
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Tacno (+{answer.pointsEarned})
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3 w-3 mr-1" />
                        Netacno
                      </>
                    )}
                  </Badge>
                </div>

                <p className="font-medium text-slate-900 mb-3">
                  {question.questionText}
                </p>

                <div className="space-y-2">
                  {options.map((option, optIndex) => {
                    const isCorrect = optIndex === correctAnswer;
                    const isUserAnswer = optIndex === userAnswer;
                    const isWrongAnswer = isUserAnswer && !answer.isCorrect;

                    let bgColor = "bg-white";
                    let borderColor = "border-slate-200";
                    let icon = null;

                    if (isCorrect) {
                      bgColor = "bg-green-100";
                      borderColor = "border-green-400";
                      icon = <CheckCircle className="h-4 w-4 text-green-600" />;
                    } else if (isWrongAnswer) {
                      bgColor = "bg-red-100";
                      borderColor = "border-red-400";
                      icon = <XCircle className="h-4 w-4 text-red-600" />;
                    }

                    return (
                      <div
                        key={optIndex}
                        className={`flex items-center gap-2 p-2 rounded border ${bgColor} ${borderColor}`}
                      >
                        {icon && icon}
                        <span
                          className={
                            isCorrect
                              ? "font-medium text-green-800"
                              : isWrongAnswer
                                ? "font-medium text-red-800"
                                : "text-slate-600"
                          }
                        >
                          {option}
                        </span>
                        {isUserAnswer && !isCorrect && (
                          <span className="text-xs text-red-600 ml-auto">
                            (tvoj odgovor)
                          </span>
                        )}
                        {isCorrect && (
                          <span className="text-xs text-green-600 ml-auto">
                            (tacan odgovor)
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {userAnswer === null || userAnswer === -1 ? (
                  <p className="text-sm text-orange-600 mt-2">
                    Nisi odgovorio na ovo pitanje
                  </p>
                ) : null}
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button asChild variant="outline" className="flex-1">
          <Link href={`/org/${orgSlug}/dijete`}>
            <Home className="h-4 w-4 mr-2" />
            Nazad na pocetnu
          </Link>
        </Button>
        {canRetry && (
          <Button asChild className="flex-1">
            <Link href={`/org/${orgSlug}/dijete/kviz/${attempt.quizId}`}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Pokusaj ponovo
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
