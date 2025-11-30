'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { ClassSession } from '@/types/session';
import { Clock } from 'lucide-react';

// Generički student tip koji radi sa oba izvora (shared i API)
interface StudentBase {
  id: string | number;
  firstName: string;
  lastName: string;
}
import { AttendanceList } from './AttendanceList';
import { LessonTopics } from './LessonTopics';
import { ClassNotes } from './ClassNotes';
import { StudentGrading } from './StudentGrading';
import { EndClassButton } from './EndClassButton';

interface ActiveClassSessionProps {
  session: ClassSession;
  students: StudentBase[];
  onToggleAttendance: (studentId: string, present: boolean) => void;
  onAddTopic: (topic: string) => void;
  onRemoveTopic: (topic: string) => void;
  onNotesChange: (notes: string) => void;
  onAddGrade: (studentId: string, grade: number, comment?: string) => void;
  onEndClass: () => void;
}

/**
 * Glavni panel za aktivnu sesiju časa
 * Prikazuje sve relevantne informacije i omogućava upravljanje časom
 */
export function ActiveClassSession({
  session,
  students,
  onToggleAttendance,
  onAddTopic,
  onRemoveTopic,
  onNotesChange,
  onAddGrade,
  onEndClass,
}: ActiveClassSessionProps) {
  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('bs-BA', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header sa informacijama o času */}
      <Card className="border-primary">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Čas u toku
              </CardTitle>
              <CardDescription>
                Započet u {formatTime(session.startTime)}
              </CardDescription>
            </div>
            <Badge variant="default" className="bg-green-500">
              Aktivan
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex justify-end">
            <EndClassButton onEndClass={onEndClass} />
          </div>
        </CardContent>
      </Card>

      {/* Grid sa komponentama */}
      <div className="grid gap-6 md:grid-cols-2">
        <AttendanceList
          students={students}
          attendance={session.attendance}
          onToggleAttendance={onToggleAttendance}
        />

        <LessonTopics
          topics={session.topics}
          onAddTopic={onAddTopic}
          onRemoveTopic={onRemoveTopic}
        />

        <ClassNotes notes={session.notes} onNotesChange={onNotesChange} />

        <StudentGrading
          students={students}
          grades={session.grades}
          onAddGrade={onAddGrade}
        />
      </div>
    </div>
  );
}
