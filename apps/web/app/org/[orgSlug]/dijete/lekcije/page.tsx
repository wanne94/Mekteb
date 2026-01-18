"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/layout/Header";
import { apiClient } from "@/lib/api/client";
import { BookOpen, FileText } from "lucide-react";

interface StudentData {
  id: string;
  firstName: string;
  lastName: string;
  stepen: number;
}

interface Lesson {
  id: string;
  title: string;
  stepen: number;
  orderIndex: number;
  materialsCount: number;
}

export default function LekcijePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { user, isLoading, getOrganizationIdBySlug } = useAuth();

  const [studentData, setStudentData] = useState<StudentData | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  const organizationId = getOrganizationIdBySlug(orgSlug);
  const userId = user?.id;

  useEffect(() => {
    async function fetchData() {
      if (!organizationId || !userId) return;

      try {
        setDataLoading(true);

        const student = await apiClient.get<StudentData>(
          `/students?organizationId=${organizationId}&userId=${userId}`
        );
        setStudentData(student);

        if (student.stepen) {
          const lessonsData = await apiClient.get<Lesson[]>(
            `/lessons?stepen=${student.stepen}&organizationId=${organizationId}&includeMaterialsCount=true`
          );
          setLessons(lessonsData);
        }
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setDataLoading(false);
      }
    }

    if (!isLoading && organizationId && userId) {
      fetchData();
    }
  }, [isLoading, organizationId, userId]);

  if (isLoading || dataLoading) {
    return (
      <>
        <Header role="dijete" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Učitavanje...</p>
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
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Lekcije
            </h1>
            <p className="text-slate-600">
              {studentData && `${studentData.stepen}. stepen - ${lessons.length} lekcija`}
            </p>
          </div>

          {lessons.length === 0 ? (
            <Card>
              <CardContent className="py-8">
                <p className="text-center text-slate-500">Nema dostupnih lekcija</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lessons.map((lesson) => (
                <Card key={lesson.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-5 w-5 text-blue-600" />
                        <Badge variant="secondary">#{lesson.orderIndex}</Badge>
                      </div>
                      {lesson.materialsCount > 0 && (
                        <Badge className="bg-green-100 text-green-800 border-green-200">
                          <FileText className="h-3 w-3 mr-1" />
                          {lesson.materialsCount}
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg mt-2">{lesson.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button asChild className="w-full" variant="outline">
                      <Link href={`/org/${orgSlug}/dijete/lekcije/${lesson.id}`}>
                        Otvori lekciju
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
