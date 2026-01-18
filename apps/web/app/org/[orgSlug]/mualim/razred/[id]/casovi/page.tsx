'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { Header } from '@/components/layout/Header';
import { useRazredi } from '@/hooks/useRazredi';
import { useStudents } from '@/hooks/useStudents';
import type { ClassSession } from '@/types/session';
import { formatDateStandard } from '@/lib/utils/dateUtils';
import { Calendar, Clock, Users, BookOpen, Award, FileText, ArrowLeft, Edit, Loader2 } from 'lucide-react';

interface PageProps {
  params: Promise<{
    orgSlug: string;
    id: string;
  }>;
}

export default function CasoviHistoryPage({ params }: PageProps) {
  const [orgSlug, setOrgSlug] = useState<string>('');
  const [razredId, setRazredId] = useState<string | null>(null);
  const [sessions] = useState<ClassSession[]>([]); // TODO: Replace with useSessions hook when implemented

  const { user, getOrganizationIdBySlug } = useAuth();

  const [razred, setRazred] = useState<Awaited<ReturnType<typeof getRazredById>> | null>(null);
  const [organizationId, setOrganizationId] = useState<string | null>(null);

  // Resolve params first
  useEffect(() => {
    params.then(({ orgSlug: slug, id }) => {
      setOrgSlug(slug);
      setRazredId(id);
      const orgId = getOrganizationIdBySlug(slug);
      setOrganizationId(orgId);
    });
  }, [params, getOrganizationIdBySlug]);

  const { getRazredById, loading: razrediLoading } = useRazredi({
    organizationId: organizationId || undefined,
    autoFetch: false
  });
  const { students, loading: studentsLoading } = useStudents({
    organizationId: organizationId || undefined
  });

  // Load razred when organizationId is available
  useEffect(() => {
    async function loadRazred() {
      if (organizationId && razredId) {
        const loadedRazred = await getRazredById(razredId, organizationId);
        setRazred(loadedRazred);
      }
    }
    loadRazred();
  }, [organizationId, razredId, getRazredById]);

  const formatDate = formatDateStandard;

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('bs-BA', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const calculateDuration = (start: Date, end?: Date) => {
    if (!end) return 'U toku';
    const diff = new Date(end).getTime() - new Date(start).getTime();
    const minutes = Math.floor(diff / 1000 / 60);
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours > 0) {
      return `${hours}h ${remainingMinutes}min`;
    }
    return `${minutes} minuta`;
  };

  const getStudentName = (studentId: string): string => {
    const id = studentId.replace('ucenik_', '');
    const student = students.find(s => s.id === id);
    return student ? `${student.firstName} ${student.lastName}` : 'Nepoznat';
  };

  const isLoading = razrediLoading || studentsLoading;

  if (isLoading || razredId === null || !razred) {
    return (
      <>
        {orgSlug && (
          <Header
            role="mualim"
            userName={user?.name || undefined}
            userEmail={user?.email || undefined}
            orgSlug={orgSlug}
          />
        )}
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        role="mualim"
        userName={user?.name || undefined}
        userEmail={user?.email || undefined}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Page Title */}
          <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Historija časova
            </h1>
            <p className="text-slate-600">
              {razred.naziv} • {sessions.length} {sessions.length === 1 ? 'čas' : 'časova'}
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href={`/org/${orgSlug}/mualim/razred/${razredId}`}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Nazad
            </Link>
          </Button>
        </div>

        {/* Lista časova */}
        {sessions.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center">
              <Calendar className="mx-auto h-12 w-12 text-slate-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Nema zabilježenih časova</h3>
              <p className="text-slate-600">
                Časovi će biti prikazani ovdje nakon što ih završite
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {sessions.map((session) => {
              const presentCount = session.attendance.filter((a) => a.present).length;
              const totalStudents = session.attendance.length;

              return (
                <Card key={session.id} className="overflow-hidden">
                  <CardHeader className="bg-slate-50">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Calendar className="h-5 w-5" />
                          {formatDate(session.startTime)}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-4 mt-2">
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {formatTime(session.startTime)} -{' '}
                            {session.endTime ? formatTime(session.endTime) : 'U toku'}
                          </span>
                          <span>
                            Trajanje: {calculateDuration(session.startTime, session.endTime)}
                          </span>
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                        >
                          <Link
                            href={`/org/${orgSlug}/mualim/razred/${razredId}/casovi/${session.id}`}
                          >
                            <Edit className="h-4 w-4 mr-1" />
                            Izmijeni
                          </Link>
                        </Button>
                        <Badge
                          variant={session.status === 'active' ? 'default' : 'secondary'}
                          className={
                            session.status === 'active' ? 'bg-green-500' : ''
                          }
                        >
                          {session.status === 'active' ? 'Aktivan' : 'Završen'}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      {/* Prisustvo */}
                      <div>
                        <h4 className="flex items-center gap-2 font-semibold mb-3">
                          <Users className="h-4 w-4" />
                          Prisustvo
                        </h4>
                        <p className="text-sm text-slate-600 mb-2">
                          {presentCount} od {totalStudents} učenika
                        </p>
                        {session.attendance.filter((a) => !a.present).length > 0 && (
                          <div className="text-sm">
                            <p className="font-medium text-slate-700 mb-1">Odsutni:</p>
                            <div className="flex flex-wrap gap-1">
                              {session.attendance
                                .filter((a) => !a.present)
                                .map((a) => (
                                  <Badge key={a.studentId} variant="outline">
                                    {getStudentName(a.studentId)}
                                  </Badge>
                                ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Teme */}
                      <div>
                        <h4 className="flex items-center gap-2 font-semibold mb-3">
                          <BookOpen className="h-4 w-4" />
                          Teme časa
                        </h4>
                        {session.topics.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {session.topics.map((topic, index) => (
                              <Badge key={index} variant="secondary">
                                {topic}
                              </Badge>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-slate-500">Nisu definisane teme</p>
                        )}
                      </div>

                      {/* Ocjene */}
                      <div>
                        <h4 className="flex items-center gap-2 font-semibold mb-3">
                          <Award className="h-4 w-4" />
                          Ocjene
                        </h4>
                        {session.grades.length > 0 ? (
                          <div className="space-y-2">
                            {session.grades.map((grade, index) => (
                              <div key={index} className="text-sm flex items-center gap-2">
                                <Badge variant="outline">{grade.grade}</Badge>
                                <span>{getStudentName(grade.studentId)}</span>
                                {grade.comment && (
                                  <span className="text-slate-500">- {grade.comment}</span>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-slate-500">Nisu date ocjene</p>
                        )}
                      </div>

                      {/* Bilješke */}
                      <div>
                        <h4 className="flex items-center gap-2 font-semibold mb-3">
                          <FileText className="h-4 w-4" />
                          Bilješke
                        </h4>
                        {session.notes ? (
                          <p className="text-sm text-slate-700">{session.notes}</p>
                        ) : (
                          <p className="text-sm text-slate-500">Nema bilješki</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
        </div>
      </div>
    </>
  );
}
