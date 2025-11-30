"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { AbsenceReport } from "@mekteb/shared";
import { getStudentById } from "@mekteb/shared";

interface AbsenceListProps {
  absenceReports: AbsenceReport[];
}

export function AbsenceList({ absenceReports }: AbsenceListProps) {
  if (absenceReports.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-slate-500">Nema prijavljenih izostanaka</p>
        </CardContent>
      </Card>
    );
  }

  // Sort by date (newest first)
  const sortedReports = [...absenceReports].sort(
    (a, b) => b.absenceDate.localeCompare(a.absenceDate)
  );

  return (
    <div className="space-y-3">
      {sortedReports.map((report) => {
        const student = getStudentById(report.studentId);
        const formattedDate = new Date(report.absenceDate).toLocaleDateString(
          "bs-BA",
          {
            weekday: "short",
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          }
        );

        return (
          <Card key={report.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-slate-900">
                      {student
                        ? `${student.firstName} ${student.lastName}`
                        : "Nepoznato dijete"}
                    </h3>
                    {report.read ? (
                      <Badge variant="outline">Pročitano</Badge>
                    ) : (
                      <Badge variant="default">Novo</Badge>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 mb-2">
                    {formattedDate}
                  </p>
                  <p className="text-sm text-slate-700">{report.reason}</p>
                  <p className="text-xs text-slate-500 mt-2">
                    Prijavljeno:{" "}
                    {new Date(report.createdAt).toLocaleDateString("bs-BA")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
