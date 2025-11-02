"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import {
  AbsenceReportForm,
  AbsenceFormData,
} from "@/components/izostanak/AbsenceReportForm";
import {
  getChildrenByParentId,
  createAbsenceReport,
  createNotification,
  getSessionsByOrganizationId,
} from "@mekteb/shared";

export default function PrijaviIzostanakPage({
  params,
}: {
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = React.use(params);
  const router = useRouter();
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
  const children = getChildrenByParentId(parentId);

  const handleSubmitAbsence = (data: AbsenceFormData) => {
    try {
      const report = createAbsenceReport({
        organizationId: session.organizationId,
        studentId: data.studentId,
        parentId,
        absenceDate: data.absenceDate,
        reason: data.reason,
      });

      // Pronađi čas za taj datum i dohvati mualima ID
      const sessions = getSessionsByOrganizationId(session.organizationId);
      const sessionForDate = sessions.find(
        (s) => s.sessionDate === data.absenceDate
      );

      if (sessionForDate) {
        // Kreiraj notifikaciju za mualima
        createNotification({
          organizationId: session.organizationId,
          recipientId: `user_${sessionForDate.mualimId}`,
          type: "absence_report",
          title: "Nova prijava izostanka",
          message: `Roditelj je prijavio izostanak za učenika na dan ${new Date(
            data.absenceDate
          ).toLocaleDateString("bs-BA")}. Razlog: ${data.reason}`,
          relatedEntityType: "absence",
          relatedEntityId: report.id,
        });
      }

      alert(
        `Izostanak je uspješno prijavljen!\n\nDatum: ${new Date(
          data.absenceDate
        ).toLocaleDateString("bs-BA")}`
      );

      router.push(`/org/${orgSlug}/roditelj/izostanci`);
    } catch (error: any) {
      console.error("Greška prilikom prijave izostanka:", error);
      alert(error.message || "Došlo je do greške prilikom prijave izostanka.");
    }
  };

  const handleCancel = () => {
    router.push(`/org/${orgSlug}/roditelj`);
  };

  return (
    <>
      <Header
        role="parent"
        userName={`${session.firstName} ${session.lastName}`}
        orgSlug={orgSlug}
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">
              Prijavi izostanak
            </h1>
            <p className="text-slate-600 mt-2">
              Prijavite izostanak djeteta za određeni dan
            </p>
          </div>

          {/* Form Card */}
          <Card>
            <CardHeader>
              <CardTitle>Prijava izostanka</CardTitle>
              <CardDescription>
                Popunite informacije o izostanku vašeg djeteta
              </CardDescription>
            </CardHeader>
            <CardContent>
              {children.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-8">
                  Nemate prijavljenu djecu
                </p>
              ) : (
                <AbsenceReportForm
                  children={children}
                  onSubmit={handleSubmitAbsence}
                  onCancel={handleCancel}
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
