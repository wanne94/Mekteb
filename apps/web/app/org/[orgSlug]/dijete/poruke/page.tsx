"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useNotes } from "@/hooks/useNotes";
import { Header } from "@/components/layout/Header";
import { formatDateTime } from "@/lib/utils/dateUtils";
import { useLanguage } from "@/lib/contexts/LanguageContext";
import { toast } from "sonner";
import { MessageCircle, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/lib/api/client";

interface StudentData {
  id: string;
  firstName: string;
  lastName: string;
}

export default function PorukePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { locale } = useLanguage();
  const { user, isLoading, getOrganizationIdBySlug } = useAuth();

  const [studentData, setStudentData] = useState<StudentData | null>(null);
  const [dataLoading, setDataLoading] = useState(true);

  const organizationId = getOrganizationIdBySlug(orgSlug);
  const userId = user?.id;

  // Fetch student data
  useEffect(() => {
    async function fetchStudentData() {
      if (!organizationId || !userId) return;

      try {
        setDataLoading(true);
        const data = await apiClient.get<StudentData>(
          `/students?organizationId=${organizationId}&userId=${userId}`
        );
        setStudentData(data);
      } catch (err) {
        console.error('[PorukePage] Error fetching student:', err);
      } finally {
        setDataLoading(false);
      }
    }

    if (!isLoading && organizationId && userId) {
      fetchStudentData();
    }
  }, [isLoading, organizationId, userId]);

  const { notes, loading: notesLoading, markAsRead } = useNotes({
    organizationId: organizationId || '',
    studentId: studentData?.id || '',
    isPrivate: false,
    autoFetch: !!organizationId && !!studentData?.id,
  });

  const handleMarkAsRead = async (noteId: string) => {
    try {
      await markAsRead(noteId);
      toast.success("Napomena označena kao pročitana");
    } catch {
      toast.error("Greška pri označavanju napomene");
    }
  };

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
        return "Opšte";
    }
  };

  if (isLoading || dataLoading) {
    return (
      <>
        <Header role="dijete" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Učitavanje...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        role="dijete"
        userName={user?.name || undefined}
        userEmail={user?.email || undefined}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Poruke od mualima
            </h1>
            <p className="text-slate-600">
              Pregledaj napomene i poruke od tvog mualima
            </p>
          </div>

          {notesLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            </div>
          ) : notes.length === 0 ? (
            <Card>
              <CardContent className="py-12">
                <div className="text-center">
                  <MessageCircle className="h-16 w-16 mx-auto text-slate-300 mb-4" />
                  <p className="text-slate-500">Nemaš poruka od mualima</p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {notes.map((note) => (
                <Card key={note.id} className={note.read ? "" : "border-blue-200 bg-blue-50"}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl">{getCategoryIcon(note.category)}</span>
                          <Badge variant="secondary">
                            {getCategoryLabel(note.category)}
                          </Badge>
                          {!note.read && (
                            <Badge className="bg-blue-600 text-white">Nova</Badge>
                          )}
                        </div>
                        <p className="text-slate-700 mb-2">{note.content}</p>
                        <p className="text-xs text-slate-500">
                          {formatDateTime(note.createdAt.toString(), locale)}
                        </p>
                      </div>
                      {!note.read && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleMarkAsRead(note.id)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          Označi kao pročitano
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
