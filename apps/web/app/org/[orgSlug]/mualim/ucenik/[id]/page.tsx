"use client";

import React from "react";

import { useState } from "react";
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
import { getStudentById, getParentById, stepenNames, updateStudentProgress } from '@mekteb/shared';
import { formatDateShort } from "@/lib/utils/dateUtils";

export default function MualimStudentDetailPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const routeParams = useParams();
  const studentId = parseInt(routeParams.id as string);
  const student = getStudentById(studentId);
  const parent = student ? getParentById(student.parentId) : null;

  // State za napomene
  const [notes, setNotes] = useState(student?.notes || "");

  // State za poruke
  const [messageRecipient, setMessageRecipient] = useState<"dijete" | "parent" | "both">("dijete");
  const [messageText, setMessageText] = useState("");
  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false);

  // State za izostanak
  const [isAbsenceDialogOpen, setIsAbsenceDialogOpen] = useState(false);
  const [absenceDate, setAbsenceDate] = useState(new Date().toISOString().split("T")[0]);

  // Handler za ažuriranje progresa
  const handleProgressUpdate = (updatedProgress: unknown) => {
    if (!student) return;

    const success = updateStudentProgress(student.id, updatedProgress);
    if (success) {
      toast.success("Napredak uspješno ažuriran!", {
        description: `${student.firstName} ${student.lastName}`,
      });
      // Reload stranicu da se prikažu nove vrijednosti
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } else {
      toast.error("Greška prilikom ažuriranja napretka!", {
        description: "Molimo pokušajte ponovo",
      });
    }
  };

  if (!student) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-slate-900">Učenik nije pronađen</h1>
          <Button asChild className="mt-4">
            <Link href={`/org/${orgSlug}/mualim`}>← Nazad</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleSendMessage = () => {
    // Mock funkcija za slanje poruke
    const recipient = messageRecipient === "dijete" ? "učenika" : messageRecipient === "parent" ? "roditelja" : "učenika i roditelja";
    toast.success(`Poruka poslana za ${recipient}`, {
      description: messageText.substring(0, 100) + (messageText.length > 100 ? "..." : ""),
    });
    setMessageText("");
    setIsMessageDialogOpen(false);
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


  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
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
                <p className="font-medium text-lg">{formatDateShort(student.dateOfBirth)}</p>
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
  );
}
