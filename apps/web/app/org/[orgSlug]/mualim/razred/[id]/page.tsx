"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ClassStudentsTab } from "@/components/dashboard/mualim/ClassStudentsTab";
import { QuizzesTab } from "@/components/dashboard/mualim/QuizzesTab";
import { LessonMaterialViewer } from "@/components/shared/LessonMaterialViewer";
import { AddMaterialDialog } from "@/components/dialogs/AddMaterialDialog";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/layout/Header";
import { useRazredi, type Razred } from "@/hooks/useRazredi";
import { useStudents, type Student } from "@/hooks/useStudents";
import { useLessons } from "@/hooks/useLessons";
import { calculateProgressPercentage } from "@/lib/utils/progress";
import { FileText, Plus, Eye } from "lucide-react";
import { apiClient } from "@/lib/api/client";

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
  razredId: string;
}) {
  const { user, getOrganizationIdBySlug } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);
  const userId = user?.id;

  const { getRazredById } = useRazredi({
    organizationId: organizationId || undefined,
    autoFetch: false
  });
  const { students: allStudents, fetchStudents } = useStudents({
    organizationId: organizationId || undefined,
    razredId: razredId,
    autoFetch: false
  });
  const { lessons, fetchLessons } = useLessons({
    stepen: undefined,
    autoFetch: false
  });

  const [razred, setRazred] = useState<Razred | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  // State za materijale
  const [selectedLessonForView, setSelectedLessonForView] = useState<{ id: string; title: string } | null>(null);
  const [selectedLessonForAdd, setSelectedLessonForAdd] = useState<{ id: string; title: string } | null>(null);
  const [lessonMaterialCounts, setLessonMaterialCounts] = useState<Record<string, number>>({});

  // Učitaj podatke
  useEffect(() => {
    if (!organizationId) return;

    const loadData = async () => {
      try {
        setLoading(true);
        const [loadedRazred] = await Promise.all([
          getRazredById(razredId, organizationId),
          fetchStudents(),
          fetchLessons()
        ]);
        setRazred(loadedRazred);
      } catch (error) {
        console.error('Failed to load razred:', error);
        setRazred(null);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [razredId, refreshKey, getRazredById, fetchStudents, fetchLessons, organizationId]);

  // Učenici su već filtrirani po razredu kroz useStudents hook
  useEffect(() => {
    setStudents(allStudents);
  }, [allStudents]);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  // Funkcija za dohvaćanje broja materijala za lekciju
  const fetchMaterialCount = async (lessonId: string) => {
    try {
      const response = await apiClient.get<{ materials: unknown[] }>(
        `/lessons/${lessonId}/materials?organizationId=${organizationId}`
      );
      setLessonMaterialCounts(prev => ({
        ...prev,
        [lessonId]: response.materials.length
      }));
    } catch {
      // Ignore error, default to 0
    }
  };

  // Dohvati broj materijala za sve lekcije razreda
  useEffect(() => {
    if (razred && lessons.length > 0 && organizationId) {
      const stepenLessons = lessons.filter(l => l.stepen === razred.stepen);
      stepenLessons.forEach(lesson => {
        fetchMaterialCount(lesson.id);
      });
    }
  }, [razred, lessons, organizationId]);

  // Handler nakon dodavanja materijala
  const handleMaterialAdded = (lessonId: string) => {
    fetchMaterialCount(lessonId);
  };

  if (loading) {
    return (
      <>
        <Header
          role="mualim"
          userName={user?.name || undefined}
          userEmail={user?.email || undefined}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-center text-slate-600">Učitavanje...</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    );
  }

  if (!razred) {
    return (
      <>
        <Header
          role="mualim"
          userName={user?.name || undefined}
          userEmail={user?.email || undefined}
          orgSlug={orgSlug}
        />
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
      </>
    );
  }

  // Kalkuliši prosječan napredak
  const avgProgress =
    students.length > 0
      ? Math.round(
          students.reduce((sum, s) => {
            if (!s) return sum;
            return sum + calculateProgressPercentage(s.stepen as 1|2|3|4|5, s.progress as Record<string, boolean>);
          }, 0) / students.length
        )
      : 0;

  return (
    <>
      <Header
        role="mualim"
        userName={user?.name || undefined}
        userEmail={user?.email || undefined}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Page Title */}
          <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {razred.naziv}
            </h1>
            <p className="text-slate-600">
              Stepen {razred.stepen} • {students.length} učenika • Prosječan napredak: {avgProgress}%
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href={`/org/${orgSlug}/mualim`}>← Nazad</Link>
          </Button>
        </div>

        {/* Tabs navigacija */}
        <Tabs defaultValue="students" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="students">Ucenici</TabsTrigger>
            <TabsTrigger value="lessons">Lekcije</TabsTrigger>
            <TabsTrigger value="quizzes">Kvizovi</TabsTrigger>
          </TabsList>

          {/* TAB 1: UČENICI */}
          <TabsContent value="students" className="space-y-6">
            <ClassStudentsTab
              key={`students-${refreshKey}`}
              students={students}
              razredId={razredId}
              organizationId={organizationId || ''}
              mualimId={userId || ''}
              orgSlug={orgSlug}
              onStudentRemoved={handleRefresh}
            />
          </TabsContent>

          {/* TAB 2: LEKCIJE */}
          <TabsContent value="lessons" className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-4">Lekcije za {razred.stepen}. stepen</h3>
                <div className="space-y-2">
                  {lessons
                    .filter(l => l.stepen === razred.stepen)
                    .map(lesson => {
                      const materialCount = lessonMaterialCounts[lesson.id] || 0;
                      return (
                        <div key={lesson.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                          <div className="flex items-center gap-3">
                            <span className="font-medium">{lesson.title}</span>
                            {materialCount > 0 && (
                              <Badge variant="secondary" className="text-xs">
                                <FileText className="w-3 h-3 mr-1" />
                                {materialCount}
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            {materialCount > 0 && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setSelectedLessonForView({ id: lesson.id, title: lesson.title })}
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                Pregledaj
                              </Button>
                            )}
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedLessonForAdd({ id: lesson.id, title: lesson.title })}
                            >
                              <Plus className="w-4 h-4 mr-1" />
                              Dodaj materijal
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  {lessons.filter(l => l.stepen === razred.stepen).length === 0 && (
                    <p className="text-slate-500 text-center py-4">Nema lekcija za ovaj stepen</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Material Viewer Dialog */}
            {selectedLessonForView && organizationId && (
              <LessonMaterialViewer
                lessonId={selectedLessonForView.id}
                lessonTitle={selectedLessonForView.title}
                isOpen={!!selectedLessonForView}
                onClose={() => setSelectedLessonForView(null)}
                organizationId={organizationId}
                canAddMaterial={true}
                uploadedBy={userId || ''}
              />
            )}

            {/* Add Material Dialog */}
            {selectedLessonForAdd && organizationId && userId && (
              <AddMaterialDialog
                open={!!selectedLessonForAdd}
                onOpenChange={(open) => !open && setSelectedLessonForAdd(null)}
                lessonId={selectedLessonForAdd.id}
                lessonTitle={selectedLessonForAdd.title}
                organizationId={organizationId}
                uploadedBy={userId}
                onSuccess={() => {
                  handleMaterialAdded(selectedLessonForAdd.id);
                  setSelectedLessonForAdd(null);
                }}
              />
            )}
          </TabsContent>

          {/* TAB 3: KVIZOVI */}
          <TabsContent value="quizzes" className="space-y-6">
            <QuizzesTab
              razredId={razredId}
              organizationId={organizationId || ''}
              mualimId={userId || ''}
            />
          </TabsContent>
        </Tabs>
        </div>
      </div>
    </>
  );
}

// Glavna komponenta sa Provider-om
export default function RazredDetailsPage({ params }: PageProps) {
  const [orgSlug, setOrgSlug] = useState<string>("");
  const [razredId, setRazredId] = useState<string | null>(null);

  // Učitaj params
  useEffect(() => {
    params.then(({ orgSlug: slug, id }) => {
      setOrgSlug(slug);
      setRazredId(id); // ID je sada string (npr. "razred_1")
    });
  }, [params]);

  if (!razredId) {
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

  return <RazredContent orgSlug={orgSlug} razredId={razredId} />;
}
