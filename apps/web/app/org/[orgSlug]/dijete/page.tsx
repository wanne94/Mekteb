"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useNotes } from "@/hooks/useNotes";
import { Header } from "@/components/layout/Header";
import { formatDateFull } from "@/lib/utils/dateUtils";
import { ProgressByStepen } from "@/components/shared/ProgressByStepen";
import { formatDistanceToNow } from "date-fns";
import { bs } from "date-fns/locale";
import { toast } from "sonner";
import { apiClient } from "@/lib/api/client";

// Tipovi
interface Mualim {
  id: string;
  firstName: string;
  lastName: string;
}

interface RazredStudent {
  id: string;
  student: {
    id: string;
    firstName: string;
    lastName: string;
    stepen: number;
  };
}

interface Razred {
  id: string;
  naziv: string;
  stepen: number;
  mualim?: Mualim | null;
  razredStudents: RazredStudent[];
}

interface StudentData {
  id: string;
  firstName: string;
  lastName: string;
  stepen: number;
  progress: Record<string, unknown>;
  mualim?: Mualim | null;
  razredStudents: Array<{
    razred: Razred;
  }>;
}

export default function DijetePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { user, isLoading, getOrganizationIdBySlug } = useAuth();

  const [studentData, setStudentData] = useState<StudentData | null>(null);
  const [dataLoading, setDataLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const organizationId = getOrganizationIdBySlug(orgSlug);
  const userId = user?.id;

  // Fetch student data
  useEffect(() => {
    async function fetchStudentData() {
      if (!organizationId || !userId) return;

      try {
        setDataLoading(true);
        setError(null);

        const data = await apiClient.get<StudentData>(
          `/students?organizationId=${organizationId}&userId=${userId}`
        );

        setStudentData(data);
      } catch (err) {
        console.error('Error fetching student data:', err);
        setError('Greska pri ucitavanju podataka');
      } finally {
        setDataLoading(false);
      }
    }

    if (!isLoading && organizationId && userId) {
      fetchStudentData();
    }
  }, [isLoading, organizationId, userId]);

  // Fetch notes
  const { notes, loading: notesLoading, markAsRead } = useNotes({
    organizationId: organizationId || '',
    studentId: studentData?.id,
    isPrivate: false,
    autoFetch: !!organizationId && !!studentData?.id,
  });

  const unreadNotes = notes.filter(n => !n.read);

  // Dobavi razred iz studentData
  const razred = studentData?.razredStudents?.[0]?.razred;
  const mualim = razred?.mualim || studentData?.mualim;

  // Drugovi iz razreda (isključi trenutnog učenika)
  const classmatesData = razred?.razredStudents
    ?.filter(rs => rs.student.id !== studentData?.id)
    .map(rs => rs.student) || [];

  // Handler za označavanje napomene kao pročitane
  const handleMarkAsRead = async (noteId: string) => {
    try {
      await markAsRead(noteId);
      toast.success("Napomena oznacena kao procitana");
    } catch {
      toast.error("Greska pri oznacavanju napomene");
    }
  };

  // Kategorija ikone helper
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "progress":
        return "📚";
      case "behavior":
        return "👤";
      case "general":
      default:
        return "📋";
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "progress":
        return "Napredak";
      case "behavior":
        return "Ponasanje";
      case "general":
      default:
        return "Opcenito";
    }
  };

  // Loading state
  if (isLoading || dataLoading) {
    return (
      <>
        <Header
          role="dijete"
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Ucitavanje...</p>
          </div>
        </div>
      </>
    );
  }

  // Error state
  if (error) {
    return (
      <>
        <Header role="dijete" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      </>
    );
  }

  if (!studentData) {
    return (
      <>
        <Header role="dijete" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <p className="text-slate-600">Ucenik nije pronadjen</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        role="dijete"
        userName={user ? `${user.name}` : undefined}
        userEmail={user?.email}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* SEKCIJA 1: DOBRODOSLICA */}
          <div className="mb-8 flex justify-between items-start">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                Selam alejkum, {studentData.firstName}!
              </h1>
              <p className="text-slate-600">
                {formatDateFull(new Date().toISOString())}
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/">Nazad</Link>
            </Button>
          </div>
        </div>

        {/* SEKCIJA: MOJ NAPREDAK */}
        <div className="mb-12 max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Moj napredak</h2>
          <ProgressByStepen
            stepen={studentData.stepen as 1 | 2 | 3 | 4}
            progress={studentData.progress as never}
            isEditable={false}
            studentName={`${studentData.firstName} ${studentData.lastName}`}
          />
        </div>

        {/* SEKCIJA: MOJ RAZRED */}
        {razred && (
          <div className="mb-12 max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Moj razred</h2>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Informacije o razredu */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Osnovne informacije</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Naziv razreda</p>
                    <p className="font-semibold text-lg">{razred.naziv}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Stepen</p>
                    <Badge variant="secondary" className="text-base">
                      {razred.stepen}. stepen
                    </Badge>
                  </div>
                  {mualim && (
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Mualim</p>
                      <p className="font-semibold">{mualim.firstName} {mualim.lastName}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Ukupno ucenika</p>
                    <p className="font-semibold">{razred.razredStudents?.length || 0}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Ucenici u razredu */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Moji drugovi ({classmatesData.length})</CardTitle>
                  <CardDescription>Ucenici koji uce sa mnom</CardDescription>
                </CardHeader>
                <CardContent>
                  {classmatesData.length > 0 ? (
                    <div className="space-y-2">
                      {classmatesData.map((classmate) => (
                        <div
                          key={classmate.id}
                          className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                        >
                          <div>
                            <p className="font-medium text-slate-900">
                              {classmate.firstName} {classmate.lastName}
                            </p>
                            <p className="text-sm text-slate-600">
                              {classmate.stepen}. stepen
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-600 text-center py-4">
                      Trenutno si jedini ucenik u ovom razredu
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* SEKCIJA: NAPOMENE OD MUALIMA */}
        {unreadNotes.length > 0 && (
          <div className="mb-12 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900">
                Napomene od mualima
              </h2>
              <Badge variant="destructive" className="text-lg">
                {unreadNotes.length} {unreadNotes.length === 1 ? "nova" : "novih"}
              </Badge>
            </div>

            <div className="space-y-4">
              {unreadNotes.map((note) => {
                const timeAgo = formatDistanceToNow(new Date(note.createdAt), {
                  addSuffix: true,
                  locale: bs,
                });

                return (
                  <Card key={note.id} className="border-2 border-blue-500 bg-blue-50">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{getCategoryIcon(note.category)}</span>
                          <div>
                            <CardTitle className="text-lg">
                              {getCategoryLabel(note.category)}
                            </CardTitle>
                            <CardDescription className="text-xs">
                              {timeAgo}
                            </CardDescription>
                          </div>
                        </div>
                        <Badge variant="default">Novo</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-slate-900 whitespace-pre-wrap">
                        {note.content}
                      </p>
                      <Button
                        onClick={() => handleMarkAsRead(note.id)}
                        variant="outline"
                        className="w-full sm:w-auto"
                      >
                        Oznaciti kao procitano
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
