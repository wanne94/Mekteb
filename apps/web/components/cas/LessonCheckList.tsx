"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { ClassSession } from "@mekteb/shared";
import {
  getStudentById,
  getRazredById,
  subjects,
  getLessonCompletion,
  createOrUpdateLessonCompletion,
  updateStudentProgressFromCompletion,
} from "@mekteb/shared";

interface LessonCheckListProps {
  session: ClassSession;
  userId: string;
  onLessonUpdated: () => void;
}

export function LessonCheckList({
  session,
  userId,
  onLessonUpdated,
}: LessonCheckListProps) {
  const razred = getRazredById(session.razredId);

  const handleMarkLesson = (
    studentId: number,
    subjectId: number,
    lessonId: number,
    passed: boolean
  ) => {
    try {
      const completion = createOrUpdateLessonCompletion({
        sessionId: session.id,
        studentId,
        subjectId,
        lessonId,
        passed,
        completedBy: userId,
      });

      // Ažuriraj student progress ako je položio
      if (passed) {
        updateStudentProgressFromCompletion(completion);
      }

      onLessonUpdated();
    } catch (error) {
      console.error("Greška prilikom označavanja lekcije:", error);
      alert("Došlo je do greške");
    }
  };

  const isEditable = session.status === "in_progress";

  // Get subjects for this razred
  const razredSubjects = razred
    ? subjects.filter((s) => razred.subjectIds.includes(s.id))
    : [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Polaganje lekcija</CardTitle>
        <CardDescription>
          Označite koje lekcije su učenici položili tokom ovog časa
        </CardDescription>
      </CardHeader>
      <CardContent>
        {razredSubjects.length === 0 ? (
          <p className="text-sm text-slate-500 text-center py-8">
            Nema predmeta za ovaj razred
          </p>
        ) : (
          <Accordion type="single" collapsible className="w-full">
            {razredSubjects.map((subject) => (
              <AccordionItem key={subject.id} value={`subject-${subject.id}`}>
                <AccordionTrigger>
                  <div className="flex items-center gap-2">
                    <span>{subject.icon}</span>
                    <span>{subject.name}</span>
                    <Badge variant="outline" className="ml-2">
                      {subject.lessons.length} lekcija
                    </Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4 pt-2">
                    {subject.lessons.map((lesson) => (
                      <div
                        key={lesson.id}
                        className="border border-slate-200 rounded-lg p-4"
                      >
                        <h4 className="font-medium text-slate-900 mb-3">
                          {lesson.title}
                        </h4>

                        <div className="space-y-2">
                          {session.expectedStudentIds.map((studentId) => {
                            const student = getStudentById(studentId);
                            const completion = getLessonCompletion(
                              session.id,
                              studentId,
                              lesson.id
                            );

                            return (
                              <div
                                key={studentId}
                                className="flex items-center justify-between p-3 bg-slate-50 rounded-md"
                              >
                                <p className="text-sm font-medium text-slate-700">
                                  {student
                                    ? `${student.firstName} ${student.lastName}`
                                    : "Nepoznat"}
                                </p>

                                {isEditable ? (
                                  <div className="flex gap-2">
                                    <Button
                                      size="sm"
                                      variant={
                                        completion?.passed === true
                                          ? "default"
                                          : "outline"
                                      }
                                      onClick={() =>
                                        handleMarkLesson(
                                          studentId,
                                          subject.id,
                                          lesson.id,
                                          true
                                        )
                                      }
                                      className="w-20"
                                    >
                                      Položio
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant={
                                        completion?.passed === false
                                          ? "destructive"
                                          : "outline"
                                      }
                                      onClick={() =>
                                        handleMarkLesson(
                                          studentId,
                                          subject.id,
                                          lesson.id,
                                          false
                                        )
                                      }
                                      className="w-20"
                                    >
                                      Nije položio
                                    </Button>
                                  </div>
                                ) : (
                                  <>
                                    {completion ? (
                                      <Badge
                                        variant={
                                          completion.passed
                                            ? "default"
                                            : "destructive"
                                        }
                                      >
                                        {completion.passed
                                          ? "Položio"
                                          : "Nije položio"}
                                      </Badge>
                                    ) : (
                                      <Badge variant="outline">
                                        Nije testirano
                                      </Badge>
                                    )}
                                  </>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}

        {!isEditable && (
          <p className="text-sm text-slate-500 mt-4 text-center">
            Polaganje se može označavati samo dok je čas u toku
          </p>
        )}
      </CardContent>
    </Card>
  );
}
