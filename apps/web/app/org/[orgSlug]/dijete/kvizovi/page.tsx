"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/layout/Header";
import { AvailableQuizzes } from "@/components/quiz/AvailableQuizzes";
import { apiClient } from "@/lib/api/client";

interface StudentData {
  id: string;
  firstName: string;
  lastName: string;
}

export default function KvizoviPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { user, isLoading, getOrganizationIdBySlug } = useAuth();

  const [studentData, setStudentData] = useState<StudentData | null>(null);
  const [dataLoading, setDataLoading] = useState(true);

  const organizationId = getOrganizationIdBySlug(orgSlug);
  const userId = user?.id;

  // Fetch student data
  useEffect(() => {
    async function fetchStudentData() {
      if (!organizationId || !userId) return;

      try {
        setDataLoading(true);
        const data = await apiClient.get<StudentData>(
          `/students?organizationId=${organizationId}&userId=${userId}`
        );
        setStudentData(data);
      } catch (err) {
        console.error('[KvizoviPage] Error fetching student:', err);
      } finally {
        setDataLoading(false);
      }
    }

    if (!isLoading && organizationId && userId) {
      fetchStudentData();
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
              Kvizovi
            </h1>
            <p className="text-slate-600">
              Testiraj svoje znanje kroz kvizove
            </p>
          </div>

          {organizationId && studentData?.id && (
            <AvailableQuizzes
              organizationId={organizationId}
              studentId={studentData.id}
              orgSlug={orgSlug}
            />
          )}
        </div>
      </div>
    </>
  );
}
