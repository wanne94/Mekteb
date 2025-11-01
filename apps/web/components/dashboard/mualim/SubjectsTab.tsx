"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Subject, Student } from "@mekteb/shared";
import { BookOpen, Users, Trophy, TrendingUp } from "lucide-react";

interface SubjectsTabProps {
  subjects: Subject[];
  students: Student[];
  mualimId: number;
}

// Mapiranje predmeta na stepene
const SUBJECT_STEPEN_MAP: Record<number, number> = {
  1: 1, // Teuhid - I stepen
  2: 1, // Abdest - I stepen
  3: 1, // Namaz - I stepen
  4: 1, // Kur'an - I stepen
  5: 2, // Sufara - II stepen
  6: 3, // Hatma - III stepen
  7: 4, // Tedžvid - IV stepen
};

const STEPEN_NAMES: Record<number, string> = {
  1: "I Stepen - Osnove",
  2: "II Stepen - Sufara",
  3: "III Stepen - Hatma",
  4: "IV Stepen - Tedžvid",
  5: "V Stepen - Napredni",
};

export function SubjectsTab({ subjects, students, mualimId }: SubjectsTabProps) {
  const mualimStudents = students.filter(s => s.mualimId === mualimId);

  // Grupiši predmete po stepenima
  const subjectsByStepen = useMemo(() => {
    const grouped: Record<number, Subject[]> = {};

    subjects.forEach((subject) => {
      const stepen = SUBJECT_STEPEN_MAP[subject.id] || 1;
      if (!grouped[stepen]) {
        grouped[stepen] = [];
      }
      grouped[stepen].push(subject);
    });

    return grouped;
  }, [subjects]);

  // Izračunaj statistiku za predmet
  const getSubjectStats = (subjectId: number) => {
    const stepen = SUBJECT_STEPEN_MAP[subjectId];
    const relevantStudents = mualimStudents.filter(s => s.stepen === stepen);

    // Za sada koristimo mock procenat - kasnije možemo dodati pravu logiku
    // na osnovu ocjena iz grades.ts kada ga kreiramo
    const totalStudents = relevantStudents.length;
    const passedStudents = Math.floor(totalStudents * (0.6 + Math.random() * 0.3)); // Mock data
    const averageGrade = (3.5 + Math.random() * 1.5).toFixed(1); // Mock data: 3.5-5.0
    const completionRate = totalStudents > 0 ? Math.round((passedStudents / totalStudents) * 100) : 0;

    return {
      totalStudents,
      passedStudents,
      averageGrade,
      completionRate,
    };
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Predmeti</h2>
        <p className="text-muted-foreground">
          Pregled svih predmeta po stepenima sa statistikom učenika
        </p>
      </div>

      {/* Predmeti grupisani po stepenima */}
      {Object.entries(subjectsByStepen)
        .sort(([a], [b]) => parseInt(a) - parseInt(b))
        .map(([stepen, stepenSubjects]) => (
          <div key={stepen} className="space-y-4">
            {/* Header stepena */}
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <h3 className="text-lg font-semibold text-muted-foreground">
                {STEPEN_NAMES[parseInt(stepen)]}
              </h3>
              <div className="h-px flex-1 bg-border" />
            </div>

            {/* Kartice predmeta */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {stepenSubjects.map((subject) => {
                const stats = getSubjectStats(subject.id);

                return (
                  <Card key={subject.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="text-3xl">{subject.icon}</div>
                          <div>
                            <CardTitle className="text-lg">{subject.name}</CardTitle>
                          </div>
                        </div>
                        <Badge variant="secondary">
                          {subject.lessons.length} lekcija
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Opis */}
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {subject.description}
                      </p>

                      {/* Statistika */}
                      <div className="space-y-3">
                        {/* Broj učenika */}
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Users className="w-4 h-4" />
                            <span>Učenici</span>
                          </div>
                          <span className="font-medium">
                            {stats.passedStudents}/{stats.totalStudents}
                          </span>
                        </div>

                        {/* Progress bar */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Stopa položenosti</span>
                            <span>{stats.completionRate}%</span>
                          </div>
                          <Progress value={stats.completionRate} className="h-2" />
                        </div>

                        {/* Prosječna ocjena */}
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Trophy className="w-4 h-4" />
                            <span>Prosječna ocjena</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="font-medium text-lg">{stats.averageGrade}</span>
                            <span className="text-muted-foreground">/5.0</span>
                          </div>
                        </div>
                      </div>

                      {/* Indikator uspjeha */}
                      {stats.completionRate >= 80 && (
                        <div className="flex items-center gap-2 text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
                          <TrendingUp className="w-3 h-3" />
                          <span>Odlični rezultati!</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        ))}

      {/* Prazan state ako nema predmeta */}
      {Object.keys(subjectsByStepen).length === 0 && (
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
          <BookOpen className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">Nema predmeta</h3>
          <p className="text-muted-foreground">
            Trenutno nema predmeta za prikaz.
          </p>
        </div>
      )}
    </div>
  );
}
