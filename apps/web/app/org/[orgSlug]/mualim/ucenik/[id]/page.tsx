"use client";

import React, { useState, useEffect } from "react";

import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { ProgressByStepen } from "@/components/shared/ProgressByStepen";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/layout/Header";
import { useStudents, Student } from "@/hooks/useStudents";
import { useParents, Parent } from "@/hooks/useParents";
import { useMualims, Mualim } from "@/hooks/useMualims";
import { useNotes } from "@/hooks/useNotes";
import { useMessages } from "@/hooks/useMessages";
import { stepenNames } from "@/lib/constants";
import { formatDateShort } from "@/lib/utils/dateUtils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export default function MualimStudentDetailPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const routeParams = useParams();
  const studentId = (routeParams?.id as string) ?? '';
  const { session, user, getOrganizationIdBySlug } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);

  const [student, setStudent] = useState<Student | null>(null);
  const [parent, setParent] = useState<Parent | null>(null);
  const [mualim, setMualim] = useState<Mualim | null>(null);

  const { getStudentById, updateStudent, loading: studentLoading } = useStudents({ autoFetch: false });
  const { getParentById, loading: parentLoading } = useParents({ autoFetch: false });
  const { getMualimById, loading: mualimLoading } = useMualims({ autoFetch: false });
  const { createNote } = useNotes({ organizationId: organizationId || '', autoFetch: false });
  const { sendMessage } = useMessages({ organizationId: organizationId || '', autoFetch: false });

  // Fetch student data
  useEffect(() => {
    async function fetchStudent() {
      if (studentId && organizationId) {
        try {
          const data = await getStudentById(studentId, organizationId || '');
          setStudent(data);
        } catch (error) {
          console.error('Error fetching student:', error);
        }
      }
    }
    fetchStudent();
  }, [studentId, organizationId, getStudentById]);

  // Fetch parent and mualim when student is loaded
  useEffect(() => {
    async function fetchRelatedData() {
      if (student && organizationId) {
        try {
          if (student.parentId) {
            const parentData = await getParentById(student.parentId, organizationId || '');
            setParent(parentData);
          }
          if (student.mualimId) {
            const mualimData = await getMualimById(student.mualimId, organizationId || '');
            setMualim(mualimData);
          }
        } catch (error) {
          console.error('Error fetching related data:', error);
        }
      }
    }
    fetchRelatedData();
  }, [student, organizationId, getParentById, getMualimById]);

  // State za napomene
  const [notes, setNotes] = useState(student?.notes || "");

  // State za poruke
  const [messageRecipient, setMessageRecipient] = useState<"dijete" | "parent" | "both">("dijete");
  const [messageText, setMessageText] = useState("");
  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false);

  // State za izostanak
  const [isAbsenceDialogOpen, setIsAbsenceDialogOpen] = useState(false);
  const [absenceDate, setAbsenceDate] = useState(new Date().toISOString().split("T")[0]);

  // State za napomenu
  const [isNoteDialogOpen, setIsNoteDialogOpen] = useState(false);
  const [noteCategory, setNoteCategory] = useState<"behavior" | "progress" | "general">("general");
  const [noteContent, setNoteContent] = useState("");
  const [noteIsPrivate, setNoteIsPrivate] = useState(false);
  const [noteError, setNoteError] = useState("");

  // Handler za ažuriranje progresa
  const handleProgressUpdate = async (updatedProgress: unknown) => {
    if (!student) return;

    try {
      await updateStudent(student.id, { progress: updatedProgress as Record<string, unknown> });
      toast.success("Napredak uspješno ažuriran!", {
        description: `${student.firstName} ${student.lastName}`,
      });
      // Reload stranicu da se prikažu nove vrijednosti
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch {
      toast.error("Greška prilikom ažuriranja napretka!", {
        description: "Molimo pokušajte ponovo",
      });
    }
  };

  const isLoading = studentLoading || parentLoading || mualimLoading;

  if (isLoading) {
    return (
      <>
        <Header
          role="mualim"
          userName={user?.name || undefined}
          userEmail={user?.email || undefined}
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
    return (
      <>
        <Header
          role="mualim"
          userName={user?.name || undefined}
          userEmail={user?.email || undefined}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-2xl font-bold text-slate-900">Učenik nije pronađen</h1>
            <Button asChild className="mt-4">
              <Link href={`/org/${orgSlug}/mualim`}>← Nazad</Link>
            </Button>
          </div>
        </div>
      </>
    );
  }

  const handleSendMessage = async () => {
    if (!student || !mualim || !parent || !organizationId) {
      toast.error("Greška", {
        description: "Nedostaju potrebni podaci za slanje poruke",
      });
      return;
    }

    // Provjerimo da li je odabran roditelj (sistem poruka je između mualima i roditelja)
    if (messageRecipient === "dijete") {
      toast.warning("Poruke se šalju roditeljima", {
        description: "Za direktnu komunikaciju sa učenikom koristite napomene.",
      });
      return;
    }

    try {
      // Pošalji poruku roditelju koristeći API
      await sendMessage({
        organizationId: organizationId || '',
        fromUserId: session?.user?.id || '',
        toUserId: parent.userId,
        title: `Poruka u vezi učenika ${student.firstName} ${student.lastName}`,
        content: messageText,
      });

      const recipient = messageRecipient === "both" ? "roditelja (i napomena učeniku)" : "roditelja";

      // Ako je "both", dodaj i napomenu učeniku
      if (messageRecipient === "both") {
        await createNote({
          organizationId: organizationId || '',
          studentId: student.id,
          mualimId: mualim.id,
          category: "GENERAL",
          content: messageText,
          isPrivate: false,
        });
      }

      toast.success(`Poruka poslana ${recipient}`, {
        description: messageText.substring(0, 100) + (messageText.length > 100 ? "..." : ""),
      });

      setMessageText("");
      setIsMessageDialogOpen(false);
    } catch {
      toast.error("Greška prilikom slanja poruke", {
        description: "Molimo pokušajte ponovo",
      });
    }
  };

  const handleMarkAbsence = () => {
    // Mock funkcija za evidentiranje izostanka
    toast.success("Izostanak evidentiran", {
      description: `${student.firstName} ${student.lastName} - ${absenceDate}`,
    });
    setIsAbsenceDialogOpen(false);
  };

  const handleSaveNotes = () => {
    // Mock funkcija za čuvanje napomena
    toast.success("Napomene sačuvane!");
  };

  const handleSendNote = async () => {
    if (!noteContent.trim()) {
      setNoteError("Sadržaj napomene je obavezan");
      return;
    }

    if (noteContent.trim().length < 10) {
      setNoteError("Napomena mora imati najmanje 10 karaktera");
      return;
    }

    // TODO: Potrebno je dohvatiti pravi mualimId iz baze, za sada koristimo user.id
    const mualimId = session?.user?.id;
    if (!student || !organizationId || !mualimId) return;

    try {
      // Dodaj napomenu preko API
      await createNote({
        organizationId: organizationId,
        studentId: student.id,
        mualimId: mualimId,
        category: noteCategory.toUpperCase() as "BEHAVIOR" | "PROGRESS" | "GENERAL",
        content: noteContent.trim(),
        isPrivate: noteIsPrivate,
      });

      toast.success("Napomena uspješno poslana!", {
        description: noteIsPrivate
          ? "Privatna napomena - vidljiva samo vama"
          : `Napomena poslana učeniku ${student.firstName} ${student.lastName}`,
      });

      // Reset state
      setIsNoteDialogOpen(false);
      setNoteContent("");
      setNoteCategory("general");
      setNoteIsPrivate(false);
      setNoteError("");
    } catch {
      toast.error("Greška prilikom slanja napomene");
    }
  };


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
              {student.firstName} {student.lastName}
            </h1>
            <p className="text-slate-600">
              {stepenNames[student.stepen as keyof typeof stepenNames]} • {student.parentName} (otac)
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href={`/org/${orgSlug}/mualim`}>← Nazad</Link>
          </Button>
        </div>

        {/* Brze akcije */}
        <div className="flex gap-3 mb-8 flex-wrap">
          <Dialog open={isMessageDialogOpen} onOpenChange={setIsMessageDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="default">📧 Pošalji poruku</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Pošalji poruku</DialogTitle>
                <DialogDescription>
                  Odaberite kome želite poslati poruku i unesite tekst.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Primaoc:</Label>
                  <div className="flex gap-2 mt-2">
                    <Button
                      variant={messageRecipient === "dijete" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setMessageRecipient("dijete")}
                    >
                      Učenik
                    </Button>
                    <Button
                      variant={messageRecipient === "parent" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setMessageRecipient("parent")}
                    >
                      Roditelj
                    </Button>
                    <Button
                      variant={messageRecipient === "both" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setMessageRecipient("both")}
                    >
                      Oboje
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="message">Poruka:</Label>
                  <Textarea
                    id="message"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Unesite vašu poruku..."
                    rows={5}
                    className="mt-2"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsMessageDialogOpen(false)}>
                  Otkaži
                </Button>
                <Button onClick={handleSendMessage} disabled={!messageText.trim()}>
                  Pošalji
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={isAbsenceDialogOpen} onOpenChange={setIsAbsenceDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="destructive">❌ Evidentiraj izostanak</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Evidentiraj izostanak</DialogTitle>
                <DialogDescription>
                  Odaberite datum za izostanak učenika {student.firstName} {student.lastName}.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="absence-date">Datum:</Label>
                  <input
                    id="absence-date"
                    type="date"
                    value={absenceDate}
                    onChange={(e) => setAbsenceDate(e.target.value)}
                    className="w-full mt-2 px-3 py-2 border border-slate-300 rounded-md"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAbsenceDialogOpen(false)}>
                  Otkaži
                </Button>
                <Button variant="destructive" onClick={handleMarkAbsence}>
                  Evidentiraj
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={isNoteDialogOpen} onOpenChange={setIsNoteDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="secondary">📝 Pošalji napomenu učeniku</Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Pošalji napomenu učeniku</DialogTitle>
                <DialogDescription>
                  Napomena za {student.firstName} {student.lastName}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="note-category">Kategorija</Label>
                  <Select value={noteCategory} onValueChange={(v) => setNoteCategory(v as "behavior" | "progress" | "general")}>
                    <SelectTrigger id="note-category">
                      <SelectValue placeholder="Odaberi kategoriju" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">📋 Općenito</SelectItem>
                      <SelectItem value="progress">📚 Napredak</SelectItem>
                      <SelectItem value="behavior">👤 Ponašanje</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="note-content">Sadržaj napomene</Label>
                  <Textarea
                    id="note-content"
                    placeholder="Unesite napomenu..."
                    value={noteContent}
                    onChange={(e) => {
                      setNoteContent(e.target.value);
                      if (noteError) setNoteError("");
                    }}
                    rows={6}
                    maxLength={500}
                    required
                  />
                  {noteError && (
                    <p className="text-sm text-red-600">{noteError}</p>
                  )}
                  <p className="text-xs text-slate-500">
                    {noteContent.length}/500 karaktera
                  </p>
                </div>

                <div className="flex items-center space-x-2 p-3 bg-slate-50 rounded-lg border">
                  <Checkbox
                    id="note-private"
                    checked={noteIsPrivate}
                    onCheckedChange={(checked) => setNoteIsPrivate(checked as boolean)}
                  />
                  <div className="flex-1">
                    <Label htmlFor="note-private" className="cursor-pointer">
                      Privatna napomena (vidljiva samo mualimima)
                    </Label>
                    <p className="text-xs text-slate-500 mt-1">
                      Ako je označeno, učenik neće vidjeti ovu napomenu
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-900">
                    {noteIsPrivate
                      ? "⚠️ Ova napomena će biti vidljiva samo mualimima."
                      : "✓ Učenik će vidjeti ovu napomenu na svom dashboard-u."}
                  </p>
                </div>
              </div>

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsNoteDialogOpen(false);
                    setNoteContent("");
                    setNoteError("");
                    setNoteIsPrivate(false);
                  }}
                >
                  Odustani
                </Button>
                <Button onClick={handleSendNote} disabled={!noteContent.trim()}>
                  Pošalji napomenu
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

        </div>

        {/* Osnovni podaci */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Osnovni podaci</CardTitle>
            <CardDescription>Informacije o učeniku</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-slate-500">Ime i prezime</p>
                <p className="font-medium text-lg">
                  {student.firstName} {student.lastName}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Ime roditelja</p>
                <p className="font-medium text-lg">{student.parentName}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Datum rođenja</p>
                <p className="font-medium text-lg">{student.dateOfBirth ? formatDateShort(student.dateOfBirth) : '-'}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Stepen</p>
                <p className="font-medium text-lg">
                  {stepenNames[student.stepen as keyof typeof stepenNames]}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Kontakt telefon</p>
                <p className="font-medium text-lg">{student.phone}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Roditelj</p>
                <p className="font-medium text-lg">
                  {parent ? `${parent.firstName} ${parent.lastName}` : "N/A"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Napredak po stepenima */}
        <div className="mb-8">
          <ProgressByStepen
            stepen={student.stepen as 1 | 2 | 3 | 4}
            progress={student.progress as never}
            isEditable={true}
            onProgressUpdate={handleProgressUpdate}
            studentName={`${student.firstName} ${student.lastName}`}
          />
        </div>

        {/* Napomene mualima */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Napomene mualima</CardTitle>
            <CardDescription>Privatne bilješke o učeniku (vidi samo mualim)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Unesite napomene o učeniku..."
              rows={5}
            />
            <Button onClick={handleSaveNotes}>Sačuvaj napomene</Button>
          </CardContent>
        </Card>
        </div>
      </div>
    </>
  );
}
