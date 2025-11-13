'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  getClassById,
  getSessionById,
  getStudentById,
  updateSession,
  updateAttendance,
  addGradeToSession,
  addTopicToSession,
  removeTopicFromSession,
  type ClassSession,
  type Student,
} from '@mekteb/shared';
import { ArrowLeft, Save } from 'lucide-react';
import { AttendanceList } from '@/components/class-session/AttendanceList';
import { LessonTopics } from '@/components/class-session/LessonTopics';
import { ClassNotes } from '@/components/class-session/ClassNotes';
import { StudentGrading } from '@/components/class-session/StudentGrading';

interface PageProps {
  params: Promise<{
    orgSlug: string;
    id: string;
    sessionId: string;
  }>;
}

export default function EditSessionPage({ params }: PageProps) {
  const router = useRouter();
  const [orgSlug, setOrgSlug] = useState<string>('');
  const [razredId, setRazredId] = useState<number | null>(null);
  const [sessionId, setSessionId] = useState<string>('');
  const [session, setSession] = useState<ClassSession | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    params.then(({ orgSlug: slug, id, sessionId: sId }) => {
      setOrgSlug(slug);
      const parsedId = parseInt(id);
      setRazredId(parsedId);
      setSessionId(sId);

      const loadedSession = getSessionById(sId);
      setSession(loadedSession || null);

      const razred = getClassById(parsedId);
      if (razred) {
        const loadedStudents = razred.studentIds
          .map((studentId) => getStudentById(studentId))
          .filter((s): s is Student => s !== undefined);
        setStudents(loadedStudents);
      }
    });
  }, [params]);

  const handleToggleAttendance = (studentId: string, present: boolean) => {
    if (!session) return;
    updateAttendance(session.id, studentId, present);
    const updatedSession = getSessionById(session.id);
    setSession(updatedSession || null);
    setHasChanges(true);
  };

  const handleAddTopic = (topic: string) => {
    if (!session) return;
    addTopicToSession(session.id, topic);
    const updatedSession = getSessionById(session.id);
    setSession(updatedSession || null);
    setHasChanges(true);
  };

  const handleRemoveTopic = (topic: string) => {
    if (!session) return;
    removeTopicFromSession(session.id, topic);
    const updatedSession = getSessionById(session.id);
    setSession(updatedSession || null);
    setHasChanges(true);
  };

  const handleNotesChange = (notes: string) => {
    if (!session) return;
    updateSession(session.id, { notes });
    const updatedSession = getSessionById(session.id);
    setSession(updatedSession || null);
    setHasChanges(true);
  };

  const handleAddGrade = (studentId: string, grade: number, comment?: string) => {
    if (!session) return;
    addGradeToSession(session.id, studentId, grade, comment);
    const updatedSession = getSessionById(session.id);
    setSession(updatedSession || null);
    setHasChanges(true);
  };

  const handleSaveAndClose = () => {
    router.push(`/org/${orgSlug}/mualim/razred/${razredId}/casovi`);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('bs-BA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('bs-BA', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (razredId === null || !session) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-slate-600">
                {session === null ? 'Čas nije pronađen' : 'Učitavanje...'}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Izmijeni čas
            </h1>
            <p className="text-slate-600">
              {formatDate(session.startTime)} • {formatTime(session.startTime)}
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleSaveAndClose} disabled={!hasChanges}>
              <Save className="mr-2 h-4 w-4" />
              {hasChanges ? 'Sačuvaj i zatvori' : 'Zatvori'}
            </Button>
            <Button asChild variant="outline">
              <Link href={`/org/${orgSlug}/mualim/razred/${razredId}/casovi`}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Nazad
              </Link>
            </Button>
          </div>
        </div>

        {/* Info Card */}
        {hasChanges && (
          <Card className="mb-6 border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="text-blue-900">Izmjene sačuvane</CardTitle>
              <CardDescription className="text-blue-700">
                Sve promjene se automatski čuvaju. Možete zatvoriti stranicu kada završite.
              </CardDescription>
            </CardHeader>
          </Card>
        )}

        {/* Edit Form */}
        <div className="grid gap-6 md:grid-cols-2">
          <AttendanceList
            students={students}
            attendance={session.attendance}
            onToggleAttendance={handleToggleAttendance}
          />

          <LessonTopics
            topics={session.topics}
            onAddTopic={handleAddTopic}
            onRemoveTopic={handleRemoveTopic}
          />

          <ClassNotes notes={session.notes} onNotesChange={handleNotesChange} />

          <StudentGrading
            students={students}
            grades={session.grades}
            onAddGrade={handleAddGrade}
          />
        </div>
      </div>
    </div>
  );
}
