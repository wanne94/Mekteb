"use client";

import * as React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ClassSession } from "@mekteb/shared";
import { getRazredById, getAbsenceReportsByDate } from "@mekteb/shared";

interface SessionsListProps {
  sessions: ClassSession[];
  orgSlug: string;
}

export function SessionsList({ sessions, orgSlug }: SessionsListProps) {
  if (sessions.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-slate-500">Nema zakazanih časova</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {sessions.map((session) => {
        const razred = getRazredById(session.razredId);
        const absenceReports = getAbsenceReportsByDate(session.sessionDate);
        const relevantAbsences = absenceReports.filter((report) =>
          session.expectedStudentIds.includes(report.studentId)
        );
        const expectedAttendance =
          session.expectedStudentIds.length - relevantAbsences.length;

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

        const formattedDate = new Date(session.sessionDate).toLocaleDateString(
          "bs-BA",
          {
            weekday: "short",
            day: "2-digit",
            month: "2-digit",
          }
        );

        return (
          <Card
            key={session.id}
            className="hover:shadow-md transition-shadow"
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-slate-900">
                      {razred?.naziv || "Nepoznat razred"}
                    </h3>
                    <Badge className={statusColors[session.status]}>
                      {statusLabels[session.status]}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-600">
                    <span>{formattedDate}</span>
                    <span>•</span>
                    <span>
                      Očekivano učenika: {expectedAttendance}/
                      {session.expectedStudentIds.length}
                    </span>
                    {relevantAbsences.length > 0 && (
                      <>
                        <span>•</span>
                        <span className="text-amber-600">
                          {relevantAbsences.length}{" "}
                          {relevantAbsences.length === 1
                            ? "izostanak"
                            : "izostanka"}
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <Link href={`/org/${orgSlug}/mualim/cas/${session.id}`}>
                  <Button variant="outline" size="sm">
                    {session.status === "scheduled"
                      ? "Započni čas"
                      : session.status === "in_progress"
                      ? "Nastavi čas"
                      : "Pregled"}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
