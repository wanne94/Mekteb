"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getAllStudentsByStepen, stepenNames } from "@/temp/mockStudents";
import {
  getAttendanceDaysForStepen,
  getAttendanceStats,
  hasAttendanceForDate,
  getAttendanceForDate,
} from "@/temp/mockStepenAttendance";
import { getPlansForStepen } from "@/temp/mockStepenPlans";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function StepenPage({ params }: PageProps) {
  const [stepenId, setStepenId] = useState<number | null>(null);
  const [students, setStudents] = useState<ReturnType<typeof getAllStudentsByStepen>>([]);
  const [stepenName, setStepenName] = useState("");

  // State za prisustvo
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [absentStudents, setAbsentStudents] = useState<Set<number>>(new Set());
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingDate, setEditingDate] = useState("");
  const [editingAttendance, setEditingAttendance] = useState<{ [key: number]: boolean }>({});

  // State za plan i program
  const [plans, setPlans] = useState<ReturnType<typeof getPlansForStepen>>([]);
  const [newPlanTitle, setNewPlanTitle] = useState("");
  const [newPlanDescription, setNewPlanDescription] = useState("");
  const [newPlanNotes, setNewPlanNotes] = useState("");

  // Učitaj podatke
  useState(() => {
    params.then(({ id }) => {
      const parsedId = parseInt(id) as 1 | 2 | 3 | 4 | 5;
      setStepenId(parsedId);
      setStudents(getAllStudentsByStepen(parsedId));
      setStepenName(stepenNames[parsedId]);
      setPlans(getPlansForStepen(parsedId));
    });
  });

  if (stepenId === null || stepenId < 1 || stepenId > 5 || isNaN(stepenId)) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-slate-600">Nevažeći stepen</p>
              <div className="mt-4 text-center">
                <Button asChild>
                  <Link href="/demo/mualim">← Nazad na Mualim Panel</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const attendanceDays = getAttendanceDaysForStepen(stepenId);

  // Handler za masovno označavanje prisustva
  const handleToggleAbsent = (studentId: number) => {
    const newSet = new Set(absentStudents);
    if (newSet.has(studentId)) {
      newSet.delete(studentId);
    } else {
      newSet.add(studentId);
    }
    setAbsentStudents(newSet);
  };

  const handleSubmitAttendance = () => {
    const presentCount = students.length - absentStudents.size;
    alert(
      `Prisustvo sačuvano za ${selectedDate}!\n\nPrisutni: ${presentCount}/${students.length}\nOdsutni: ${absentStudents.size}/${students.length}`
    );
    // Ovdje bi bila logika za spremanje u bazu
    setAbsentStudents(new Set());
  };

  // Handler za uređivanje prisustva
  const handleEditAttendance = (date: string) => {
    setEditingDate(date);
    const attendance = getAttendanceForDate(stepenId, date);
    if (attendance) {
      const attendanceMap: { [key: number]: boolean } = {};
      attendance.records.forEach((record) => {
        attendanceMap[record.studentId] = record.present;
      });
      setEditingAttendance(attendanceMap);
      setEditDialogOpen(true);
    }
  };

  const handleSaveEditedAttendance = () => {
    const presentCount = Object.values(editingAttendance).filter(Boolean).length;
    alert(`Prisustvo ažurirano za ${editingDate}!\n\nPrisutni: ${presentCount}/${students.length}`);
    setEditDialogOpen(false);
    // Ovdje bi bila logika za spremanje u bazu
  };

  // Handler za dodavanje plana
  const handleAddPlan = () => {
    if (!newPlanTitle.trim() || !newPlanDescription.trim()) {
      alert("Molimo popunite naslov i opis plana.");
      return;
    }

    alert(`Plan "${newPlanTitle}" dodat!`);
    // Ovdje bi bila logika za spremanje u bazu
    setNewPlanTitle("");
    setNewPlanDescription("");
    setNewPlanNotes("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{stepenName}</h1>
            <p className="text-slate-600">Upravljanje učenicima, prisustvom i planom</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/demo/mualim">← Nazad</Link>
          </Button>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="pregled" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="pregled">📊 Pregled</TabsTrigger>
            <TabsTrigger value="prisustvo">📅 Prisustvo</TabsTrigger>
            <TabsTrigger value="plan">📝 Plan i Program</TabsTrigger>
          </TabsList>

          {/* TAB 1: PREGLED */}
          <TabsContent value="pregled">
            {/* Statistike */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardHeader>
                  <CardTitle>Ukupno učenika</CardTitle>
                  <CardDescription>Na ovom stepenu</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-slate-900">{students.length}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Prosječan napredak</CardTitle>
                  <CardDescription>Svi učenici</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-blue-600">
                    {Math.round(students.reduce((sum, s) => sum + s.napredak, 0) / students.length)}%
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Završeno</CardTitle>
                  <CardDescription>Učenici sa 100% napretka</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-green-600">
                    {students.filter((s) => s.napredak === 100).length}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Tabela učenika */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Lista učenika</CardTitle>
                    <CardDescription>Svi učenici na {stepenName}</CardDescription>
                  </div>
                  <Badge variant="secondary">{students.length} učenika</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[60px]">#</TableHead>
                      <TableHead>Ime i prezime</TableHead>
                      <TableHead>Ime oca</TableHead>
                      <TableHead className="text-right">Napredak</TableHead>
                      <TableHead className="w-[200px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student, index) => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium text-slate-500">{index + 1}</TableCell>
                        <TableCell className="font-semibold text-slate-900">
                          {student.ime} {student.prezime}
                        </TableCell>
                        <TableCell className="text-slate-600">sin {student.imeOca}</TableCell>
                        <TableCell className="text-right">
                          <Badge
                            variant={student.napredak === 100 ? "default" : "secondary"}
                            className={student.napredak === 100 ? "bg-green-600" : ""}
                          >
                            {student.napredak}%
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Progress value={student.napredak} className="h-2" />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 2: PRISUSTVO */}
          <TabsContent value="prisustvo">
            <div className="space-y-8">
              {/* Masovno označavanje prisustva */}
              <Card>
                <CardHeader>
                  <CardTitle>📍 Označi prisustvo za određeni datum</CardTitle>
                  <CardDescription>
                    Odaberi datum i označi samo ODSUTNE učenike. Ostali su automatski prisutni.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Date Picker */}
                  <div>
                    <Label htmlFor="attendance-date">Datum mekteba</Label>
                    <input
                      id="attendance-date"
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="mt-2 flex h-10 w-full md:w-1/2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                      max={new Date().toISOString().split("T")[0]}
                    />
                  </div>

                  {/* Provjera da li već postoji prisustvo za taj datum */}
                  {hasAttendanceForDate(stepenId, selectedDate) && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                      <p className="text-sm text-amber-800">
                        ⚠️ Prisustvo za ovaj datum već postoji. Ako nastavite, postojeće prisustvo će biti
                        ažurirano.
                      </p>
                    </div>
                  )}

                  {/* Lista učenika */}
                  <div>
                    <Label className="text-base font-semibold">Označi odsutne učenike</Label>
                    <p className="text-sm text-slate-500 mb-4">
                      Svi učenici su prisutni osim označenih
                    </p>
                    <div className="space-y-3 max-h-96 overflow-y-auto border rounded-lg p-4">
                      {students.map((student) => (
                        <div
                          key={student.id}
                          className="flex items-center space-x-3 p-2 rounded hover:bg-slate-50"
                        >
                          <Checkbox
                            id={`absent-${student.id}`}
                            checked={absentStudents.has(student.id)}
                            onCheckedChange={() => handleToggleAbsent(student.id)}
                          />
                          <label
                            htmlFor={`absent-${student.id}`}
                            className="flex-1 text-sm font-medium cursor-pointer"
                          >
                            {student.ime} {student.prezime}
                          </label>
                          {absentStudents.has(student.id) && (
                            <Badge variant="destructive" className="text-xs">
                              Odsutan
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-sm text-slate-600">
                        <span className="font-semibold text-green-600">
                          Prisutni: {students.length - absentStudents.size}
                        </span>
                        {" / "}
                        <span className="font-semibold text-red-600">
                          Odsutni: {absentStudents.size}
                        </span>
                        {" / "}
                        <span>Ukupno: {students.length}</span>
                      </div>
                    </div>
                    <Button onClick={handleSubmitAttendance} className="w-full" size="lg">
                      Sačuvaj prisustvo
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Lista dana mekteba */}
              <Card>
                <CardHeader>
                  <CardTitle>📅 Dani mekteba - Historija prisustva</CardTitle>
                  <CardDescription>
                    Lista svih prethodnih dana kada je mekteb održan sa mogućnošću uređivanja
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {attendanceDays.length === 0 ? (
                    <p className="text-center text-slate-500 py-8">
                      Još nema evidentiranog prisustva za ovaj stepen.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {attendanceDays.map((day) => {
                        const stats = getAttendanceStats(stepenId, day.date);
                        const percentage = Math.round((stats.present / stats.total) * 100);
                        return (
                          <div
                            key={day.date}
                            className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50"
                          >
                            <div className="flex-1">
                              <p className="font-semibold text-slate-900">
                                {new Date(day.date).toLocaleDateString("bs-BA", {
                                  weekday: "long",
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                })}
                              </p>
                              <p className="text-sm text-slate-600 mt-1">
                                <span className="text-green-600 font-medium">
                                  {stats.present} prisutnih
                                </span>
                                {" • "}
                                <span className="text-red-600 font-medium">
                                  {stats.absent} odsutnih
                                </span>
                                {" • "}
                                <span>{percentage}% prisustvo</span>
                              </p>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditAttendance(day.date)}
                            >
                              Uredi
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* TAB 3: PLAN I PROGRAM */}
          <TabsContent value="plan">
            <div className="space-y-8">
              {/* Forma za dodavanje plana */}
              <Card>
                <CardHeader>
                  <CardTitle>➕ Dodaj novi plan/program</CardTitle>
                  <CardDescription>
                    Kreiraj plan nastave ili program rada za ovaj stepen
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="plan-title">Naslov plana</Label>
                    <input
                      id="plan-title"
                      type="text"
                      value={newPlanTitle}
                      onChange={(e) => setNewPlanTitle(e.target.value)}
                      placeholder="npr. Osnove akide - Šest temelja imana"
                      className="mt-2 flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <Label htmlFor="plan-description">Opis</Label>
                    <Textarea
                      id="plan-description"
                      value={newPlanDescription}
                      onChange={(e) => setNewPlanDescription(e.target.value)}
                      placeholder="Detaljan opis plana..."
                      className="mt-2 min-h-24"
                    />
                  </div>
                  <div>
                    <Label htmlFor="plan-notes">Napomene (opciono)</Label>
                    <Textarea
                      id="plan-notes"
                      value={newPlanNotes}
                      onChange={(e) => setNewPlanNotes(e.target.value)}
                      placeholder="Dodatne napomene i bilješke..."
                      className="mt-2 min-h-20"
                    />
                  </div>
                  <Button onClick={handleAddPlan} className="w-full">
                    Dodaj plan
                  </Button>
                </CardContent>
              </Card>

              {/* Lista postojećih planova */}
              <Card>
                <CardHeader>
                  <CardTitle>📋 Postojeći planovi i programi</CardTitle>
                  <CardDescription>
                    Lista svih kreiranih planova za {stepenName}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {plans.length === 0 ? (
                    <p className="text-center text-slate-500 py-8">
                      Još nema kreiranih planova za ovaj stepen.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {plans.map((plan) => (
                        <div key={plan.id} className="border rounded-lg p-4 space-y-2">
                          <div className="flex items-start justify-between">
                            <h3 className="font-semibold text-slate-900">{plan.title}</h3>
                            <Badge variant="outline" className="ml-2">
                              {new Date(plan.createdAt).toLocaleDateString("bs-BA")}
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-600">{plan.description}</p>
                          {plan.notes && (
                            <div className="mt-3 p-3 bg-slate-50 rounded border">
                              <p className="text-xs font-semibold text-slate-700 mb-1">Napomene:</p>
                              <p className="text-sm text-slate-600">{plan.notes}</p>
                            </div>
                          )}
                          {plan.updatedAt && (
                            <p className="text-xs text-slate-400 mt-2">
                              Ažurirano: {new Date(plan.updatedAt).toLocaleDateString("bs-BA")}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Dialog za uređivanje prisustva */}
        <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Uredi prisustvo</DialogTitle>
              <DialogDescription>
                {editingDate &&
                  new Date(editingDate).toLocaleDateString("bs-BA", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-3 py-4">
              {students.map((student) => (
                <div
                  key={student.id}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <span className="font-medium">
                    {student.ime} {student.prezime}
                  </span>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id={`edit-present-${student.id}`}
                        checked={editingAttendance[student.id] === true}
                        onCheckedChange={() =>
                          setEditingAttendance({ ...editingAttendance, [student.id]: true })
                        }
                      />
                      <Label htmlFor={`edit-present-${student.id}`} className="text-green-600">
                        Prisutan
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id={`edit-absent-${student.id}`}
                        checked={editingAttendance[student.id] === false}
                        onCheckedChange={() =>
                          setEditingAttendance({ ...editingAttendance, [student.id]: false })
                        }
                      />
                      <Label htmlFor={`edit-absent-${student.id}`} className="text-red-600">
                        Odsutan
                      </Label>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
                Otkaži
              </Button>
              <Button onClick={handleSaveEditedAttendance}>Sačuvaj izmjene</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
