"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  getStudentsByMualimId,
  subjects,
  markLessonAsCompleted,
  getStudentsWhoCompletedLesson,
  stepenNames,
  type Subject,
  type Lesson,
} from '@mekteb/shared';

export default function MarkCompletedPage() {
  // Mock: pretpostavljamo da je mualim ID = 1
  const mualimId = 1;
  const myStudents = getStudentsByMualimId(mualimId);

  // State za odabir predmeta i lekcije
  const [selectedSubjectId, setSelectedSubjectId] = useState<number | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<number | null>(null);

  // State za odabir učenika koji su položili
  const [selectedStudents, setSelectedStudents] = useState<Record<number, boolean>>({});

  // State za učenike koji su već položili odabranu lekciju
  const [studentsWhoCompleted, setStudentsWhoCompleted] = useState<number[]>([]);

  // Pronađi odabrani predmet
  const selectedSubject = subjects.find((s) => s.id === selectedSubjectId);

  // Lekcije za odabrani predmet
  const availableLessons: Lesson[] = selectedSubject?.lessons || [];

  // Reset lekcije i odabranih učenika kada se promeni predmet
  useEffect(() => {
    setSelectedLessonId(null);
    setSelectedStudents({});
    setStudentsWhoCompleted([]);
  }, [selectedSubjectId]);

  // Kada se odabere lekcija, učitaj učenike koji su već položili
  useEffect(() => {
    if (selectedSubjectId && selectedLessonId) {
      const completedStudents = getStudentsWhoCompletedLesson(selectedSubjectId, selectedLessonId);
      const completedIds = completedStudents.map((s) => s.id);
      setStudentsWhoCompleted(completedIds);
    } else {
      setStudentsWhoCompleted([]);
    }
  }, [selectedSubjectId, selectedLessonId]);

  const handleToggleStudent = (studentId: number) => {
    setSelectedStudents((prev) => ({ ...prev, [studentId]: !prev[studentId] }));
  };

  const handleSelectAll = () => {
    const allSelected = myStudents.reduce(
      (acc, student) => ({ ...acc, [student.id]: true }),
      {}
    );
    setSelectedStudents(allSelected);
  };

  const handleDeselectAll = () => {
    setSelectedStudents({});
  };

  const handleMarkAsCompleted = () => {
    if (!selectedSubjectId || !selectedLessonId) {
      alert("Molimo odaberite predmet i oblast/lekciju!");
      return;
    }

    const studentsToMark = Object.entries(selectedStudents)
      .filter(([_, isSelected]) => isSelected)
      .map(([studentId, _]) => parseInt(studentId));

    if (studentsToMark.length === 0) {
      alert("Molimo označite bar jednog učenika!");
      return;
    }

    // Označi svaki odabrani učenik kao da je položio lekciju
    studentsToMark.forEach((studentId) => {
      markLessonAsCompleted(studentId, selectedSubjectId, selectedLessonId, mualimId);
    });

    alert(
      `Uspješno označeno!\n\n${studentsToMark.length} ${
        studentsToMark.length === 1 ? "učenik je označen" : "učenika je označeno"
      } kao položio/la lekciju.`
    );

    // Refresh liste učenika koji su završili lekciju
    const completedStudents = getStudentsWhoCompletedLesson(selectedSubjectId, selectedLessonId);
    const completedIds = completedStudents.map((s) => s.id);
    setStudentsWhoCompleted(completedIds);

    // Clear selection
    setSelectedStudents({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Označi položene predmete
            </h1>
            <p className="text-slate-600">
              Odaberite predmet, oblast i označite učenike koji su položili
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/mualim">← Nazad</Link>
          </Button>
        </div>

        {/* Glavni sadržaj */}
        <div className="space-y-6">
          {/* STEP 1: Odabir predmeta */}
          <Card>
            <CardHeader>
              <CardTitle>1. Odaberite predmet</CardTitle>
              <CardDescription>Izaberite predmet iz liste</CardDescription>
            </CardHeader>
            <CardContent>
              <Select
                value={selectedSubjectId?.toString() || ""}
                onValueChange={(value) => setSelectedSubjectId(parseInt(value))}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Odaberite predmet..." />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject.id} value={subject.id.toString()}>
                      <span className="flex items-center gap-2">
                        <span>{subject.icon}</span>
                        <span>{subject.name}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* STEP 2: Odabir lekcije/oblasti */}
          {selectedSubjectId && (
            <Card>
              <CardHeader>
                <CardTitle>2. Odaberite oblast/lekciju</CardTitle>
                <CardDescription>
                  Izaberite lekciju unutar predmeta {selectedSubject?.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Select
                  value={selectedLessonId?.toString() || ""}
                  onValueChange={(value) => setSelectedLessonId(parseInt(value))}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Odaberite oblast/lekciju..." />
                  </SelectTrigger>
                  <SelectContent>
                    {availableLessons.map((lesson) => (
                      <SelectItem key={lesson.id} value={lesson.id.toString()}>
                        {lesson.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          )}

          {/* STEP 3: Odabir učenika */}
          {selectedSubjectId && selectedLessonId && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>3. Označite učenike koji su položili</CardTitle>
                    <CardDescription>
                      {studentsWhoCompleted.length > 0 && (
                        <span className="text-green-600 font-medium">
                          {studentsWhoCompleted.length}{" "}
                          {studentsWhoCompleted.length === 1
                            ? "učenik već ima"
                            : "učenika već ima"}{" "}
                          označenu ovu oblast
                        </span>
                      )}
                      {studentsWhoCompleted.length === 0 && (
                        <span>Još niko nije položio ovu oblast</span>
                      )}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={handleSelectAll}>
                      Označi sve
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleDeselectAll}>
                      Poništi sve
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Lista učenika */}
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {myStudents.map((student) => {
                    const alreadyCompleted = studentsWhoCompleted.includes(student.id);

                    return (
                      <div
                        key={student.id}
                        className={`flex items-center justify-between p-3 rounded-lg border ${
                          alreadyCompleted
                            ? "border-green-300 bg-green-50"
                            : "border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <Checkbox
                            id={`student-${student.id}`}
                            checked={selectedStudents[student.id] || false}
                            onCheckedChange={() => handleToggleStudent(student.id)}
                            disabled={alreadyCompleted}
                          />
                          <label
                            htmlFor={`student-${student.id}`}
                            className={`text-sm font-medium cursor-pointer ${
                              alreadyCompleted ? "text-green-700" : ""
                            }`}
                          >
                            {student.firstName} {student.lastName}
                          </label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">
                            {stepenNames[student.stepen as keyof typeof stepenNames]}
                          </Badge>
                          {alreadyCompleted && (
                            <Badge className="bg-green-600 text-white">✓ Položio/la</Badge>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Submit dugme */}
                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-slate-600">
                      Odabrano učenika:{" "}
                      <span className="font-bold text-blue-600">
                        {Object.values(selectedStudents).filter(Boolean).length}
                      </span>
                    </p>
                  </div>
                  <Button
                    onClick={handleMarkAsCompleted}
                    className="w-full"
                    size="lg"
                    disabled={Object.values(selectedStudents).filter(Boolean).length === 0}
                  >
                    ✓ Označi kao položeno
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Prazno stanje */}
          {!selectedSubjectId && (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-slate-500 text-lg">
                  👆 Započnite tako što ćete odabrati predmet iznad
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
