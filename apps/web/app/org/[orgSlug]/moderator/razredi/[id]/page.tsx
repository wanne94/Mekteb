"use client";

import React from "react";

import { useState, useEffect } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Header } from "@/components/layout/Header";
import { getCurrentSession } from "@/lib/auth/mockAuth";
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
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  getClassById,
  updateRazred,
  addStudentToRazred,
  removeStudentFromRazred,
  addOblastToRazred,
  updateOblastInRazred,
  deleteOblastFromRazred,
  getStudentById,
  getUnassignedStudents,
  getMualimById,
  mualims,
  stepenNames,
  subjects,
  getStudentsWhoCompletedInOblast,
  calculateProgressPercentage,
} from '@mekteb/shared';

interface PageProps {
  params: Promise<{
    orgSlug: string;
    id: string;
  }>;
}

export default function RazredDetailsPage({ params }: PageProps) {
  const { orgSlug, id } = React.use(params);
  const session = getCurrentSession();
  const [razredId, setRazredId] = useState<number | null>(null);
  const [razred, setRazred] = useState<ReturnType<typeof getClassById>>(undefined);
  const [students, setStudents] = useState<Array<ReturnType<typeof getStudentById>>>([]);
  const unassignedStudents = getUnassignedStudents();

  // State za dialoge
  const [isEditRazredDialogOpen, setIsEditRazredDialogOpen] = useState(false);
  const [isAddOblastDialogOpen, setIsAddOblastDialogOpen] = useState(false);
  const [isEditOblastDialogOpen, setIsEditOblastDialogOpen] = useState(false);
  const [isDeleteOblastDialogOpen, setIsDeleteOblastDialogOpen] = useState(false);
  const [isAddStudentsDialogOpen, setIsAddStudentsDialogOpen] = useState(false);
  const [isRemoveStudentDialogOpen, setIsRemoveStudentDialogOpen] = useState(false);

  // State za forme
  const [razredNaziv, setRazredNaziv] = useState("");
  const [razredStepen, setRazredStepen] = useState("1");
  const [razredMualimId, setRazredMualimId] = useState("");

  const [oblastNaziv, setOblastNaziv] = useState("");
  const [oblastOpis, setOblastOpis] = useState("");
  const [selectedSubjects, setSelectedSubjects] = useState<number[]>([]);

  const [editingOblastNaziv, setEditingOblastNaziv] = useState("");
  const [deletingOblastNaziv, setDeletingOblastNaziv] = useState("");

  const [selectedStudentsToAdd, setSelectedStudentsToAdd] = useState<number[]>([]);
  const [studentToRemove, setStudentToRemove] = useState<{ id: number; name: string } | null>(null);

  // Učitaj podatke
  useEffect(() => {
    const parsedId = parseInt(id);
    setRazredId(parsedId);

      const loadedRazred = getClassById(parsedId);
      setRazred(loadedRazred);

      if (loadedRazred) {
        setRazredNaziv(loadedRazred.naziv);
        setRazredStepen(loadedRazred.stepen.toString());
        setRazredMualimId(loadedRazred.mualimId.toString());

        const loadedStudents = loadedRazred.studentIds
          .map((studentId) => getStudentById(studentId))
          .filter((s) => s !== undefined);
        setStudents(loadedStudents);
      }
  }, [id]);

  if (razredId === null || !razred) {
    return (
      <>
        <Header
          role="moderator"
          userName={session ? `${session.firstName} ${session.lastName}` : undefined}
          userEmail={session?.email}
        
        orgSlug={orgSlug}
      />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-center text-slate-600">Razred nije pronađen</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    );
  }

  const mualim = getMualimById(razred.mualimId);

  // Kalkuliši prosječan napredak
  const avgProgress =
    students.length > 0
      ? Math.round(
          students.reduce((sum, s) => {
            if (!s) return sum;
            return sum + calculateProgressPercentage(s.stepen, s.progress);
          }, 0) / students.length
        )
      : 0;

  // Grupirane oblasti
  const groupedOblasti = Array.from(
    new Set(razred.oblastiPredmeti.map((op) => op.oblastNaziv))
  );

  // Funkcije za razred
  const handleUpdateRazred = () => {
    const success = updateRazred(razredId, {
      naziv: razredNaziv,
      stepen: parseInt(razredStepen) as 1 | 2 | 3 | 4 | 5,
      mualimId: parseInt(razredMualimId),
    });

    if (success) {
      alert("Razred uspješno ažuriran!");
      setIsEditRazredDialogOpen(false);
      // Reload razred
      const updatedRazred = getClassById(razredId);
      setRazred(updatedRazred);
    } else {
      alert("Greška pri ažuriranju razreda!");
    }
  };

  // Funkcije za oblasti
  const handleAddOblast = () => {
    if (!oblastNaziv || selectedSubjects.length === 0) {
      alert("Molimo unesite naziv oblasti i odaberite barem jedan predmet!");
      return;
    }

    const success = addOblastToRazred(razredId, oblastNaziv, selectedSubjects, oblastOpis);

    if (success) {
      alert(`Oblast "${oblastNaziv}" uspješno dodana!`);
      setIsAddOblastDialogOpen(false);
      setOblastNaziv("");
      setOblastOpis("");
      setSelectedSubjects([]);
      // Reload razred
      const updatedRazred = getClassById(razredId);
      setRazred(updatedRazred);
    } else {
      alert("Greška pri dodavanju oblasti!");
    }
  };

  const handleOpenEditOblastDialog = (oblastNaziv: string) => {
    const oblastiSaIstimNazivom = razred.oblastiPredmeti.filter(
      (op) => op.oblastNaziv === oblastNaziv
    );

    setEditingOblastNaziv(oblastNaziv);
    setOblastNaziv(oblastNaziv);
    setOblastOpis(oblastiSaIstimNazivom[0]?.opis || "");
    setSelectedSubjects(oblastiSaIstimNazivom.map((op) => op.subjectId));
    setIsEditOblastDialogOpen(true);
  };

  const handleUpdateOblast = () => {
    if (!oblastNaziv || selectedSubjects.length === 0) {
      alert("Molimo unesite naziv oblasti i odaberite barem jedan predmet!");
      return;
    }

    const success = updateOblastInRazred(
      razredId,
      editingOblastNaziv,
      oblastNaziv,
      selectedSubjects,
      oblastOpis
    );

    if (success) {
      alert(`Oblast "${oblastNaziv}" uspješno ažurirana!`);
      setIsEditOblastDialogOpen(false);
      setEditingOblastNaziv("");
      setOblastNaziv("");
      setOblastOpis("");
      setSelectedSubjects([]);
      // Reload razred
      const updatedRazred = getClassById(razredId);
      setRazred(updatedRazred);
    } else {
      alert("Greška pri ažuriranju oblasti!");
    }
  };

  const handleOpenDeleteOblastDialog = (oblastNaziv: string) => {
    setDeletingOblastNaziv(oblastNaziv);
    setIsDeleteOblastDialogOpen(true);
  };

  const handleDeleteOblast = () => {
    const success = deleteOblastFromRazred(razredId, deletingOblastNaziv);

    if (success) {
      alert(`Oblast "${deletingOblastNaziv}" uspješno obrisana!`);
      setIsDeleteOblastDialogOpen(false);
      setDeletingOblastNaziv("");
      // Reload razred
      const updatedRazred = getClassById(razredId);
      setRazred(updatedRazred);
    } else {
      alert(
        `Ne možete obrisati oblast "${deletingOblastNaziv}" jer ima učenika koji su položili predmete u njoj.`
      );
    }
  };

  // Funkcije za učenike
  const handleToggleStudentSelection = (studentId: number) => {
    setSelectedStudentsToAdd((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId)
        : [...prev, studentId]
    );
  };

  const handleAddStudents = () => {
    let successCount = 0;

    selectedStudentsToAdd.forEach((studentId) => {
      const success = addStudentToRazred(studentId, razredId);
      if (success) successCount++;
    });

    alert(`${successCount} učenik(a) uspješno dodano u razred!`);
    setIsAddStudentsDialogOpen(false);
    setSelectedStudentsToAdd([]);
    // Reload razred
    const updatedRazred = getClassById(razredId);
    setRazred(updatedRazred);
    if (updatedRazred) {
      const loadedStudents = updatedRazred.studentIds
        .map((studentId) => getStudentById(studentId))
        .filter((s) => s !== undefined);
      setStudents(loadedStudents);
    }
  };

  const handleRemoveStudent = (studentId: number, studentName: string) => {
    setStudentToRemove({ id: studentId, name: studentName });
    setIsRemoveStudentDialogOpen(true);
  };

  const confirmRemoveStudent = () => {
    if (!studentToRemove || !razredId) return;

    const success = removeStudentFromRazred(studentToRemove.id, razredId);

    if (success) {
      toast.success("Učenik uspješno uklonjen iz razreda!", {
        description: `${studentToRemove.name} više nije u razredu`,
      });
      // Reload
      setStudents((prev) => prev.filter((s) => s?.id !== studentToRemove.id));
    } else {
      toast.error("Greška pri uklanjanju učenika!", {
        description: "Molimo pokušajte ponovo",
      });
    }

    setIsRemoveStudentDialogOpen(false);
    setStudentToRemove(null);
  };

  const handleToggleSubject = (subjectId: number) => {
    setSelectedSubjects((prev) =>
      prev.includes(subjectId) ? prev.filter((id) => id !== subjectId) : [...prev, subjectId]
    );
  };

  return (
    <>
      <Header
        role="moderator"
        userName={session ? `${session.firstName} ${session.lastName}` : undefined}
        userEmail={session?.email}
      
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {razred.naziv} (Stepen {razred.stepen})
            </h1>
            <p className="text-slate-600">
              {students.length} učenika • Mualim: {mualim ? `${mualim.firstName} ${mualim.lastName}` : razred.mualimId === 0 ? "Bez mualima" : "N/A"}
            </p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => setIsEditRazredDialogOpen(true)} variant="default">
              Uredi razred
            </Button>
            <Button asChild variant="outline">
              <Link href={`/org/${orgSlug}/moderator/razredi`}>← Nazad</Link>
            </Button>
          </div>
        </div>

        {/* Statistike */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Učenici</CardTitle>
              <CardDescription>U razredu</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-slate-900">{students.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Oblasti</CardTitle>
              <CardDescription>Ukupno</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-blue-600">{groupedOblasti.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Prosječan napredak</CardTitle>
              <CardDescription>Svih učenika</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-green-600">{avgProgress}%</p>
            </CardContent>
          </Card>
        </div>

        {/* Oblasti i predmeti */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Oblasti i predmeti</h2>
            <Button onClick={() => setIsAddOblastDialogOpen(true)}>➕ Dodaj oblast</Button>
          </div>

          {groupedOblasti.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-slate-500 text-lg mb-4">Nema oblasti u razredu</p>
                <Button onClick={() => setIsAddOblastDialogOpen(true)}>
                  Dodaj prvu oblast
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {groupedOblasti.map((oblastNaziv) => {
                const oblastiSaIstimNazivom = razred.oblastiPredmeti.filter(
                  (op) => op.oblastNaziv === oblastNaziv
                );

                // Izračunaj ukupan broj položenih
                let ukupnoPolozenih = 0;
                oblastiSaIstimNazivom.forEach((oblast) => {
                  const polozeni = getStudentsWhoCompletedInOblast(
                    razredId,
                    oblastNaziv,
                    oblast.subjectId
                  );
                  ukupnoPolozenih += polozeni.length;
                });

                const ukupnoMogucih = oblastiSaIstimNazivom.length * students.length;
                const progressPercentage =
                  ukupnoMogucih > 0 ? Math.round((ukupnoPolozenih / ukupnoMogucih) * 100) : 0;

                return (
                  <Card key={oblastNaziv}>
                    <CardHeader>
                      <CardTitle className="text-lg">{oblastNaziv}</CardTitle>
                      <CardDescription>
                        {oblastiSaIstimNazivom[0]?.opis || "Nema opisa"}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Predmeti */}
                      <div>
                        <p className="text-xs text-slate-500 mb-2 font-medium">Predmeti:</p>
                        <div className="flex flex-wrap gap-2">
                          {oblastiSaIstimNazivom.map((oblast) => {
                            const subject = subjects.find((s) => s.id === oblast.subjectId);
                            if (!subject) return null;
                            return (
                              <Badge
                                key={`${oblastNaziv}-${oblast.subjectId}`}
                                variant="secondary"
                                className="text-xs"
                              >
                                {subject.icon} {subject.name}
                              </Badge>
                            );
                          })}
                        </div>
                      </div>

                      {/* Progress */}
                      <div>
                        <div className="flex justify-between text-xs text-slate-600 mb-2">
                          <span>Položeno</span>
                          <span className="font-semibold">
                            {ukupnoPolozenih}/{ukupnoMogucih} ({progressPercentage}%)
                          </span>
                        </div>
                        <Progress value={progressPercentage} className="h-2" />
                      </div>

                      {/* Akcije */}
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => handleOpenEditOblastDialog(oblastNaziv)}
                        >
                          Uredi
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          className="flex-1"
                          onClick={() => handleOpenDeleteOblastDialog(oblastNaziv)}
                        >
                          Obriši
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>

        {/* Učenici u razredu */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Učenici u razredu</CardTitle>
                <CardDescription>Lista svih učenika</CardDescription>
              </div>
              <Button onClick={() => setIsAddStudentsDialogOpen(true)}>
                ➕ Dodaj učenike
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {students.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-slate-500 mb-4">Nema učenika u razredu</p>
                <Button onClick={() => setIsAddStudentsDialogOpen(true)}>
                  Dodaj prve učenike
                </Button>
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
                    <TableHead className="w-[100px]">Akcije</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map((student, index) => {
                    if (!student) return null;

                    const studentAvgProgress = calculateProgressPercentage(student.stepen, student.progress);

                    return (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium text-slate-500">
                          {index + 1}
                        </TableCell>
                        <TableCell className="font-semibold text-slate-900">
                          {student.firstName} {student.lastName}
                        </TableCell>
                        <TableCell className="text-slate-600">{student.parentName}</TableCell>
                        <TableCell className="text-slate-600">{student.city || "N/A"}</TableCell>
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
                        <TableCell>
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
                            Ukloni
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Dialog - Uredi razred */}
        <Dialog open={isEditRazredDialogOpen} onOpenChange={setIsEditRazredDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Uredi razred</DialogTitle>
              <DialogDescription>Ažurirajte detalje razreda</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="razred-naziv">Naziv razreda</Label>
                <Input
                  id="razred-naziv"
                  value={razredNaziv}
                  onChange={(e) => setRazredNaziv(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="razred-stepen">Stepen</Label>
                <Select value={razredStepen} onValueChange={setRazredStepen}>
                  <SelectTrigger>
                    <SelectValue />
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
              <div>
                <Label htmlFor="razred-mualim">Mualim <span className="text-slate-500">(opcionalno)</span></Label>
                <Select value={razredMualimId} onValueChange={setRazredMualimId}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">Bez mualima (dodijeliti kasnije)</SelectItem>
                    {mualims.map((m) => (
                      <SelectItem key={m.id} value={m.id.toString()}>
                        {m.firstName} {m.lastName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditRazredDialogOpen(false)}>
                Otkaži
              </Button>
              <Button onClick={handleUpdateRazred}>Sačuvaj</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Dialog - Dodaj oblast */}
        <Dialog open={isAddOblastDialogOpen} onOpenChange={setIsAddOblastDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Dodaj novu oblast</DialogTitle>
              <DialogDescription>Unesite detalje nove oblasti</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="oblast-naziv">Naziv oblasti *</Label>
                <Input
                  id="oblast-naziv"
                  placeholder="npr. Teuhid"
                  value={oblastNaziv}
                  onChange={(e) => setOblastNaziv(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="oblast-opis">Opis</Label>
                <Textarea
                  id="oblast-opis"
                  placeholder="Opis oblasti..."
                  rows={2}
                  value={oblastOpis}
                  onChange={(e) => setOblastOpis(e.target.value)}
                />
              </div>
              <div>
                <Label>Predmeti *</Label>
                <div className="space-y-2 mt-2">
                  {subjects.map((subject) => (
                    <div key={subject.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`subject-${subject.id}`}
                        checked={selectedSubjects.includes(subject.id)}
                        onCheckedChange={() => handleToggleSubject(subject.id)}
                      />
                      <label
                        htmlFor={`subject-${subject.id}`}
                        className="text-sm cursor-pointer flex items-center gap-2"
                      >
                        <span>{subject.icon}</span>
                        <span>{subject.name}</span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddOblastDialogOpen(false)}>
                Otkaži
              </Button>
              <Button onClick={handleAddOblast}>Dodaj oblast</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Dialog - Uredi oblast */}
        <Dialog open={isEditOblastDialogOpen} onOpenChange={setIsEditOblastDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Uredi oblast</DialogTitle>
              <DialogDescription>Ažurirajte detalje oblasti</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-oblast-naziv">Naziv oblasti *</Label>
                <Input
                  id="edit-oblast-naziv"
                  value={oblastNaziv}
                  onChange={(e) => setOblastNaziv(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="edit-oblast-opis">Opis</Label>
                <Textarea
                  id="edit-oblast-opis"
                  rows={2}
                  value={oblastOpis}
                  onChange={(e) => setOblastOpis(e.target.value)}
                />
              </div>
              <div>
                <Label>Predmeti *</Label>
                <div className="space-y-2 mt-2">
                  {subjects.map((subject) => (
                    <div key={subject.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`edit-subject-${subject.id}`}
                        checked={selectedSubjects.includes(subject.id)}
                        onCheckedChange={() => handleToggleSubject(subject.id)}
                      />
                      <label
                        htmlFor={`edit-subject-${subject.id}`}
                        className="text-sm cursor-pointer flex items-center gap-2"
                      >
                        <span>{subject.icon}</span>
                        <span>{subject.name}</span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditOblastDialogOpen(false)}>
                Otkaži
              </Button>
              <Button onClick={handleUpdateOblast}>Sačuvaj promjene</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Dialog - Obriši oblast */}
        <Dialog open={isDeleteOblastDialogOpen} onOpenChange={setIsDeleteOblastDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Obriši oblast</DialogTitle>
              <DialogDescription>
                Da li ste sigurni da želite obrisati oblast &ldquo;{deletingOblastNaziv}&rdquo;?
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <p className="text-sm text-slate-600">
                Ova akcija će ukloniti oblast i sve predmete povezane sa njom iz razreda.
              </p>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDeleteOblastDialogOpen(false)}>
                Otkaži
              </Button>
              <Button variant="destructive" onClick={handleDeleteOblast}>
                Obriši oblast
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Dialog - Dodaj učenike */}
        <Dialog open={isAddStudentsDialogOpen} onOpenChange={setIsAddStudentsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Dodaj učenike u razred</DialogTitle>
              <DialogDescription>
                Odaberite nesvrstane učenike koje želite dodati
              </DialogDescription>
            </DialogHeader>

            {unassignedStudents.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-slate-500">
                  Nema nesvrstanih učenika. Svi učenici su dodijeljeni razredima!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {unassignedStudents.map((student) => (
                  <div
                    key={student.id}
                    className="flex items-center justify-between p-3 rounded-lg border hover:bg-slate-50"
                  >
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`add-student-${student.id}`}
                        checked={selectedStudentsToAdd.includes(student.id)}
                        onCheckedChange={() => handleToggleStudentSelection(student.id)}
                      />
                      <label
                        htmlFor={`add-student-${student.id}`}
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
            )}

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddStudentsDialogOpen(false)}>
                Otkaži
              </Button>
              <Button
                onClick={handleAddStudents}
                disabled={selectedStudentsToAdd.length === 0}
              >
                Dodaj učenike ({selectedStudentsToAdd.length})
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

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
                  {studentToRemove.name}
                </p>
                <p className="text-sm text-slate-600 mt-2">
                  Učenik će biti uklonjen iz razreda i vratit će se u listu nesvrstanih učenika.
                  Napredak učenika biće sačuvan.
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
