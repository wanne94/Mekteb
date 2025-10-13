"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { getStudentById, getParentById, subjects, stepenNames } from "@/temp/mockData";

export default function MualimStudentDetailPage() {
  const params = useParams();
  const studentId = parseInt(params.id as string);
  const student = getStudentById(studentId);
  const parent = student ? getParentById(student.parentId) : null;

  // State za napomene
  const [notes, setNotes] = useState(student?.notes || "");

  // State za poruke
  const [messageRecipient, setMessageRecipient] = useState<"student" | "parent" | "both">("student");
  const [messageText, setMessageText] = useState("");
  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false);

  // State za izostanak
  const [isAbsenceDialogOpen, setIsAbsenceDialogOpen] = useState(false);
  const [absenceDate, setAbsenceDate] = useState(new Date().toISOString().split("T")[0]);

  if (!student) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-slate-900">Učenik nije pronađen</h1>
          <Button asChild className="mt-4">
            <Link href="/demo/mualim">← Nazad</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleSendMessage = () => {
    // Mock funkcija za slanje poruke
    alert(`Poruka poslana za: ${messageRecipient === "student" ? "učenika" : messageRecipient === "parent" ? "roditelja" : "učenika i roditelja"}\n\n${messageText}`);
    setMessageText("");
    setIsMessageDialogOpen(false);
  };

  const handleMarkAbsence = () => {
    // Mock funkcija za evidentiranje izostanka
    alert(`Izostanak evidentiran za ${student.firstName} ${student.lastName} na datum: ${absenceDate}`);
    setIsAbsenceDialogOpen(false);
  };

  const handleSaveNotes = () => {
    // Mock funkcija za čuvanje napomena
    alert("Napomene sačuvane!");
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
              {stepenNames[student.stepen as keyof typeof stepenNames]} • {student.fatherName} (otac)
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/demo/mualim">← Nazad</Link>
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
                      variant={messageRecipient === "student" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setMessageRecipient("student")}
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
                <p className="text-sm text-slate-500">Ime oca</p>
                <p className="font-medium text-lg">{student.fatherName}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Datum rođenja</p>
                <p className="font-medium text-lg">{student.dateOfBirth}</p>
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
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-slate-500 mb-2">Level</p>
                <Badge variant="secondary" className="text-lg px-3 py-1">
                  Level {student.level}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-2">Ukupni poeni</p>
                <Badge variant="default" className="text-lg px-3 py-1">
                  ⭐ {student.points} poena
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Napredak po predmetima */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Napredak po predmetima</h2>
          <div className="space-y-6">
            {subjects.map((subject) => {
              const progressKey = subject.name.toLowerCase() as keyof typeof student.progress;
              const progress = student.progress[progressKey] || 0;

              return (
                <Card key={subject.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{subject.icon}</span>
                        <div>
                          <CardTitle>{subject.name}</CardTitle>
                          <CardDescription>{subject.description}</CardDescription>
                        </div>
                      </div>
                      <Badge variant={progress === 100 ? "default" : progress > 0 ? "secondary" : "outline"}>
                        {progress === 100 ? "✅ Završeno" : progress > 0 ? "⏳ U toku" : "📋 U planu"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm text-slate-600 mb-2">
                        <span>Napredak</span>
                        <span className="font-semibold">{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      {subject.lessons.map((lesson) => (
                        <div key={lesson.id} className="flex items-center space-x-2">
                          <Checkbox id={`${subject.id}-${lesson.id}`} checked={lesson.completed} />
                          <label
                            htmlFor={`${subject.id}-${lesson.id}`}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            {lesson.title}
                          </label>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Prisustvo historija */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Historija prisustva</CardTitle>
            <CardDescription>Posljednjih 10 časova</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Datum</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {student.attendance.slice(0, 10).map((record, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{record.date}</TableCell>
                    <TableCell className="text-center text-2xl">
                      {record.present ? (
                        <span className="text-green-600">✓</span>
                      ) : (
                        <span className="text-red-600">–</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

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
