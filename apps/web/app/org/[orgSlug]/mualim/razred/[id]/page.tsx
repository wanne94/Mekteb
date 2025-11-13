"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  getClassById,
  getStudentById,
  calculateProgressPercentage,
  type Student,
} from '@mekteb/shared';
import { ClassStudentsTab } from "@/components/dashboard/mualim/ClassStudentsTab";
import { ClassSubjectsTab } from "@/components/dashboard/mualim/ClassSubjectsTab";
import { ClassSessionProvider, useClassSession } from "@/contexts/ClassSessionContext";
import { StartClassButton, ActiveClassSession } from "@/components/class-session";
import { useAuth } from "@/hooks/useAuth";

interface PageProps {
  params: Promise<{
    orgSlug: string;
    id: string;
  }>;
}

// Unutrašnja komponenta koja koristi ClassSession context
function RazredContent({
  orgSlug,
  razredId,
}: {
  orgSlug: string;
  razredId: number;
}) {
  const { session } = useAuth();
  const {
    activeSession,
    isLoading: sessionLoading,
    startClass,
    endClass,
    toggleAttendance,
    addTopic,
    removeTopic,
    updateNotes,
    addGrade,
  } = useClassSession();

  const [razred, setRazred] = useState<ReturnType<typeof getClassById>>(undefined);
  const [students, setStudents] = useState<Student[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  // Učitaj podatke
  useEffect(() => {
    const loadedRazred = getClassById(razredId);
    setRazred(loadedRazred);

    if (loadedRazred) {
      const loadedStudents = loadedRazred.studentIds
        .map((studentId) => getStudentById(studentId))
        .filter((s): s is Student => s !== undefined);
      setStudents(loadedStudents);
    }
  }, [razredId, refreshKey]);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  const handleStartClass = () => {
    if (session?.userId) {
      // Konvertuj user_X u mualim_X
      const mualimId = session.userId.replace('user_', 'mualim_');
      startClass(`razred_${razredId}`, mualimId);
    }
  };

  const handleEndClass = () => {
    if (confirm('Da li ste sigurni da želite završiti čas?')) {
      endClass();
    }
  };

  if (!razred) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-slate-600">Razred nije pronađen</p>
              <div className="mt-4 text-center">
                <Button asChild>
                  <Link href={"/org/" + orgSlug + "/mualim"}>← Nazad na Mualim Panel</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Kalkuliši prosječan napredak
  const avgProgress =
    students.length > 0
      ? Math.round(
          students.reduce((sum, s) => {
            if (!s) return sum;
            return (
              sum +
              calculateProgressPercentage(s.stepen, s.progress)
            );
          }, 0) / students.length
        )
      : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {razred.naziv}
            </h1>
            <p className="text-slate-600">
              Stepen {razred.stepen} • {students.length} učenika • Prosječan napredak: {avgProgress}%
            </p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline">
              <Link href={`/org/${orgSlug}/mualim/razred/${razredId}/casovi`}>
                📅 Historija časova
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={`/org/${orgSlug}/mualim`}>← Nazad</Link>
            </Button>
          </div>
        </div>

        {/* Tabs navigacija */}
        <Tabs defaultValue="class" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="class">🎓 Čas</TabsTrigger>
            <TabsTrigger value="students">👥 Učenici</TabsTrigger>
            <TabsTrigger value="subjects">📚 Predmeti</TabsTrigger>
          </TabsList>

          {/* TAB 0: ČAS */}
          <TabsContent value="class" className="space-y-6">
            {sessionLoading ? (
              <Card>
                <CardContent className="pt-6">
                  <p className="text-center text-slate-600">Učitavanje...</p>
                </CardContent>
              </Card>
            ) : activeSession ? (
              <ActiveClassSession
                session={activeSession}
                students={students}
                onToggleAttendance={toggleAttendance}
                onAddTopic={addTopic}
                onRemoveTopic={removeTopic}
                onNotesChange={updateNotes}
                onAddGrade={addGrade}
                onEndClass={handleEndClass}
              />
            ) : (
              <Card>
                <CardContent className="pt-6 text-center space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Nema aktivnog časa</h3>
                    <p className="text-slate-600">
                      Započnite čas kako biste mogli evidentirati prisustvo, dodati teme i
                      ocjenjivati učenike
                    </p>
                  </div>
                  <StartClassButton
                    razredId={`razred_${razredId}`}
                    onStartClass={handleStartClass}
                  />
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* TAB 1: UČENICI */}
          <TabsContent value="students" className="space-y-6">
            <ClassStudentsTab
              key={`students-${refreshKey}`}
              students={students}
              razredId={razredId}
              orgSlug={orgSlug}
              onStudentRemoved={handleRefresh}
            />
          </TabsContent>

          {/* TAB 2: PREDMETI */}
          <TabsContent value="subjects" className="space-y-6">
            <ClassSubjectsTab
              key={`subjects-${refreshKey}`}
              razred={razred}
              students={students}
              razredId={razredId}
              orgSlug={orgSlug}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// Glavna komponenta sa Provider-om
export default function RazredDetailsPage({ params }: PageProps) {
  const [orgSlug, setOrgSlug] = useState<string>("");
  const [razredId, setRazredId] = useState<number | null>(null);

  // Učitaj params
  useEffect(() => {
    params.then(({ orgSlug: slug, id }) => {
      setOrgSlug(slug);
      setRazredId(parseInt(id));
    });
  }, [params]);

  if (razredId === null) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-slate-600">Učitavanje...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <ClassSessionProvider razredId={`razred_${razredId}`}>
      <RazredContent orgSlug={orgSlug} razredId={razredId} />
    </ClassSessionProvider>
  );
}
