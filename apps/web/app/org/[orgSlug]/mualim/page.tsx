"use client";


import React, { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getCurrentSession } from "@/lib/auth/mockAuth";
import { Header } from "@/components/layout/Header";
import { formatDateTime } from "@/lib/utils/dateUtils";
import {
  getStudentsByMualimId,
  getMessagesForMualim,
  getUnreadMessagesCount,
  getParentById,
  getStudentById,
  stepenNames,
  getClassesByMualimId,
  getUnassignedStudents,
  addStudentToClass,
  removeStudentFromClass,
  updateClass,
  createClass,
  getClassById,
  calculateProgressPercentage,
  type Razred,
} from '@mekteb/shared';

export default function MualimPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const session = getCurrentSession()
  // Mock: pretpostavljamo da je mualim ID = 1
  const mualimId = session?.userId || 1;
  const myStudents = getStudentsByMualimId(mualimId);
  const myClasses = getClassesByMualimId(mualimId);
  const unassignedStudents = getUnassignedStudents();


  // State za dodavanje učenika u razred
  const [selectedStudentsForClass, setSelectedStudentsForClass] = useState<number[]>([]);
  const [selectedClassId, setSelectedClassId] = useState<string>("");

  // State za kreiranje novog razreda
  const [isCreateClassDialogOpen, setIsCreateClassDialogOpen] = useState(false);
  const [newClassName, setNewClassName] = useState("");
  const [newClassStepen, setNewClassStepen] = useState<string>("");

  // State za uređivanje razreda
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<Razred | null>(null);
  const [editClassName, setEditClassName] = useState("");
  const [editClassStepen, setEditClassStepen] = useState<string>("");

  // State za uklanjanje učenika iz razreda
  const [isRemoveStudentDialogOpen, setIsRemoveStudentDialogOpen] = useState(false);
  const [studentToRemove, setStudentToRemove] = useState<{ studentId: number; classId: number; studentName: string; className: string } | null>(null);


  const handleToggleStudentForClass = (studentId: number) => {
    setSelectedStudentsForClass((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId)
        : [...prev, studentId]
    );
  };

  const handleAddStudentsToClass = () => {
    if (!selectedClassId || selectedStudentsForClass.length === 0) {
      alert("Molimo odaberite razred i barem jednog učenika!");
      return;
    }

    const classId = parseInt(selectedClassId);
    let successCount = 0;

    selectedStudentsForClass.forEach((studentId) => {
      const success = addStudentToClass(studentId, classId);
      if (success) successCount++;
    });

    const razred = getClassById(classId);
    alert(`${successCount} učenik(a) uspješno dodano u razred "${razred?.naziv}"!`);

    // Reset state
    setSelectedStudentsForClass([]);
    setSelectedClassId("");
  };

  const handleCreateClass = () => {
    if (!newClassName || !newClassStepen) {
      alert("Molimo popunite sva polja!");
      return;
    }

    const stepen = parseInt(newClassStepen) as 1 | 2 | 3 | 4 | 5;
    const newClass = createClass(mualimId, newClassName, stepen);
    alert(`Razred "${newClass.naziv}" uspješno kreiran!`);

    // Reset i zatvori dialog
    setNewClassName("");
    setNewClassStepen("");
    setIsCreateClassDialogOpen(false);
  };

  const handleOpenEditDialog = (razred: Razred) => {
    setEditingClass(razred);
    setEditClassName(razred.naziv);
    setEditClassStepen(razred.stepen.toString());
    setIsEditDialogOpen(true);
  };

  const handleUpdateClass = () => {
    if (!editingClass || !editClassName || !editClassStepen) {
      alert("Molimo popunite sva polja!");
      return;
    }

    const updates = {
      naziv: editClassName,
      stepen: parseInt(editClassStepen) as 1 | 2 | 3 | 4 | 5,
    };

    const success = updateClass(editingClass.id, updates);
    if (success) {
      alert(`Razred "${editClassName}" uspješno ažuriran!`);
      setIsEditDialogOpen(false);
      setEditingClass(null);
    } else {
      alert("Greška pri ažuriranju razreda!");
    }
  };

  const handleRemoveStudentFromClass = (studentId: number, classId: number) => {
    const student = getStudentById(studentId);
    const razred = getClassById(classId);

    if (student && razred) {
      setStudentToRemove({
        studentId,
        classId,
        studentName: `${student.firstName} ${student.lastName}`,
        className: razred.naziv,
      });
      setIsRemoveStudentDialogOpen(true);
    }
  };

  const confirmRemoveStudent = () => {
    if (!studentToRemove) return;

    const success = removeStudentFromClass(studentToRemove.studentId, studentToRemove.classId);
    if (success) {
      toast.success("Učenik uspješno uklonjen iz razreda!", {
        description: `${studentToRemove.studentName} uklonjen iz razreda ${studentToRemove.className}`,
      });
    } else {
      toast.error("Greška pri uklanjanju učenika!", {
        description: "Molimo pokušajte ponovo",
      });
    }

    setIsRemoveStudentDialogOpen(false);
    setStudentToRemove(null);
  };


  // Moje poruke (dobijamo poruke poslane mualimu)
  const myMessages = getMessagesForMualim(mualimId);
  const unreadCount = getUnreadMessagesCount(mualimId, "mualim");

  return (
    <>
      <Header
        role="mualim"
        userName={session ? `${session.firstName} ${session.lastName}` : undefined}
        userEmail={session?.email}
      
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Mualim Panel
            </h1>
            <p className="text-slate-600">Praćenje učenika i napretka</p>
          </div>

        {/* Tabs navigacija */}
        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="dashboard">📊 Dashboard</TabsTrigger>
            <TabsTrigger value="razredi">🏫 Moji razredi</TabsTrigger>
            <TabsTrigger value="dodaj">➕ Dodaj učenike</TabsTrigger>
          </TabsList>

          {/* TAB 1: DASHBOARD */}
          <TabsContent value="dashboard" className="space-y-8">
            {/* PORUKE OD RODITELJA */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-900">Poruke od roditelja</h2>
                {unreadCount > 0 && (
                  <Badge className="bg-blue-600 text-white">
                    {unreadCount} {unreadCount === 1 ? "nova poruka" : "novih poruka"}
                  </Badge>
                )}
              </div>
              <Card>
                <CardContent className="pt-6">
                  <ul className="space-y-4">
                    {myMessages.map((message) => {
                      const parent = getParentById(message.senderId);
                      const student = getStudentById(message.studentId);

                      return (
                        <li
                          key={message.id}
                          className="flex items-start space-x-3 border-b border-slate-200 pb-4 last:border-0 last:pb-0"
                        >
                          <div
                            className={"flex-shrink-0 w-2 h-2 rounded-full mt-2 " + (
                              message.read ? "bg-slate-300" : "bg-blue-600"
                            )}
                          ></div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <p className="text-sm font-semibold text-slate-900">
                                  {message.subject}
                                </p>
                                <p className="text-slate-500 mt-0.5">
                                  Od: {parent ? parent.firstName + " " + parent.lastName : "N/A"} •
                                  O djetetu: {student ? student.firstName + " " + student.lastName : "N/A"}
                                </p>
                              </div>
                              {!message.read && (
                                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 text-xs">
                                  Novo
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-slate-700 mt-2 line-clamp-2">
                              {message.content}
                            </p>
                            <p className="text-xs text-slate-500 mt-2">
                              {formatDateTime(message.createdAt)}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                  {myMessages.length === 0 && (
                    <p className="text-sm text-slate-500 text-center py-4">
                      Nema poruka od roditelja
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* TAB 2: MOJI RAZREDI */}
          <TabsContent value="razredi" className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">Moji razredi</h2>
              <Dialog open={isCreateClassDialogOpen} onOpenChange={setIsCreateClassDialogOpen}>
                <DialogTrigger asChild>
                  <Button>+ Kreiraj novi razred</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Kreiraj novi razred</DialogTitle>
                    <DialogDescription>
                      Unesite naziv i stepen za novi razred
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="class-name">Naziv razreda</Label>
                      <Input
                        id="class-name"
                        placeholder="npr. Razred A"
                        value={newClassName}
                        onChange={(e) => setNewClassName(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="class-stepen">Stepen</Label>
                      <Select value={newClassStepen} onValueChange={setNewClassStepen}>
                        <SelectTrigger>
                          <SelectValue placeholder="Odaberi stepen" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Stepen 1</SelectItem>
                          <SelectItem value="2">Stepen 2</SelectItem>
                          <SelectItem value="3">Stepen 3</SelectItem>
                          <SelectItem value="4">Stepen 4</SelectItem>
                          <SelectItem value="5">Stepen 5</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsCreateClassDialogOpen(false)}>
                      Otkaži
                    </Button>
                    <Button onClick={handleCreateClass}>Kreiraj razred</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            {myClasses.length === 0 ? (
              <Card>
                <CardContent className="py-12">
                  <div className="text-center">
                    <p className="text-slate-500 mb-4">Nemate kreiranih razreda</p>
                    <Button onClick={() => setIsCreateClassDialogOpen(true)}>
                      Kreiraj prvi razred
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myClasses.map((razred) => {
                  const classStudents = myStudents.filter((s) =>
                    razred.studentIds.includes(s.id)
                  );
                  const avgProgress =
                    classStudents.length > 0
                      ? Math.round(
                          classStudents.reduce((sum, s) => {
                            return (
                              sum +
                              calculateProgressPercentage(s.stepen, s.progress)
                            );
                          }, 0) / classStudents.length
                        )
                      : 0;

                  return (
                    <Card key={razred.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg">
                              {razred.naziv} (Stepen {razred.stepen})
                            </CardTitle>
                          </div>
                          <Badge variant="outline">{razred.studentIds.length} učenika</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm text-slate-600 mb-1">
                            <span>Prosječan napredak</span>
                            <span className="font-semibold">{avgProgress}%</span>
                          </div>
                          <Progress value={avgProgress} className="h-2" />
                        </div>

                        <div className="space-y-2">
                          <p className="text-sm font-medium text-slate-700">Učenici:</p>
                          {classStudents.length > 0 ? (
                            <div className="space-y-1 max-h-32 overflow-y-auto">
                              {classStudents.map((student) => (
                                <div
                                  key={student.id}
                                  className="flex items-center justify-between text-sm p-2 rounded hover:bg-slate-50"
                                >
                                  <span>
                                    {student.firstName} {student.lastName}
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() =>
                                      handleRemoveStudentFromClass(student.id, razred.id)
                                    }
                                    className="h-6 w-6 p-0 text-red-600"
                                  >
                                    ×
                                  </Button>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-xs text-slate-500">Nema učenika u razredu</p>
                          )}
                        </div>

                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                            onClick={() => handleOpenEditDialog(razred)}
                          >
                            Uredi
                          </Button>
                          <Button asChild variant="default" size="sm" className="flex-1">
                            <Link href={"/org/" + orgSlug + "/mualim/razred/" + razred.id}>Detalji</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}

            {/* Dialog za uređivanje razreda */}
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Uredi razred</DialogTitle>
                  <DialogDescription>Ažurirajte naziv i stepen razreda</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="edit-class-name">Naziv razreda</Label>
                    <Input
                      id="edit-class-name"
                      value={editClassName}
                      onChange={(e) => setEditClassName(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-class-stepen">Stepen</Label>
                    <Select value={editClassStepen} onValueChange={setEditClassStepen}>
                      <SelectTrigger>
                        <SelectValue placeholder="Odaberi stepen" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Stepen 1</SelectItem>
                        <SelectItem value="2">Stepen 2</SelectItem>
                        <SelectItem value="3">Stepen 3</SelectItem>
                        <SelectItem value="4">Stepen 4</SelectItem>
                        <SelectItem value="5">Stepen 5</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                    Otkaži
                  </Button>
                  <Button onClick={handleUpdateClass}>Sačuvaj promjene</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* TAB 3: DODAJ UČENIKE */}
          <TabsContent value="dodaj" className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                Dodaj nesvrstane učenike u razred
              </h2>
              <p className="text-slate-600">
                Odaberite učenike i razred u koji želite da ih dodate
              </p>
            </div>

            {unassignedStudents.length === 0 ? (
              <Card>
                <CardContent className="py-12">
                  <div className="text-center">
                    <p className="text-slate-500">
                      Nema nesvrstanih učenika. Svi učenici su dodijeljeni razredima!
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>Nesvrstani učenici ({unassignedStudents.length})</CardTitle>
                    <CardDescription>
                      Odaberite učenike koje želite dodati u razred
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {unassignedStudents.map((student) => (
                        <div
                          key={student.id}
                          className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:bg-slate-50"
                        >
                          <div className="flex items-center space-x-3">
                            <Checkbox
                              id={"student-" + student.id}
                              checked={selectedStudentsForClass.includes(student.id)}
                              onCheckedChange={() => handleToggleStudentForClass(student.id)}
                            />
                            <label
                              htmlFor={"student-" + student.id}
                              className="cursor-pointer"
                            >
                              <p className="text-sm font-medium">
                                {student.firstName} {student.lastName}
                              </p>
                              <p className="text-xs text-slate-500">
                                {stepenNames[student.stepen as keyof typeof stepenNames]} •{" "}
                                {student.city}
                              </p>
                            </label>
                          </div>
                          <Badge variant="outline">
                            {stepenNames[student.stepen as keyof typeof stepenNames]}
                          </Badge>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t space-y-4">
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-600">
                          Odabrano:{" "}
                          <span className="font-bold text-blue-600">
                            {selectedStudentsForClass.length}
                          </span>{" "}
                          učenik(a)
                        </p>
                      </div>

                      <div>
                        <Label htmlFor="select-class">Odaberi razred</Label>
                        <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                          <SelectTrigger>
                            <SelectValue placeholder="Odaberi razred" />
                          </SelectTrigger>
                          <SelectContent>
                            {myClasses.map((razred) => (
                              <SelectItem key={razred.id} value={razred.id.toString()}>
                                {razred.naziv} (Stepen {razred.stepen})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <Button
                        onClick={handleAddStudentsToClass}
                        className="w-full"
                        size="lg"
                        disabled={
                          selectedStudentsForClass.length === 0 || !selectedClassId
                        }
                      >
                        Dodaj u razred
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>

        </Tabs>

        {/* Dialog - Ukloni učenika iz razreda */}
        <Dialog open={isRemoveStudentDialogOpen} onOpenChange={setIsRemoveStudentDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Ukloni učenika iz razreda</DialogTitle>
              <DialogDescription>
                Da li ste sigurni da želite ukloniti učenika iz razreda?
              </DialogDescription>
            </DialogHeader>
            {studentToRemove && (
              <div className="py-4">
                <p className="text-sm text-slate-900 font-semibold">
                  {studentToRemove.studentName}
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  Razred: {studentToRemove.className}
                </p>
                <p className="text-sm text-slate-600 mt-2">
                  Učenik će biti uklonjen iz razreda i vratit će se u listu nesvrstanih učenika.
                </p>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsRemoveStudentDialogOpen(false)}>
                Otkaži
              </Button>
              <Button variant="destructive" onClick={confirmRemoveStudent}>
                Ukloni učenika
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        </div>
      </div>
    </>
  );
}
