"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import type { QuizQuestion } from "@/lib/generated/prisma";
import { Clock, ChevronRight, AlertCircle } from "lucide-react";

interface QuizPlayerProps {
  questions: QuizQuestion[];
  timePerQuestion: number;
  onAnswer: (questionId: string, selectedAnswer: number) => Promise<void>;
  onComplete: () => void;
  currentQuestionIndex: number;
  setCurrentQuestionIndex: (index: number) => void;
}

export function QuizPlayer({
  questions,
  timePerQuestion,
  onAnswer,
  onComplete,
  currentQuestionIndex,
  setCurrentQuestionIndex,
}: QuizPlayerProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(timePerQuestion);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<string>>(new Set());

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  // Timer
  useEffect(() => {
    setTimeLeft(timePerQuestion);
    setSelectedAnswer(null);

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Time's up - auto submit
          clearInterval(timer);
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestionIndex, timePerQuestion]);

  const handleTimeUp = useCallback(async () => {
    if (isSubmitting) return;

    setIsSubmitting(true);

    // Submit with no answer (-1)
    if (!answeredQuestions.has(currentQuestion.id)) {
      await onAnswer(currentQuestion.id, -1);
      setAnsweredQuestions((prev) => new Set(prev).add(currentQuestion.id));
    }

    if (isLastQuestion) {
      onComplete();
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }

    setIsSubmitting(false);
  }, [currentQuestion, currentQuestionIndex, isLastQuestion, isSubmitting, answeredQuestions, onAnswer, onComplete, setCurrentQuestionIndex]);

  const handleSubmitAnswer = async () => {
    if (selectedAnswer === null || isSubmitting) return;

    setIsSubmitting(true);

    try {
      await onAnswer(currentQuestion.id, selectedAnswer);
      setAnsweredQuestions((prev) => new Set(prev).add(currentQuestion.id));

      if (isLastQuestion) {
        onComplete();
      } else {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      }
    } catch (error) {
      console.error("Error submitting answer:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getTimeColor = () => {
    if (timeLeft <= 5) return "text-red-600";
    if (timeLeft <= 10) return "text-yellow-600";
    return "text-slate-600";
  };

  const options = currentQuestion.options as string[];

  return (
    <div className="space-y-6">
      {/* Progress Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-600">
            Pitanje {currentQuestionIndex + 1} od {questions.length}
          </span>
          <div className={`flex items-center gap-2 font-medium ${getTimeColor()}`}>
            <Clock className="h-4 w-4" />
            {timeLeft}s
          </div>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Badge variant="outline">
              {currentQuestion.type === "TRUE_FALSE"
                ? "Tacno/Netacno"
                : "Visestruki izbor"}
            </Badge>
            <Badge variant="secondary">{currentQuestion.points} bod</Badge>
          </div>
          <CardTitle className="text-xl mt-4">
            {currentQuestion.questionText}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <RadioGroup
            value={selectedAnswer !== null ? String(selectedAnswer) : undefined}
            onValueChange={(v: string) => setSelectedAnswer(Number(v))}
            disabled={isSubmitting}
          >
            {options.map((option, index) => (
              <div
                key={index}
                className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-colors cursor-pointer ${
                  selectedAnswer === index
                    ? "border-blue-500 bg-blue-50"
                    : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
                onClick={() => !isSubmitting && setSelectedAnswer(index)}
              >
                <RadioGroupItem
                  value={String(index)}
                  id={`option-${index}`}
                />
                <Label
                  htmlFor={`option-${index}`}
                  className="flex-1 cursor-pointer text-base"
                >
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>

          {/* Warning for low time */}
          {timeLeft <= 5 && (
            <div className="flex items-center gap-2 p-3 bg-red-50 text-red-700 rounded-lg">
              <AlertCircle className="h-4 w-4" />
              <span className="text-sm">Vrijeme istjece!</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleSubmitAnswer}
          disabled={selectedAnswer === null || isSubmitting}
          size="lg"
        >
          {isSubmitting ? (
            "Slanje..."
          ) : isLastQuestion ? (
            "Zavrsi kviz"
          ) : (
            <>
              Sljedece pitanje
              <ChevronRight className="h-4 w-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
