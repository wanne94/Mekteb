'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import type { StudentAttendance } from '@/types/session';
import { Users } from 'lucide-react';

// Generički student tip koji radi sa oba izvora (shared i API)
interface StudentBase {
  id: string | number;
  firstName: string;
  lastName: string;
  stepen?: number | 1 | 2 | 3 | 4 | 5;
}

interface AttendanceListProps {
  students: StudentBase[];
  attendance: StudentAttendance[];
  onToggleAttendance: (studentId: string, present: boolean) => void;
  readonly?: boolean;
}

/**
 * Lista prisustva učenika
 * Omogućava mualimima da označe koji učenici su prisutni
 */
export function AttendanceList({
  students,
  attendance,
  onToggleAttendance,
  readonly = false,
}: AttendanceListProps) {
  const getPresentStatus = (studentId: string): boolean => {
    const record = attendance.find(a => a.studentId === `ucenik_${studentId}`);
    return record?.present ?? true;
  };

  const presentCount = students.filter(s => getPresentStatus(String(s.id))).length;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Prisustvo
            </CardTitle>
            <CardDescription>
              {presentCount} od {students.length} učenika{' '}
              {presentCount === 1 ? 'je prisutan' : 'su prisutni'}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {students.map((student) => {
            const studentId = `ucenik_${student.id}`;
            const isPresent = getPresentStatus(String(student.id));

            return (
              <div
                key={student.id}
                className="flex items-center justify-between rounded-lg border p-3 hover:bg-accent"
              >
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id={`attendance-${student.id}`}
                    checked={isPresent}
                    onCheckedChange={(checked) => {
                      if (!readonly) {
                        onToggleAttendance(studentId, checked as boolean);
                      }
                    }}
                    disabled={readonly}
                  />
                  <Label
                    htmlFor={`attendance-${student.id}`}
                    className="cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {student.firstName} {student.lastName}
                  </Label>
                </div>
                <div className="text-xs text-muted-foreground">
                  {student.stepen}. stepen
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
