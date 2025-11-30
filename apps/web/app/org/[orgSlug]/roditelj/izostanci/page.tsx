"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { AbsenceList } from "@/components/izostanak/AbsenceList";
import { getAbsenceReportsByParentId } from "@mekteb/shared";

export default function IzostanciPage({
  params,
}: {
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = React.use(params);
  const { session, isLoading } = useAuth();

  if (isLoading) {
    return (
      <>
        <Header role="parent" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Učitavanje...</p>
          </div>
        </div>
      </>
    );
  }

  if (!session) {
    return null;
  }

  const parentId = parseInt(session.userId.replace("user_", ""), 10);
  const absenceReports = getAbsenceReportsByParentId(parentId);

  return (
    <>
      <Header
        role="parent"
        userName={`${session.firstName} ${session.lastName}`}
        orgSlug={orgSlug}
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">
                  Prijavljeni izostanci
                </h1>
                <p className="text-slate-600 mt-2">
                  Pregled svih prijavljenih izostanaka
                </p>
              </div>
              <Link href={`/org/${orgSlug}/roditelj/izostanak/prijavi`}>
                <Button>+ Prijavi izostanak</Button>
              </Link>
            </div>
          </div>

          {/* List */}
          <AbsenceList absenceReports={absenceReports} />
        </div>
      </div>
    </>
  );
}
