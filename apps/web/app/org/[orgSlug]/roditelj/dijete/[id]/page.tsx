"use client"

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { use, useState } from "react";
import { ProgressByStepen } from "@/components/shared/ProgressByStepen";
import { formatDistanceToNow } from "date-fns";
import { bs } from "date-fns/locale";
import { toast } from "sonner";
import {
  getStudentById,
  getMualimById,
  stepenNames,
  calculateProgressPercentage,
  getStudentNotes,
  markNoteAsRead,
} from '@mekteb/shared';

export default function DijeteDetaljPage({ params }: { params: Promise<{ orgSlug: string; id: string }> }) {
  const { orgSlug, id } = use(params);
  const childId = parseInt(id);
  const child = getStudentById(childId);

  // State za napomene - dobavi sve napomene (javne i privatne)
  const [allNotes, setAllNotes] = useState(() => {
    if (!child) return [];
    return getStudentNotes(child.id);
  });

  // Funkcija za označavanje napomene kao pročitane
  const handleMarkAsRead = (noteId: number) => {
    const success = markNoteAsRead(noteId);
    if (success) {
      // Ažuriraj state da reflektuje promjenu
      setAllNotes(prev => prev.map(note =>
        note.id === noteId ? { ...note, read: true } : note
      ));
      toast.success("Napomena označena kao pročitana");
    }
  };

  // Helper funkcije za kategorije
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

  if (!child) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-4">Dijete nije pronađeno</h1>
            <Button asChild>
              <Link href={`/org/${orgSlug}/roditelj`}>← Nazad na početnu</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const mualim = getMualimById(child.mualimId);
  const avgProgress = Math.round(
    calculateProgressPercentage(child.stepen, child.progress)
  );

  // Izdvoji nepročitane napomene
  const unreadNotes = allNotes.filter(note => !note.read);


  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {child.firstName} {child.lastName}
            </h1>
            <p className="text-slate-600">
              {stepenNames[child.stepen as keyof typeof stepenNames]}
            </p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline">
              <Link href={`/roditelj/dijete/${childId}/uredi`}>
                ✏️ Uredi
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={`/org/${orgSlug}/roditelj`}>← Nazad</Link>
            </Button>
          </div>
        </div>

        {/* SEKCIJA 1: OSNOVNE INFORMACIJE */}
        <div className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Osnovne informacije</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Mualim:</span>
                <span className="font-medium">
                  {mualim ? `${mualim.firstName} ${mualim.lastName}` : "N/A"}
                </span>
              </div>

              <div>
                <div className="flex justify-between text-sm text-slate-600 mb-1">
                  <span>Ukupan napredak</span>
                  <span className="font-semibold text-blue-600">{avgProgress}%</span>
                </div>
                <Progress value={avgProgress} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* SEKCIJA 2: DETALJAN NAPREDAK */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Detaljan napredak</h2>
          <ProgressByStepen
            stepen={child.stepen as 1 | 2 | 3 | 4}
            progress={child.progress as never}
            isEditable={false}
            studentName={`${child.firstName} ${child.lastName}`}
          />
        </div>

        {/* SEKCIJA 3: NAPOMENE OD MUALIMA */}
        {allNotes.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900">
                📝 Napomene od mualima
              </h2>
              {unreadNotes.length > 0 && (
                <Badge variant="destructive" className="text-lg">
                  {unreadNotes.length} {unreadNotes.length === 1 ? "nova" : "novih"}
                </Badge>
              )}
            </div>

            <div className="space-y-4">
              {allNotes
                .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                .map((note) => {
                  const timeAgo = formatDistanceToNow(new Date(note.createdAt), {
                    addSuffix: true,
                    locale: bs,
                  });

                  return (
                    <Card
                      key={note.id}
                      className={`${
                        note.read
                          ? "border-slate-200 bg-white"
                          : "border-2 border-blue-500 bg-blue-50"
                      }`}
                    >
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
                                {note.isPrivate && (
                                  <Badge variant="secondary" className="ml-2">
                                    Privatna
                                  </Badge>
                                )}
                              </CardDescription>
                            </div>
                          </div>
                          {!note.read && <Badge variant="default">Novo</Badge>}
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-slate-900 whitespace-pre-wrap">
                          {note.content}
                        </p>
                        {!note.read && (
                          <Button
                            onClick={() => handleMarkAsRead(note.id)}
                            variant="outline"
                            className="w-full sm:w-auto"
                          >
                            ✓ Označiti kao pročitano
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
