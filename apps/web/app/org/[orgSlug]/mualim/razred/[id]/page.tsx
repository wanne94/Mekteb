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
} from '@mekteb/shared';
import { ClassStudentsTab } from "@/components/dashboard/mualim/ClassStudentsTab";
import { ClassSubjectsTab } from "@/components/dashboard/mualim/ClassSubjectsTab";

interface PageProps {
  params: Promise<{
    orgSlug: string;
    id: string;
  }>;
}

export default function RazredDetailsPage({ params }: PageProps) {
  const [orgSlug, setOrgSlug] = useState<string>("");
  const [razredId, setRazredId] = useState<number | null>(null);
  const [razred, setRazred] = useState<ReturnType<typeof getClassById>>(undefined);
  const [students, setStudents] = useState<Array<ReturnType<typeof getStudentById>>>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  // Učitaj podatke
  useEffect(() => {
    params.then(({ orgSlug: slug, id }) => {
      setOrgSlug(slug);
      const parsedId = parseInt(id);
      setRazredId(parsedId);

      const loadedRazred = getClassById(parsedId);
      setRazred(loadedRazred);

      if (loadedRazred) {
        const loadedStudents = loadedRazred.studentIds
          .map((studentId) => getStudentById(studentId))
          .filter((s) => s !== undefined);
        setStudents(loadedStudents);
      }
    });
  }, [params, refreshKey]);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  if (razredId === null || !razred) {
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
          <Button asChild variant="outline">
            <Link href={`/org/${orgSlug}/mualim`}>← Nazad</Link>
          </Button>
        </div>

        {/* Tabs navigacija */}
        <Tabs defaultValue="students" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="students">👥 Učenici</TabsTrigger>
            <TabsTrigger value="subjects">📚 Predmeti</TabsTrigger>
          </TabsList>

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
