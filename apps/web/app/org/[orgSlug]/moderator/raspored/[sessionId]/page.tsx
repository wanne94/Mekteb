"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import {
  getSessionById,
  getRazredById,
  getMualimById,
  getStudentById,
  getAttendanceBySessionId,
  getAbsenceReportsByDate,
  cancelSession,
  deleteSession,
} from "@mekteb/shared";

export default function SessionDetailPage({
  params,
}: {
  params: Promise<{ orgSlug: string; sessionId: string }>;
}) {
  const { orgSlug, sessionId } = React.use(params);
  const router = useRouter();
  const { session: authSession, isLoading } = useAuth();

  const classSession = getSessionById(sessionId);

  if (isLoading) {
    return (
      <>
        <Header role="moderator" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Učitavanje...</p>
          </div>
        </div>
      </>
    );
  }

  if (!authSession || !classSession) {
    return (
      <>
        <Header role="moderator" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-slate-500">Čas nije pronađen</p>
                <Link href={`/org/${orgSlug}/moderator/raspored`}>
                  <Button className="mt-4" variant="outline">
                    Nazad na raspored
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    );
  }

  const razred = getRazredById(classSession.razredId);
  const mualim = getMualimById(classSession.mualimId);
  const attendanceRecords = getAttendanceBySessionId(sessionId);
  const absenceReports = getAbsenceReportsByDate(classSession.sessionDate);

  const statusColors = {
    scheduled: "bg-blue-100 text-blue-800",
    in_progress: "bg-green-100 text-green-800",
    completed: "bg-gray-100 text-gray-800",
    cancelled: "bg-red-100 text-red-800",
  };

  const statusLabels = {
    scheduled: "Zakazan",
    in_progress: "U toku",
    completed: "Završen",
    cancelled: "Otkazan",
  };

  const formattedDate = new Date(classSession.sessionDate).toLocaleDateString("bs-BA", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const handleCancelSession = () => {
    if (confirm("Da li ste sigurni da želite otkazati ovaj čas?")) {
      try {
        cancelSession(sessionId);
        alert("Čas je uspješno otkazan");
        router.refresh();
      } catch (error) {
        console.error("Greška prilikom otkazivanja časa:", error);
        alert("Došlo je do greške prilikom otkazivanja časa");
      }
    }
  };

  const handleDeleteSession = () => {
    if (
      confirm(
        "Da li ste sigurni da želite obrisati ovaj čas? Ova akcija se ne može poništiti."
      )
    ) {
      try {
        deleteSession(sessionId);
        alert("Čas je uspješno obrisan");
        router.push(`/org/${orgSlug}/moderator/raspored`);
      } catch (error) {
        console.error("Greška prilikom brisanja časa:", error);
        alert("Došlo je do greške prilikom brisanja časa");
      }
    }
  };

  const relevantAbsences = absenceReports.filter((report) =>
    classSession.expectedStudentIds.includes(report.studentId)
  );

  const expectedAttendance = classSession.expectedStudentIds.length - relevantAbsences.length;

  return (
    <>
      <Header
        role="moderator"
        userName={`${authSession.firstName} ${authSession.lastName}`}
        orgSlug={orgSlug}
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">Detalji časa</h1>
                <p className="text-slate-600 mt-2">{razred?.naziv || "Nepoznat razred"}</p>
              </div>
              <Badge className={statusColors[classSession.status]}>
                {statusLabels[classSession.status]}
              </Badge>
            </div>
          </div>

          {/* Main info card */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Osnovne informacije</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-600">Datum</p>
                  <p className="font-medium">{formattedDate}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Razred</p>
                  <p className="font-medium">{razred?.naziv}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Mualim</p>
                  <p className="font-medium">
                    {mualim ? `${mualim.firstName} ${mualim.lastName}` : "Nepoznat"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Status</p>
                  <p className="font-medium">{statusLabels[classSession.status]}</p>
                </div>
              </div>

              {classSession.notes && (
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-sm text-slate-600 mb-1">Bilješke</p>
                  <p className="text-slate-900">{classSession.notes}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Učenici */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Učenici</CardTitle>
              <CardDescription>
                Ukupno: {classSession.expectedStudentIds.length} | Očekivani prisustvo:{" "}
                {expectedAttendance}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {classSession.expectedStudentIds.map((studentId) => {
                  const student = getStudentById(studentId);
                  const hasAbsence = relevantAbsences.some(
                    (report) => report.studentId === studentId
                  );
                  const attendance = attendanceRecords.find(
                    (a) => a.studentId === studentId
                  );

                  return (
                    <div
                      key={studentId}
                      className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium">
                          {student ? `${student.firstName} ${student.lastName}` : "Nepoznat"}
                        </p>
                        {hasAbsence && (
                          <p className="text-xs text-amber-600 mt-1">
                            Prijavljen izostanak
                          </p>
                        )}
                      </div>
                      {attendance && (
                        <Badge
                          variant={
                            attendance.status === "present"
                              ? "default"
                              : attendance.status === "excused"
                              ? "secondary"
                              : "destructive"
                          }
                        >
                          {attendance.status === "present"
                            ? "Prisutan"
                            : attendance.status === "excused"
                            ? "Opravdan"
                            : "Odsutan"}
                        </Badge>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-3">
            <Link href={`/org/${orgSlug}/moderator/raspored`}>
              <Button variant="outline">Nazad na raspored</Button>
            </Link>
            {classSession.status === "scheduled" && (
              <>
                <Button variant="destructive" onClick={handleCancelSession}>
                  Otkaži čas
                </Button>
                <Button variant="outline" onClick={handleDeleteSession}>
                  Obriši čas
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
