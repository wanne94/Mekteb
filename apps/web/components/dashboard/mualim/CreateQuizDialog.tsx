"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuizzes, type CreateQuestionInput } from "@/hooks/useQuizzes";
import { Plus, Trash2, GripVertical } from "lucide-react";
import { toast } from "sonner";
import type { QuestionType } from "@/lib/generated/prisma";

interface CreateQuizDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organizationId: string;
  mualimId: string;
  razredId: string;
  onQuizCreated: () => void;
}

interface QuestionDraft extends CreateQuestionInput {
  id: string;
}

export function CreateQuizDialog({
  open,
  onOpenChange,
  organizationId,
  mualimId,
  razredId,
  onQuizCreated,
}: CreateQuizDialogProps) {
  const { createQuiz, loading } = useQuizzes({
    organizationId,
    autoFetch: false,
  });

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [timePerQuestion, setTimePerQuestion] = useState(30);
  const [maxAttempts, setMaxAttempts] = useState(1);
  const [questions, setQuestions] = useState<QuestionDraft[]>([]);
  const [error, setError] = useState("");

  // Reset form
  const resetForm = () => {
    setTitle("");
    setDescription("");
    setTimePerQuestion(30);
    setMaxAttempts(1);
    setQuestions([]);
    setError("");
  };

  // Add new question
  const addQuestion = () => {
    const newQuestion: QuestionDraft = {
      id: crypto.randomUUID(),
      questionText: "",
      type: "MULTIPLE_CHOICE" as QuestionType,
      options: ["", "", "", ""],
      correctAnswer: 0,
      points: 1,
    };
    setQuestions([...questions, newQuestion]);
  };

  // Add True/False question
  const addTrueFalseQuestion = () => {
    const newQuestion: QuestionDraft = {
      id: crypto.randomUUID(),
      questionText: "",
      type: "TRUE_FALSE" as QuestionType,
      options: ["Tacno", "Netacno"],
      correctAnswer: 0,
      points: 1,
    };
    setQuestions([...questions, newQuestion]);
  };

  // Remove question
  const removeQuestion = (id: string) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  // Update question
  const updateQuestion = (id: string, updates: Partial<QuestionDraft>) => {
    setQuestions(
      questions.map((q) => (q.id === id ? { ...q, ...updates } : q))
    );
  };

  // Update option
  const updateOption = (questionId: string, optionIndex: number, value: string) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === questionId) {
          const newOptions = [...q.options];
          newOptions[optionIndex] = value;
          return { ...q, options: newOptions };
        }
        return q;
      })
    );
  };

  // Add option to question
  const addOption = (questionId: string) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === questionId && q.options.length < 6) {
          return { ...q, options: [...q.options, ""] };
        }
        return q;
      })
    );
  };

  // Remove option from question
  const removeOption = (questionId: string, optionIndex: number) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === questionId && q.options.length > 2) {
          const newOptions = q.options.filter((_, i) => i !== optionIndex);
          const newCorrectAnswer =
            q.correctAnswer >= optionIndex && q.correctAnswer > 0
              ? q.correctAnswer - 1
              : q.correctAnswer;
          return { ...q, options: newOptions, correctAnswer: newCorrectAnswer };
        }
        return q;
      })
    );
  };

  // Handle submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!title.trim()) {
      setError("Naziv kviza je obavezan");
      return;
    }

    if (questions.length === 0) {
      setError("Kviz mora imati barem jedno pitanje");
      return;
    }

    // Validate questions
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.questionText.trim()) {
        setError(`Pitanje ${i + 1}: Tekst pitanja je obavezan`);
        return;
      }
      for (let j = 0; j < q.options.length; j++) {
        if (!q.options[j].trim()) {
          setError(`Pitanje ${i + 1}: Opcija ${j + 1} ne moze biti prazna`);
          return;
        }
      }
    }

    const result = await createQuiz({
      organizationId,
      mualimId,
      razredId,
      title: title.trim(),
      description: description.trim() || undefined,
      timePerQuestion,
      maxAttempts,
      questions: questions.map((q) => ({
        questionText: q.questionText,
        type: q.type,
        options: q.options,
        correctAnswer: q.correctAnswer,
        points: q.points || 1,
      })),
    });

    if (result) {
      toast.success("Kviz uspjesno kreiran!");
      resetForm();
      onQuizCreated();
    } else {
      toast.error("Greska pri kreiranju kviza");
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => {
      if (!isOpen) resetForm();
      onOpenChange(isOpen);
    }}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Kreiraj novi kviz</DialogTitle>
          <DialogDescription>
            Dodajte pitanja i postavite opcije za kviz
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Naziv kviza *</Label>
              <Input
                id="title"
                placeholder="npr. Kviz iz Elif-ba"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Opis (opciono)</Label>
              <Textarea
                id="description"
                placeholder="Kratak opis kviza..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="timePerQuestion">Vrijeme po pitanju (sekunde)</Label>
                <Select
                  value={String(timePerQuestion)}
                  onValueChange={(v) => setTimePerQuestion(Number(v))}
                >
                  <SelectTrigger id="timePerQuestion">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 sekundi</SelectItem>
                    <SelectItem value="30">30 sekundi</SelectItem>
                    <SelectItem value="45">45 sekundi</SelectItem>
                    <SelectItem value="60">60 sekundi</SelectItem>
                    <SelectItem value="90">90 sekundi</SelectItem>
                    <SelectItem value="120">2 minute</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxAttempts">Maksimalno pokusaja</Label>
                <Select
                  value={String(maxAttempts)}
                  onValueChange={(v) => setMaxAttempts(Number(v))}
                >
                  <SelectTrigger id="maxAttempts">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 pokusaj</SelectItem>
                    <SelectItem value="2">2 pokusaja</SelectItem>
                    <SelectItem value="3">3 pokusaja</SelectItem>
                    <SelectItem value="5">5 pokusaja</SelectItem>
                    <SelectItem value="10">10 pokusaja</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Questions Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">Pitanja ({questions.length})</Label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addTrueFalseQuestion}
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Tacno/Netacno
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addQuestion}
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Visestruki izbor
                </Button>
              </div>
            </div>

            {questions.length === 0 ? (
              <div className="text-center py-8 bg-slate-50 rounded-lg border-2 border-dashed">
                <p className="text-slate-500 mb-4">Nema pitanja. Dodajte prvo pitanje.</p>
                <div className="flex gap-2 justify-center">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addTrueFalseQuestion}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Tacno/Netacno
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addQuestion}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Visestruki izbor
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {questions.map((question, qIndex) => (
                  <Card key={question.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-sm flex items-center gap-2">
                          <GripVertical className="h-4 w-4 text-slate-400" />
                          Pitanje {qIndex + 1}
                          <span className="text-xs font-normal text-slate-500">
                            ({question.type === "TRUE_FALSE" ? "Tacno/Netacno" : "Visestruki izbor"})
                          </span>
                        </CardTitle>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Label htmlFor={`points-${question.id}`} className="text-xs text-slate-500">
                              Bodovi:
                            </Label>
                            <Input
                              id={`points-${question.id}`}
                              type="number"
                              min={1}
                              max={10}
                              className="w-16 h-7 text-sm"
                              value={question.points || 1}
                              onChange={(e) =>
                                updateQuestion(question.id, {
                                  points: Math.max(1, Number(e.target.value)),
                                })
                              }
                            />
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-red-500 hover:text-red-600 hover:bg-red-50"
                            onClick={() => removeQuestion(question.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor={`question-${question.id}`}>Tekst pitanja *</Label>
                        <Textarea
                          id={`question-${question.id}`}
                          placeholder="Unesite tekst pitanja..."
                          value={question.questionText}
                          onChange={(e) =>
                            updateQuestion(question.id, {
                              questionText: e.target.value,
                            })
                          }
                          rows={2}
                          required
                        />
                      </div>

                      <div className="space-y-3">
                        <Label>Odgovori (odaberite tacan)</Label>
                        <RadioGroup
                          value={String(question.correctAnswer)}
                          onValueChange={(v: string) =>
                            updateQuestion(question.id, {
                              correctAnswer: Number(v),
                            })
                          }
                        >
                          {question.options.map((option, oIndex) => (
                            <div
                              key={oIndex}
                              className="flex items-center gap-2"
                            >
                              <RadioGroupItem
                                value={String(oIndex)}
                                id={`option-${question.id}-${oIndex}`}
                              />
                              <Input
                                placeholder={`Opcija ${oIndex + 1}`}
                                value={option}
                                onChange={(e) =>
                                  updateOption(question.id, oIndex, e.target.value)
                                }
                                className="flex-1"
                                disabled={question.type === "TRUE_FALSE"}
                                required
                              />
                              {question.type === "MULTIPLE_CHOICE" &&
                                question.options.length > 2 && (
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-slate-400 hover:text-red-500"
                                    onClick={() =>
                                      removeOption(question.id, oIndex)
                                    }
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                )}
                            </div>
                          ))}
                        </RadioGroup>

                        {question.type === "MULTIPLE_CHOICE" &&
                          question.options.length < 6 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="text-slate-500"
                              onClick={() => addOption(question.id)}
                            >
                              <Plus className="h-3 w-3 mr-1" />
                              Dodaj opciju
                            </Button>
                          )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Odustani
            </Button>
            <Button type="submit" disabled={loading || questions.length === 0}>
              {loading ? "Kreiranje..." : "Kreiraj kviz"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
