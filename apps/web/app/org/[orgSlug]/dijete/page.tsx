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
import { AvailableQuizzes } from "@/components/quiz/AvailableQuizzes";
import { formatDistanceToNow } from "date-fns";
import { bs, de } from "date-fns/locale";
import { toast } from "sonner";
import { apiClient } from "@/lib/api/client";
import { useLanguage } from "@/lib/contexts/LanguageContext";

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
  const { t, locale } = useLanguage();
  const dateLocale = locale === "de" ? de : bs;
  const { user, isLoading, getOrganizationIdBySlug } = useAuth();

  const [studentData, setStudentData] = useState<StudentData | null>(null);
  const [dataLoading, setDataLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lessonsWithMaterials, setLessonsWithMaterials] = useState<Array<{
    id: string;
    title: string;
    stepen: number;
    orderIndex: number;
    materialsCount: number;
  }>>([]);

  const organizationId = getOrganizationIdBySlug(orgSlug);
  const userId = user?.id;

  // Fetch student data
  useEffect(() => {
    async function fetchStudentData() {
      if (!organizationId || !userId) return;

      try {
        setDataLoading(true);
        setError(null);

        console.log('[DijetePage] Fetching student:', { organizationId, userId });

        const data = await apiClient.get<StudentData>(
          `/students?organizationId=${organizationId}&userId=${userId}`
        );

        console.log('[DijetePage] Student loaded:', {
          id: data?.id,
          firstName: data?.firstName,
          razredi: data?.razredStudents?.map(rs => rs.razred?.naziv)
        });

        setStudentData(data);
      } catch (err) {
        console.error('[DijetePage] Error fetching student:', err);
        setError(String(t("dijeteDashboard.loadError")));
      } finally {
        setDataLoading(false);
      }
    }

    if (!isLoading && organizationId && userId) {
      fetchStudentData();
    }
  }, [isLoading, organizationId, userId]);

  // Fetch lessons with materials count
  useEffect(() => {
    async function fetchLessonsWithMaterials() {
      if (!organizationId || !studentData?.stepen) return;

      try {
        const lessons = await apiClient.get<Array<{
          id: string;
          title: string;
          stepen: number;
          orderIndex: number;
          materialsCount: number;
        }>>(`/lessons?stepen=${studentData.stepen}&organizationId=${organizationId}&includeMaterialsCount=true`);

        setLessonsWithMaterials(lessons);
      } catch (err) {
        console.error('Error fetching lessons with materials:', err);
      }
    }

    if (studentData?.stepen && organizationId) {
      fetchLessonsWithMaterials();
    }
  }, [studentData?.stepen, organizationId]);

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
      toast.success(String(t("dijeteDashboard.noteMarkedAsRead")));
    } catch {
      toast.error(String(t("dijeteDashboard.noteMarkError")));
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
        return String(t("dijeteDashboard.categoryProgress"));
      case "behavior":
        return String(t("dijeteDashboard.categoryBehavior"));
      case "general":
      default:
        return String(t("dijeteDashboard.categoryGeneral"));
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
            <p className="text-slate-600">{t("common.loading")}</p>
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
            <p className="text-slate-600">{t("dijeteDashboard.studentNotFound")}</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        role="dijete"
        userName={user?.name || undefined}
        userEmail={user?.email || undefined}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* SEKCIJA 1: DOBRODOSLICA */}
          <div className="mb-8 flex justify-between items-start">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                {String(t("dijeteDashboard.greeting")).replace("{name}", studentData.firstName)}
              </h1>
              <p className="text-slate-600">
                {formatDateFull(new Date().toISOString(), locale)}
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/">{t("common.back")}</Link>
            </Button>
          </div>
        </div>

        {/* SEKCIJA: MOJ NAPREDAK */}
        <div className="mb-12 max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">{t("dijeteDashboard.myProgress")}</h2>
          <ProgressByStepen
            stepen={studentData.stepen as 1 | 2 | 3 | 4}
            progress={studentData.progress as never}
            isEditable={false}
            studentName={`${studentData.firstName} ${studentData.lastName}`}
            lessonsWithMaterials={lessonsWithMaterials}
            organizationId={organizationId || undefined}
          />
        </div>

        {/* SEKCIJA: KVIZOVI */}
        {organizationId && studentData.id && (
          <div className="mb-12 max-w-7xl mx-auto">
            <AvailableQuizzes
              organizationId={organizationId}
              studentId={studentData.id}
              orgSlug={orgSlug}
            />
          </div>
        )}

        {/* SEKCIJA: MOJ RAZRED */}
        {razred && (
          <div className="mb-12 max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">{t("dijeteDashboard.myClass")}</h2>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Informacije o razredu */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{t("dijeteDashboard.basicInfo")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">{t("dijeteDashboard.className")}</p>
                    <p className="font-semibold text-lg">{razred.naziv}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">{t("dijeteDashboard.level")}</p>
                    <Badge variant="secondary" className="text-base">
                      {razred.stepen}. {t("dijeteDashboard.levelSuffix")}
                    </Badge>
                  </div>
                  {mualim && (
                    <div>
                      <p className="text-sm text-slate-600 mb-1">{t("dijeteDashboard.mualim")}</p>
                      <p className="font-semibold">{mualim.firstName} {mualim.lastName}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-slate-600 mb-1">{t("dijeteDashboard.totalStudents")}</p>
                    <p className="font-semibold">{razred.razredStudents?.length || 0}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Ucenici u razredu */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{t("dijeteDashboard.myClassmates")} ({classmatesData.length})</CardTitle>
                  <CardDescription>{t("dijeteDashboard.classmatesDesc")}</CardDescription>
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
                              {classmate.stepen}. {t("dijeteDashboard.levelSuffix")}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-600 text-center py-4">
                      {t("dijeteDashboard.onlyStudent")}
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
                {t("dijeteDashboard.notesFromMualim")}
              </h2>
              <Badge variant="destructive" className="text-lg">
                {unreadNotes.length} {unreadNotes.length === 1 ? t("dijeteDashboard.newSingle") : t("dijeteDashboard.newPlural")}
              </Badge>
            </div>

            <div className="space-y-4">
              {unreadNotes.map((note) => {
                const timeAgo = formatDistanceToNow(new Date(note.createdAt), {
                  addSuffix: true,
                  locale: dateLocale,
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
                        <Badge variant="default">{t("dijeteDashboard.new")}</Badge>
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
                        {t("dijeteDashboard.markAsRead")}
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
