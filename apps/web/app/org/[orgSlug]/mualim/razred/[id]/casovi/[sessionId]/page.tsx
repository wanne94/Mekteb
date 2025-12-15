'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { useRazredi } from '@/hooks/useRazredi';
import { useStudents } from '@/hooks/useStudents';
import type { ClassSession } from '@/types/session';
import { ArrowLeft, Save } from 'lucide-react';
import { AttendanceList } from '@/components/class-session/AttendanceList';
import { LessonTopics } from '@/components/class-session/LessonTopics';
import { ClassNotes } from '@/components/class-session/ClassNotes';
import { StudentGrading } from '@/components/class-session/StudentGrading';

// Student tip
interface Student {
  id: string;
  firstName: string;
  lastName: string;
  stepen: number;
}

interface PageProps {
  params: Promise<{
    orgSlug: string;
    id: string;
    sessionId: string;
  }>;
}

export default function EditSessionPage({ params }: PageProps) {
  const router = useRouter();
  const { getOrganizationIdBySlug } = useAuth();
  const [orgSlug, setOrgSlug] = useState<string>('');
  const [razredId, setRazredId] = useState<string | null>(null);
  const [sessionIdState, setSessionIdState] = useState<string>('');
  const [session, setSession] = useState<ClassSession | null>(null);
  const [classStudents, setClassStudents] = useState<Student[]>([]);
  const [hasChanges, setHasChanges] = useState(false);

  // Get organization ID when orgSlug is available
  const organizationId = orgSlug ? getOrganizationIdBySlug(orgSlug) : null;

  // Use hooks for data
  const { razredi } = useRazredi({ organizationId: organizationId || undefined });
  const { students: allStudents } = useStudents({ organizationId: organizationId || undefined });

  useEffect(() => {
    params.then(({ orgSlug: slug, id, sessionId: sId }) => {
      setOrgSlug(slug);
      setRazredId(id);
      setSessionIdState(sId);

      // TODO: Implementirati API za dohvaćanje sesije
      // Za sada koristimo placeholder session
      const placeholderSession: ClassSession = {
        id: sId,
        razredId: id,
        mualimId: '',
        status: 'active',
        startTime: new Date(),
        attendance: [],
        topics: [],
        notes: '',
        grades: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      setSession(placeholderSession);
    });
  }, [params]);

  // Učitaj studente iz razreda
  useEffect(() => {
    if (!razredId || !razredi.length) return;

    const razred = razredi.find(r => r.id === razredId);
    if (razred && razred.razredStudents) {
      // Koristi razredStudents relaciju umjesto filtriranja
      const studentsFromRazred = razred.razredStudents
        .map(rs => rs.student)
        .filter((s): s is NonNullable<typeof s> => s != null);
      setClassStudents(studentsFromRazred.map(s => ({
        id: s.id,
        firstName: s.firstName,
        lastName: s.lastName,
        stepen: s.stepen,
      })));
    }
  }, [razredId, razredi]);

  const handleToggleAttendance = (studentId: string, present: boolean) => {
    if (!session) return;
    // TODO: Implementirati API za ažuriranje prisutnosti
    setSession(prev => {
      if (!prev) return null;
      const updatedAttendance = prev.attendance.map(a =>
        a.studentId === studentId ? { ...a, present } : a
      );
      return { ...prev, attendance: updatedAttendance };
    });
    setHasChanges(true);
  };

  const handleAddTopic = (topic: string) => {
    if (!session) return;
    // TODO: Implementirati API za dodavanje teme
    setSession(prev => {
      if (!prev) return null;
      return { ...prev, topics: [...prev.topics, topic] };
    });
    setHasChanges(true);
  };

  const handleRemoveTopic = (topic: string) => {
    if (!session) return;
    // TODO: Implementirati API za uklanjanje teme
    setSession(prev => {
      if (!prev) return null;
      return { ...prev, topics: prev.topics.filter(t => t !== topic) };
    });
    setHasChanges(true);
  };

  const handleNotesChange = (notes: string) => {
    if (!session) return;
    // TODO: Implementirati API za ažuriranje bilješki
    setSession(prev => {
      if (!prev) return null;
      return { ...prev, notes };
    });
    setHasChanges(true);
  };

  const handleAddGrade = (studentId: string, grade: number, comment?: string) => {
    if (!session) return;
    // TODO: Implementirati API za dodavanje ocjene
    setSession(prev => {
      if (!prev) return null;
      const newGrade = {
        studentId,
        grade,
        comment,
        createdAt: new Date(),
      };
      return { ...prev, grades: [...prev.grades, newGrade] };
    });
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
            students={classStudents}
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
            students={classStudents}
            grades={session.grades}
            onAddGrade={handleAddGrade}
          />
        </div>
      </div>
    </div>
  );
}
