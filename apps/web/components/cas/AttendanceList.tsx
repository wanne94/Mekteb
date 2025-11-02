"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ClassSession, AttendanceStatus } from "@mekteb/shared";
import {
  getStudentById,
  getAttendanceRecord,
  markAttendance,
  getAbsenceReportsByDate,
} from "@mekteb/shared";

interface AttendanceListProps {
  session: ClassSession;
  userId: string;
  onAttendanceUpdated: () => void;
}

export function AttendanceList({
  session,
  userId,
  onAttendanceUpdated,
}: AttendanceListProps) {
  const absenceReports = getAbsenceReportsByDate(session.sessionDate);

  const handleMarkAttendance = (
    studentId: number,
    status: AttendanceStatus
  ) => {
    try {
      markAttendance({
        sessionId: session.id,
        studentId,
        status,
        markedBy: userId,
      });
      onAttendanceUpdated();
    } catch (error) {
      console.error("Greška prilikom označavanja prisustva:", error);
      alert("Došlo je do greške");
    }
  };

  const stats = {
    total: session.expectedStudentIds.length,
    present: 0,
    absent: 0,
    excused: 0,
  };

  session.expectedStudentIds.forEach((studentId) => {
    const record = getAttendanceRecord(session.id, studentId);
    if (record) {
      if (record.status === "present") stats.present++;
      else if (record.status === "absent") stats.absent++;
      else if (record.status === "excused") stats.excused++;
    }
  });

  const isEditable = session.status === "in_progress";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Prisustvo učenika</CardTitle>
        <CardDescription>
          Ukupno: {stats.total} | Prisutno: {stats.present} | Odsutno:{" "}
          {stats.absent} | Opravdano: {stats.excused}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {session.expectedStudentIds.map((studentId) => {
            const student = getStudentById(studentId);
            const attendanceRecord = getAttendanceRecord(session.id, studentId);
            const hasAbsenceReport = absenceReports.some(
              (report) => report.studentId === studentId
            );

            return (
              <div
                key={studentId}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200"
              >
                <div>
                  <p className="font-medium text-slate-900">
                    {student
                      ? `${student.firstName} ${student.lastName}`
                      : "Nepoznat učenik"}
                  </p>
                  {hasAbsenceReport && (
                    <p className="text-xs text-amber-600 mt-1">
                      Roditelj prijavio izostanak
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {isEditable ? (
                    <>
                      <Button
                        size="sm"
                        variant={
                          attendanceRecord?.status === "present"
                            ? "default"
                            : "outline"
                        }
                        onClick={() =>
                          handleMarkAttendance(studentId, "present")
                        }
                      >
                        Prisutan
                      </Button>
                      <Button
                        size="sm"
                        variant={
                          attendanceRecord?.status === "absent"
                            ? "destructive"
                            : "outline"
                        }
                        onClick={() => handleMarkAttendance(studentId, "absent")}
                      >
                        Odsutan
                      </Button>
                      <Button
                        size="sm"
                        variant={
                          attendanceRecord?.status === "excused"
                            ? "secondary"
                            : "outline"
                        }
                        onClick={() =>
                          handleMarkAttendance(studentId, "excused")
                        }
                      >
                        Opravdan
                      </Button>
                    </>
                  ) : (
                    <>
                      {attendanceRecord ? (
                        <Badge
                          variant={
                            attendanceRecord.status === "present"
                              ? "default"
                              : attendanceRecord.status === "excused"
                              ? "secondary"
                              : "destructive"
                          }
                        >
                          {attendanceRecord.status === "present"
                            ? "Prisutan"
                            : attendanceRecord.status === "excused"
                            ? "Opravdan"
                            : "Odsutan"}
                        </Badge>
                      ) : (
                        <Badge variant="outline">Nije označeno</Badge>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {!isEditable && (
          <p className="text-sm text-slate-500 mt-4 text-center">
            Prisustvo se može označavati samo dok je čas u toku
          </p>
        )}
      </CardContent>
    </Card>
  );
}
