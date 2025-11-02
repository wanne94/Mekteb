"use client"

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/layout/Header";
import { formatDateFull } from "@/lib/utils/dateUtils";
import { ProgressByStepen } from "@/components/shared/ProgressByStepen";
import { formatDistanceToNow } from "date-fns";
import { bs } from "date-fns/locale";
import { toast } from "sonner";
import {
  getStudentById,
  getUnreadStudentNotes,
  markNoteAsRead,
  getClassByStudentId,
  getMualimById,
  subjects,
} from '@mekteb/shared';

export default function DijetePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { session, isLoading } = useAuth();
  // Dobavi student ID iz session-a
  const studentId = session?.userId ? parseInt(session.userId.replace('user_', ''), 10) : 1;
  const student = getStudentById(studentId);

  // Dobavi razred, mualima, i ostale učenike
  const razred = student ? getClassByStudentId(student.id) : undefined;
  const mualim = razred ? getMualimById(razred.mualimId) : null;
  const classmatesData = razred
    ? razred.studentIds
        .filter(id => id !== student?.id) // isključi trenutnog učenika
        .map(id => getStudentById(id))
        .filter((s): s is NonNullable<typeof s> => s !== undefined)
    : [];

  // State za napomene
  const [unreadNotes, setUnreadNotes] = useState(() => {
    if (!student) return [];
    return getUnreadStudentNotes(student.id);
  });

  const handleMarkAsRead = (noteId: number) => {
    const success = markNoteAsRead(noteId);
    if (success) {
      setUnreadNotes(prev => prev.filter(note => note.id !== noteId));
      toast.success("Napomena označena kao pročitana");
    }
  };

  // Kategorija ikone helper
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "progress":
        return "📚";
      case "behavior":
        return "👤";
      case "general":
      default:
        return "📋";
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "progress":
        return "Napredak";
      case "behavior":
        return "Ponašanje";
      case "general":
      default:
        return "Općenito";
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <>
        <Header
          role="dijete"
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Učitavanje...</p>
          </div>
        </div>
      </>
    );
  }

  if (!student) {
    return <div className="p-8 text-center">Učenik nije pronađen</div>;
  }

  return (
    <>
      <Header
        role="dijete"
        userName={session ? `${session.firstName} ${session.lastName}` : undefined}
        userEmail={session?.email}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* SEKCIJA 1: DOBRODOŠLICA */}
          <div className="mb-8 flex justify-between items-start">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                Selam alejkum, {student.firstName}!
              </h1>
              <p className="text-slate-600">
                {formatDateFull(new Date().toISOString())}
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/">← Nazad</Link>
            </Button>
          </div>
        </div>

        {/* SEKCIJA: MOJ NAPREDAK */}
        <div className="mb-12 max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Moj napredak</h2>
          <ProgressByStepen
            stepen={student.stepen as 1 | 2 | 3 | 4}
            progress={student.progress as never}
            isEditable={false}
            studentName={`${student.firstName} ${student.lastName}`}
          />
        </div>

        {/* SEKCIJA: MOJ RAZRED */}
        {razred && (
          <div className="mb-12 max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">👥 Moj razred</h2>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Informacije o razredu */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Osnovne informacije</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Naziv razreda</p>
                    <p className="font-semibold text-lg">{razred.naziv}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Stepen</p>
                    <Badge variant="secondary" className="text-base">
                      {razred.stepen}. stepen
                    </Badge>
                  </div>
                  {mualim && (
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Mualim</p>
                      <p className="font-semibold">{mualim.firstName} {mualim.lastName}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Ukupno učenika</p>
                    <p className="font-semibold">{razred.studentIds.length}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Učenici u razredu */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Moji drugovi ({classmatesData.length})</CardTitle>
                  <CardDescription>Učenici koji uče sa mnom</CardDescription>
                </CardHeader>
                <CardContent>
                  {classmatesData.length > 0 ? (
                    <div className="space-y-2">
                      {classmatesData.map((classmate) => (
                        <div
                          key={classmate.id}
                          className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                        >
                          <div>
                            <p className="font-medium text-slate-900">
                              {classmate.firstName} {classmate.lastName}
                            </p>
                            <p className="text-sm text-slate-600">
                              {classmate.stepen}. stepen
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-600 text-center py-4">
                      Trenutno si jedini učenik u ovom razredu
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Oblasti i predmeti */}
              {razred.oblastiPredmeti && razred.oblastiPredmeti.length > 0 && (
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-lg">📚 Oblasti i predmeti koje učim</CardTitle>
                    <CardDescription>Predmeti podijeljeni po oblastima</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {/* Grupišemo po oblastima */}
                      {Array.from(new Set(razred.oblastiPredmeti.map((op) => op.oblastNaziv))).map(
                        (oblastNaziv) => {
                          const oblastiSaIstimNazivom = razred.oblastiPredmeti.filter(
                            (op) => op.oblastNaziv === oblastNaziv
                          );

                          return (
                            <Card key={oblastNaziv} className="bg-gradient-to-br from-blue-50 to-slate-50">
                              <CardHeader className="pb-3">
                                <CardTitle className="text-base">{oblastNaziv}</CardTitle>
                                <CardDescription className="text-xs line-clamp-2">
                                  {oblastiSaIstimNazivom[0]?.opis || ""}
                                </CardDescription>
                              </CardHeader>
                              <CardContent>
                                <div className="flex flex-wrap gap-1">
                                  {oblastiSaIstimNazivom.map((oblast) => {
                                    const subject = subjects.find((s) => s.id === oblast.subjectId);
                                    if (!subject) return null;
                                    return (
                                      <Badge
                                        key={`${oblastNaziv}-${oblast.subjectId}`}
                                        variant="secondary"
                                        className="text-xs"
                                      >
                                        {subject.icon} {subject.name}
                                      </Badge>
                                    );
                                  })}
                                </div>
                              </CardContent>
                            </Card>
                          );
                        }
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}

        {/* SEKCIJA: NAPOMENE OD MUALIMA */}
        {unreadNotes.length > 0 && (
          <div className="mb-12 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900">
                📝 Napomene od mualima
              </h2>
              <Badge variant="destructive" className="text-lg">
                {unreadNotes.length} {unreadNotes.length === 1 ? "nova" : "novih"}
              </Badge>
            </div>

            <div className="space-y-4">
              {unreadNotes.map((note) => {
                const timeAgo = formatDistanceToNow(new Date(note.createdAt), {
                  addSuffix: true,
                  locale: bs,
                });

                return (
                  <Card key={note.id} className="border-2 border-blue-500 bg-blue-50">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{getCategoryIcon(note.category)}</span>
                          <div>
                            <CardTitle className="text-lg">
                              {getCategoryLabel(note.category)}
                            </CardTitle>
                            <CardDescription className="text-xs">
                              {timeAgo}
                            </CardDescription>
                          </div>
                        </div>
                        <Badge variant="default">Novo</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-slate-900 whitespace-pre-wrap">
                        {note.content}
                      </p>
                      <Button
                        onClick={() => handleMarkAsRead(note.id)}
                        variant="outline"
                        className="w-full sm:w-auto"
                      >
                        ✓ Označiti kao pročitano
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
