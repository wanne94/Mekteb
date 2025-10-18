"use client";

import { useState } from "react";
import Link from "next/link";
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
import {
  getMualimStats,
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
  subjectCompletions,
  subjects,
  issueCertificate,
  getMualimById,
  type Razred,
  type SubjectCompletion,
} from "@/lib/mockData";

export default function MualimPage() {
  // Mock: pretpostavljamo da je mualim ID = 1
  const mualimId = 1;
  const stats = getMualimStats(mualimId);
  const myStudents = getStudentsByMualimId(mualimId);
  const myClasses = getClassesByMualimId(mualimId);
  const unassignedStudents = getUnassignedStudents();

  // State za mektebski dan
  const [mektebskiDanStarted, setMektebskiDanStarted] = useState(false);
  const [mektebskiDanStartTime, setMektebskiDanStartTime] = useState<Date | null>(null);

  // State za brzo označavanje prisustva
  const [attendance, setAttendance] = useState<Record<number, boolean>>(
    myStudents.reduce((acc, student) => ({ ...acc, [student.id]: true }), {})
  );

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

  const handleToggleAttendance = (studentId: number) => {
    setAttendance((prev) => ({ ...prev, [studentId]: !prev[studentId] }));
  };

  const handleMarkAllPresent = () => {
    const allPresent = myStudents.reduce((acc, student) => ({ ...acc, [student.id]: true }), {});
    setAttendance(allPresent);
  };

  const handleSubmitAttendance = () => {
    const presentCount = Object.values(attendance).filter(Boolean).length;
    alert(`Prisustvo sačuvano!\n\nPrisutni: ${presentCount}/${myStudents.length}`);
  };

  const handleStartMektebskiDan = () => {
    setMektebskiDanStarted(true);
    setMektebskiDanStartTime(new Date());
  };

  const handleEndMektebskiDan = () => {
    if (confirm("Da li ste sigurni da želite završiti mektebski dan?")) {
      setMektebskiDanStarted(false);
      setMektebskiDanStartTime(null);
      alert("Mektebski dan završen!");
    }
  };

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
    if (confirm("Da li ste sigurni da želite ukloniti ovog učenika iz razreda?")) {
      const success = removeStudentFromClass(studentId, classId);
      if (success) {
        alert("Učenik uspješno uklonjen iz razreda!");
      } else {
        alert("Greška pri uklanjanju učenika!");
      }
    }
  };

  // Danas prisutni/odsutni (mock data)
  const today = new Date().toISOString().split("T")[0];
  const presentToday = myStudents.filter((s) => {
    const todayRecord = s.attendance.find((a) => a.date === today);
    return todayRecord?.present === true;
  });

  const absentToday = myStudents.filter((s) => {
    const todayRecord = s.attendance.find((a) => a.date === today);
    return todayRecord?.present === false;
  });

  // Moje poruke (dobijamo poruke poslane mualimu)
  const myMessages = getMessagesForMualim(mualimId);
  const unreadCount = getUnreadMessagesCount(mualimId, "mualim");

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Mualim Panel
            </h1>
            <p className="text-slate-600">Praćenje učenika, prisustva i napretka</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/">← Nazad</Link>
          </Button>
        </div>

        {/* Tabs navigacija */}
        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="dashboard">📊 Dashboard</TabsTrigger>
            <TabsTrigger value="razredi">🏫 Moji razredi</TabsTrigger>
            <TabsTrigger value="dodaj">➕ Dodaj učenike</TabsTrigger>
            <TabsTrigger value="polozeni">🎓 Položeni predmeti</TabsTrigger>
          </TabsList>

          {/* TAB 1: DASHBOARD */}
          <TabsContent value="dashboard" className="space-y-8">
            {/* MEKTEBSKI DAN - Glavna kartica */}
            <Card className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">Mektebski dan</CardTitle>
                    <CardDescription className="text-base mt-1">
                      {new Date().toLocaleDateString("bs-BA", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    {mektebskiDanStarted ? (
                      <Badge className="bg-green-600 text-white text-lg px-4 py-2">
                        ✓ Dan u toku
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-lg px-4 py-2">
                        Nije započet
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {!mektebskiDanStarted ? (
                  <div className="text-center py-8">
                    <p className="text-slate-600 mb-6">
                      Započnite mektebski dan kako biste evidentirali prisustvo i napredak učenika
                    </p>
                    <Button onClick={handleStartMektebskiDan} size="lg" className="text-lg px-8">
                      🌟 Započni mektebski dan
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-slate-600">Vrijeme početka:</p>
                        <p className="text-lg font-semibold">
                          {mektebskiDanStartTime?.toLocaleTimeString("bs-BA", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600">Prisutni učenici:</p>
                        <p className="text-lg font-semibold text-green-600">
                          {Object.values(attendance).filter(Boolean).length} / {myStudents.length}
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <Button asChild variant="default">
                          <Link href="/mualim/predmet/polozili">📚 Označi položene</Link>
                        </Button>
                        <Button onClick={handleEndMektebskiDan} variant="outline">
                          Završi dan
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* MOJA STATISTIKA */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Moja statistika</h2>
              <div className="grid md:grid-cols-4 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Moji učenici</CardTitle>
                    <CardDescription>Ukupno dodijeljenih</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-4xl font-bold text-slate-900">{stats.totalStudents}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Prisustvo danas</CardTitle>
                    <CardDescription>Prisutnih učenika</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-4xl font-bold text-green-600">
                      {stats.presentToday}/{stats.totalStudents}
                    </p>
                    <p className="text-sm text-slate-500 mt-1">
                      {Math.round((stats.presentToday / stats.totalStudents) * 100)}%
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Prosječan napredak</CardTitle>
                    <CardDescription>Mojih učenika</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-4xl font-bold text-blue-600">{stats.avgProgress}%</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Moji razredi</CardTitle>
                    <CardDescription>Ukupno</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-4xl font-bold text-slate-900">{myClasses.length}</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* BRZO OZNAČAVANJE PRISUSTVA */}
            {mektebskiDanStarted && (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">
                  🎯 Brzo označavanje prisustva
                </h2>
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Označi prisustvo za danas</CardTitle>
                        <CardDescription>
                          Datum: {new Date().toLocaleDateString("bs-BA")}
                        </CardDescription>
                      </div>
                      <Button variant="outline" size="sm" onClick={handleMarkAllPresent}>
                        Označi sve
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {myStudents.map((student) => (
                        <div
                          key={student.id}
                          className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:bg-slate-50"
                        >
                          <div className="flex items-center space-x-3">
                            <Checkbox
                              id={`attendance-${student.id}`}
                              checked={attendance[student.id]}
                              onCheckedChange={() => handleToggleAttendance(student.id)}
                            />
                            <label
                              htmlFor={`attendance-${student.id}`}
                              className="text-sm font-medium cursor-pointer"
                            >
                              {student.firstName} {student.lastName}
                            </label>
                          </div>
                          <Badge variant="outline">
                            {stepenNames[student.stepen as keyof typeof stepenNames]}
                          </Badge>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-sm text-slate-600">
                          Prisutni:{" "}
                          <span className="font-bold text-green-600">
                            {Object.values(attendance).filter(Boolean).length}
                          </span>{" "}
                          / {myStudents.length}
                        </p>
                      </div>
                      <Button onClick={handleSubmitAttendance} className="w-full" size="lg">
                        Sačuvaj prisustvo
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* PRISUSTVO PREGLED */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Prisustvo danas</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-green-600">Prisutni učenici</CardTitle>
                    <CardDescription>{presentToday.length} učenika prisutno</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {presentToday.slice(0, 8).map((student) => (
                        <li key={student.id} className="flex items-center justify-between">
                          <span className="text-sm">
                            {student.firstName} {student.lastName}
                          </span>
                          <Badge variant="outline">
                            {stepenNames[student.stepen as keyof typeof stepenNames]}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                    {presentToday.length === 0 && (
                      <p className="text-sm text-slate-500">Nema podataka za danas</p>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-red-600">Odsutni učenici</CardTitle>
                    <CardDescription>{absentToday.length} učenika odsutno</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {absentToday.map((student) => (
                        <li key={student.id} className="flex items-center justify-between">
                          <span className="text-sm">
                            {student.firstName} {student.lastName}
                          </span>
                          <Badge variant="outline">
                            {stepenNames[student.stepen as keyof typeof stepenNames]}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                    {absentToday.length === 0 && (
                      <p className="text-sm text-green-600 font-medium">
                        Svi učenici prisutni! 🎉
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>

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
                            className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${
                              message.read ? "bg-slate-300" : "bg-blue-600"
                            }`}
                          ></div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <p className="text-sm font-semibold text-slate-900">
                                  {message.subject}
                                </p>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  Od: {parent ? `${parent.firstName} ${parent.lastName}` : "N/A"} •
                                  O djetetu: {student ? `${student.firstName} ${student.lastName}` : "N/A"}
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
                              {new Date(message.createdAt).toLocaleDateString("bs-BA", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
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
                              (s.progress.akida +
                                s.progress.fikh +
                                s.progress.ahlak +
                                s.progress.sira +
                                s.progress.kuran) /
                                5
                            );
                          }, 0) / classStudents.length
                        )
                      : 0;

                  return (
                    <Card key={razred.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg">{razred.naziv}</CardTitle>
                            <CardDescription>
                              {stepenNames[razred.stepen as keyof typeof stepenNames]}
                            </CardDescription>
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
                            <Link href={`/mualim/razred/${razred.id}`}>Detalji</Link>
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
                              id={`student-${student.id}`}
                              checked={selectedStudentsForClass.includes(student.id)}
                              onCheckedChange={() => handleToggleStudentForClass(student.id)}
                            />
                            <label
                              htmlFor={`student-${student.id}`}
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
                                {razred.naziv} -{" "}
                                {stepenNames[razred.stepen as keyof typeof stepenNames]}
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

          {/* TAB 4: POLOŽENI PREDMETI */}
          <TabsContent value="polozeni" className="space-y-8">
            {/* Statistika */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Položeno ovaj mjesec
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600">
                    {
                      subjectCompletions.filter((sc) => {
                        const student = myStudents.find((s) => s.id === sc.studentId);
                        if (!student) return false;
                        const completedDate = new Date(sc.completedAt);
                        const now = new Date();
                        return (
                          completedDate.getMonth() === now.getMonth() &&
                          completedDate.getFullYear() === now.getFullYear()
                        );
                      }).length
                    }
                  </div>
                  <p className="text-xs text-gray-500 mt-1">položenih predmeta</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Ukupno položenih
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">
                    {
                      subjectCompletions.filter((sc) => {
                        const student = myStudents.find((s) => s.id === sc.studentId);
                        return !!student;
                      }).length
                    }
                  </div>
                  <p className="text-xs text-gray-500 mt-1">svi predmeti</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Prosječna ocjena
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-purple-600">
                    {(() => {
                      const myCompletions = subjectCompletions.filter((sc) => {
                        const student = myStudents.find((s) => s.id === sc.studentId);
                        return !!student;
                      });
                      if (myCompletions.length === 0) return "N/A";
                      const avgScore =
                        myCompletions.reduce((sum, sc) => sum + sc.finalScore, 0) /
                        myCompletions.length;
                      return `${Math.round(avgScore)}%`;
                    })()}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">svih položenih</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Najčešći predmet
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-lg font-bold text-orange-600">
                    {(() => {
                      const myCompletions = subjectCompletions.filter((sc) => {
                        const student = myStudents.find((s) => s.id === sc.studentId);
                        return !!student;
                      });
                      if (myCompletions.length === 0) return "N/A";

                      const subjectCounts: Record<number, number> = {};
                      myCompletions.forEach((sc) => {
                        subjectCounts[sc.subjectId] = (subjectCounts[sc.subjectId] || 0) + 1;
                      });

                      const mostCommon = Object.entries(subjectCounts).sort(
                        ([, a], [, b]) => b - a
                      )[0];

                      if (!mostCommon) return "N/A";

                      const subject = subjects.find((s) => s.id === parseInt(mostCommon[0]));
                      return subject?.name || "N/A";
                    })()}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">najviše položenih</p>
                </CardContent>
              </Card>
            </div>

            {/* Brzi linkovi */}
            <div className="flex gap-4">
              <Button asChild className="flex-1">
                <Link href="/mualim/predmet/oznaci-polozen">
                  ➕ Označi nove položene predmete
                </Link>
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <Link href="/mualim/predmet/polozili">
                  📊 Pregled po lekcijama
                </Link>
              </Button>
            </div>

            {/* Tabela položenih predmeta */}
            <Card>
              <CardHeader>
                <CardTitle>Svi položeni predmeti mojih učenika</CardTitle>
                <CardDescription>
                  Lista svih uspješno položenih predmeta
                </CardDescription>
              </CardHeader>
              <CardContent>
                {(() => {
                  const myCompletions = subjectCompletions
                    .filter((sc) => {
                      const student = myStudents.find((s) => s.id === sc.studentId);
                      return !!student;
                    })
                    .sort(
                      (a, b) =>
                        new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
                    );

                  if (myCompletions.length === 0) {
                    return (
                      <div className="text-center py-12">
                        <p className="text-slate-500 text-lg mb-4">
                          Još nema položenih predmeta
                        </p>
                        <Button asChild>
                          <Link href="/mualim/predmet/oznaci-polozen">
                            Označi prvi položeni predmet
                          </Link>
                        </Button>
                      </div>
                    );
                  }

                  return (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left p-3 font-semibold">Učenik</th>
                            <th className="text-left p-3 font-semibold">Predmet</th>
                            <th className="text-left p-3 font-semibold">Stepen</th>
                            <th className="text-left p-3 font-semibold">Datum</th>
                            <th className="text-left p-3 font-semibold">Ocjena</th>
                            <th className="text-left p-3 font-semibold">Rezultat</th>
                            <th className="text-left p-3 font-semibold">Sertifikat</th>
                          </tr>
                        </thead>
                        <tbody>
                          {myCompletions.map((completion) => {
                            const student = getStudentById(completion.studentId);
                            const subject = subjects.find((s) => s.id === completion.subjectId);

                            if (!student || !subject) return null;

                            return (
                              <tr key={completion.id} className="border-b hover:bg-slate-50">
                                <td className="p-3">
                                  {student.firstName} {student.lastName}
                                </td>
                                <td className="p-3">
                                  <span className="flex items-center gap-2">
                                    <span>{subject.icon}</span>
                                    <span>{subject.name}</span>
                                  </span>
                                </td>
                                <td className="p-3">
                                  <Badge variant="outline">
                                    {stepenNames[completion.stepen as keyof typeof stepenNames]}
                                  </Badge>
                                </td>
                                <td className="p-3 text-sm text-gray-600">
                                  {new Date(completion.completedAt).toLocaleDateString("bs-BA")}
                                </td>
                                <td className="p-3">
                                  <Badge
                                    className={
                                      completion.grade === "odlican"
                                        ? "bg-green-600"
                                        : completion.grade === "vrlo-dobar"
                                        ? "bg-blue-600"
                                        : completion.grade === "dobar"
                                        ? "bg-yellow-600"
                                        : "bg-orange-600"
                                    }
                                  >
                                    {completion.grade === "odlican"
                                      ? "🥇 Odličan"
                                      : completion.grade === "vrlo-dobar"
                                      ? "🥈 Vrlo dobar"
                                      : completion.grade === "dobar"
                                      ? "🥉 Dobar"
                                      : "Dovoljan"}
                                  </Badge>
                                </td>
                                <td className="p-3 font-semibold text-blue-600">
                                  {completion.finalScore}%
                                </td>
                                <td className="p-3">
                                  {completion.certificateIssued ? (
                                    <Badge className="bg-green-600">✓ Izdat</Badge>
                                  ) : (
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => {
                                        issueCertificate(student.id, subject.id);
                                        alert(
                                          `Sertifikat za ${student.firstName} ${student.lastName} - ${subject.name} je uspješno izdat!`
                                        );
                                      }}
                                    >
                                      Izdaj sertifikat
                                    </Button>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  );
                })()}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
