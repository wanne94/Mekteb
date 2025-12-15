"use client"

import { use, useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/useAuth"
import { Student } from "@/hooks/useStudents"
import { useNotes } from "@/hooks/useNotes"
import { Header } from "@/components/layout/Header"
import { formatDistanceToNow } from "date-fns"
import { bs } from "date-fns/locale"
import { toast } from "sonner"
import { apiClient } from "@/lib/api/client"

export default function StudentProfilePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = use(params);
  const { user, isLoading: authLoading, getOrganizationIdBySlug } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);
  const [student, setStudent] = useState<Student | null>(null);
  const [studentLoading, setStudentLoading] = useState(true);

  const userId = user?.id;

  // Fetch student data by userId (same as dashboard)
  useEffect(() => {
    async function fetchStudent() {
      if (!organizationId || !userId) {
        setStudentLoading(false);
        return;
      }

      try {
        setStudentLoading(true);
        const data = await apiClient.get<Student>(
          `/students?organizationId=${organizationId}&userId=${userId}`
        );
        setStudent(data);
      } catch (error) {
        console.error('Error fetching student:', error);
      } finally {
        setStudentLoading(false);
      }
    }

    if (!authLoading) {
      fetchStudent();
    }
  }, [authLoading, organizationId, userId]);

  const studentId = student?.id || '';

  // Fetch notes for student
  const { notes, markAsRead, loading: notesLoading } = useNotes({
    organizationId: organizationId || '',
    studentId: studentId || '',
    isPrivate: false, // samo javne napomene za učenika
    autoFetch: !!organizationId && !!studentId,
  });

  // Filter unread notes
  const unreadNotes = notes.filter(note => !note.read);

  // Funkcija za označavanje napomene kao pročitane
  const handleMarkAsRead = async (noteId: string) => {
    try {
      await markAsRead(noteId);
      toast.success("Napomena označena kao pročitana");
    } catch {
      toast.error("Greška pri označavanju napomene");
    }
  };

  const isLoading = authLoading || studentLoading || notesLoading;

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

  if (isLoading) {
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

  if (!student) {
    return (
      <>
        <Header
          role="dijete"
          userName={user?.name || user?.email}
          userEmail={user?.email}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-red-600">Učenik nije pronađen.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Header
        role="dijete"
        userName={user?.name || user?.email}
        userEmail={user?.email}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Page Header */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                Moj profil
              </h1>
              <p className="text-slate-600">Pregled tvojih podataka</p>
            </div>
            <Link href={`/org/${orgSlug}/dijete/profil/uredi`}>
              <Button>Uredi sliku</Button>
            </Link>
          </div>

          {/* Profile Image Card */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Profilna slika</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                {student.profileImage ? (
                  <Image
                    src={student.profileImage}
                    alt="Profilna slika"
                    width={80}
                    height={80}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center">
                    <span className="text-2xl font-bold text-slate-600">
                      {student.firstName.charAt(0)}
                      {student.lastName.charAt(0)}
                    </span>
                  </div>
                )}
                <div className="flex-1">
                  <p className="text-sm text-slate-600">
                    {student.profileImage ? "Profilna slika postavljena" : "Nema profilne slike"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Profile Data Card */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Lični podaci</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Ime */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Ime
                    </label>
                    <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                      <p className="text-slate-900">{student.firstName}</p>
                    </div>
                  </div>

                  {/* Prezime */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Prezime
                    </label>
                    <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                      <p className="text-slate-900">{student.lastName}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Ime roditelja */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Ime roditelja
                    </label>
                    <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                      <p className="text-slate-900">{student.parentName}</p>
                    </div>
                  </div>

                  {/* Datum rođenja */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Datum rođenja
                    </label>
                    <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                      <p className="text-slate-900">{student.dateOfBirth}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Grad */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Grad
                    </label>
                    <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                      <p className="text-slate-900">{student.city || "Nije navedeno"}</p>
                    </div>
                  </div>

                  {/* Telefon */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Telefon
                    </label>
                    <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                      <p className="text-slate-900">{student.phone || "Nije navedeno"}</p>
                    </div>
                  </div>
                </div>

                {/* Stepen */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Stepen
                  </label>
                  <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                    <p className="text-slate-900">{student.stepen}. stepen</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Napomene od mualima */}
          {unreadNotes.length > 0 && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>📝 Napomene od mualima</CardTitle>
                  <Badge variant="destructive" className="text-lg">
                    {unreadNotes.length} {unreadNotes.length === 1 ? "nova" : "novih"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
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
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  )
}
