"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Student, removeStudentFromClass, calculateProgressPercentage, getParentById, addNewMessage } from "@mekteb/shared";
import { Eye, MessageSquare, Trash2, UserX } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { AddStudentsToClassDialog } from "./AddStudentsToClassDialog";

interface ClassStudentsTabProps {
  students: Array<Student | undefined>;
  razredId: number;
  orgSlug: string;
  onStudentRemoved: () => void;
}

export function ClassStudentsTab({
  students,
  razredId,
  orgSlug,
  onStudentRemoved,
}: ClassStudentsTabProps) {
  const [removeDialogOpen, setRemoveDialogOpen] = useState(false);
  const [studentToRemove, setStudentToRemove] = useState<{
    id: number;
    name: string;
  } | null>(null);

  // State za slanje poruke
  const [sendMessageDialogOpen, setSendMessageDialogOpen] = useState(false);
  const [selectedStudentForMessage, setSelectedStudentForMessage] = useState<Student | null>(null);
  const [messageSubject, setMessageSubject] = useState("");
  const [messageContent, setMessageContent] = useState("");
  const [messageError, setMessageError] = useState("");
  const [isSubmittingMessage, setIsSubmittingMessage] = useState(false);

  const handleRemoveStudent = (studentId: number, studentName: string) => {
    setStudentToRemove({ id: studentId, name: studentName });
    setRemoveDialogOpen(true);
  };

  const confirmRemoveStudent = () => {
    if (!studentToRemove) return;

    const success = removeStudentFromClass(studentToRemove.id, razredId);

    if (success) {
      alert(`Učenik "${studentToRemove.name}" uspješno uklonjen iz razreda i prebačen u nesvrstane!`);
      onStudentRemoved(); // Notify parent to refresh
    } else {
      alert("Greška pri uklanjanju učenika!");
    }

    setRemoveDialogOpen(false);
    setStudentToRemove(null);
  };

  const handleSendMessage = (student: Student) => {
    setSelectedStudentForMessage(student);
    setSendMessageDialogOpen(true);
    setMessageSubject("");
    setMessageContent("");
    setMessageError("");
  };

  const confirmSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    if (!messageSubject.trim()) {
      setMessageError("Naslov poruke je obavezan");
      return;
    }

    if (messageSubject.trim().length < 3) {
      setMessageError("Naslov mora imati najmanje 3 karaktera");
      return;
    }

    if (!messageContent.trim()) {
      setMessageError("Sadržaj poruke je obavezan");
      return;
    }

    if (messageContent.trim().length < 10) {
      setMessageError("Poruka mora imati najmanje 10 karaktera");
      return;
    }

    if (!selectedStudentForMessage) return;

    // Pronađi roditelja učenika
    const parent = getParentById(selectedStudentForMessage.parentId);
    if (!parent) {
      setMessageError("Roditelj nije pronađen");
      return;
    }

    setMessageError("");
    setIsSubmittingMessage(true);

    setTimeout(() => {
      // Dodaj novu poruku
      addNewMessage({
        senderId: selectedStudentForMessage.mualimId, // Pretpostavljamo da mualim šalje
        senderType: "mualim",
        receiverId: parent.id,
        receiverType: "parent",
        studentId: selectedStudentForMessage.id,
        subject: messageSubject.trim(),
        content: messageContent.trim(),
      });

      toast.success("Poruka uspješno poslana!", {
        description: `Poruka poslana roditelju ${parent.firstName} ${parent.lastName}`,
      });

      setIsSubmittingMessage(false);
      setSendMessageDialogOpen(false);
      setSelectedStudentForMessage(null);
      setMessageSubject("");
      setMessageContent("");
    }, 500);
  };

  const validStudents = students.filter((s): s is Student => s !== undefined);

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Lista učenika</CardTitle>
              <CardDescription>
                Svi učenici u ovom razredu
              </CardDescription>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">{validStudents.length} učenika</Badge>
              <AddStudentsToClassDialog
                classId={razredId}
                onStudentAdded={onStudentRemoved}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {validStudents.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed rounded-lg">
              <UserX className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">Nema učenika u razredu</h3>
              <p className="text-muted-foreground mb-4">
                Dodajte učenike u razred da biste započeli sa radom
              </p>
              <AddStudentsToClassDialog
                classId={razredId}
                onStudentAdded={onStudentRemoved}
              />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[60px]">#</TableHead>
                  <TableHead>Ime i prezime</TableHead>
                  <TableHead>Ime roditelja</TableHead>
                  <TableHead>Grad</TableHead>
                  <TableHead className="text-right">Napredak</TableHead>
                  <TableHead className="w-[200px]"></TableHead>
                  <TableHead className="w-[250px] text-center">Akcije</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {validStudents.map((student, index) => {
                  const studentAvgProgress = Math.round(
                    calculateProgressPercentage(student.stepen, student.progress)
                  );

                  return (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium text-muted-foreground">
                        {index + 1}
                      </TableCell>
                      <TableCell className="font-semibold">
                        <Link
                          href={`/org/${orgSlug}/mualim/ucenik/${student.id}`}
                          className="hover:text-blue-600 hover:underline"
                        >
                          {student.firstName} {student.lastName}
                        </Link>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {student.parentName}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {student.city || "N/A"}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge
                          variant={studentAvgProgress === 100 ? "default" : "secondary"}
                          className={studentAvgProgress === 100 ? "bg-green-600" : ""}
                        >
                          {studentAvgProgress}%
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Progress value={studentAvgProgress} className="h-2" />
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex gap-2 justify-center flex-wrap">
                          <Button
                            variant="outline"
                            size="sm"
                            asChild
                          >
                            <Link href={`/org/${orgSlug}/mualim/ucenik/${student.id}`}>
                              <Eye className="w-4 h-4 mr-1" />
                              Profil
                            </Link>
                          </Button>
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => handleSendMessage(student)}
                          >
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Poruka
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() =>
                              handleRemoveStudent(
                                student.id,
                                `${student.firstName} ${student.lastName}`
                              )
                            }
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Ukloni
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Confirmation Dialog za uklanjanje učenika */}
      <Dialog open={removeDialogOpen} onOpenChange={setRemoveDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ukloni učenika iz razreda</DialogTitle>
            <DialogDescription>
              Da li ste sigurni da želite ukloniti učenika iz razreda?
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {studentToRemove && (
              <div className="p-4 bg-slate-50 rounded-lg border">
                <p className="text-sm text-muted-foreground mb-2">Učenik:</p>
                <p className="text-lg font-semibold">
                  {studentToRemove.name}
                </p>
                <p className="text-sm text-muted-foreground mt-4">
                  Učenik će biti prebačen u listu nesvrstanih učenika i moći ćete ga ponovo
                  dodati u neki razred.
                </p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRemoveDialogOpen(false)}>
              Otkaži
            </Button>
            <Button variant="destructive" onClick={confirmRemoveStudent}>
              Ukloni učenika
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog za slanje poruke */}
      <Dialog open={sendMessageDialogOpen} onOpenChange={setSendMessageDialogOpen}>
        <DialogContent className="max-w-2xl">
          {selectedStudentForMessage && (
            <>
              <DialogHeader>
                <DialogTitle>Pošalji poruku roditelju</DialogTitle>
                <DialogDescription>
                  Poruka za roditelja učenika {selectedStudentForMessage.firstName} {selectedStudentForMessage.lastName}
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={confirmSendMessage} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="message-subject">Naslov poruke</Label>
                  <Input
                    id="message-subject"
                    placeholder="Npr. Pitanje o napretku"
                    value={messageSubject}
                    onChange={(e) => {
                      setMessageSubject(e.target.value);
                      if (messageError) setMessageError("");
                    }}
                    maxLength={100}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message-content">Sadržaj poruke</Label>
                  <Textarea
                    id="message-content"
                    placeholder="Selam alejkum..."
                    value={messageContent}
                    onChange={(e) => {
                      setMessageContent(e.target.value);
                      if (messageError) setMessageError("");
                    }}
                    rows={8}
                    maxLength={1000}
                    required
                  />
                  {messageError && (
                    <p className="text-sm text-red-600">{messageError}</p>
                  )}
                  <p className="text-xs text-slate-500">
                    {messageContent.length}/1000 karaktera
                  </p>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-900">
                    <strong>Primaoc:</strong> {getParentById(selectedStudentForMessage.parentId)?.firstName} {getParentById(selectedStudentForMessage.parentId)?.lastName}
                  </p>
                  <p className="text-sm text-blue-900 mt-1">
                    <strong>Dijete:</strong> {selectedStudentForMessage.firstName} {selectedStudentForMessage.lastName}
                  </p>
                </div>

                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSendMessageDialogOpen(false)}
                  >
                    Odustani
                  </Button>
                  <Button
                    type="submit"
                    disabled={!messageSubject.trim() || !messageContent.trim() || isSubmittingMessage}
                  >
                    {isSubmittingMessage ? "Šaljem..." : "Pošalji poruku"}
                  </Button>
                </DialogFooter>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
