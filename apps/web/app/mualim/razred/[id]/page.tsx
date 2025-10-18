"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  getClassById,
  getStudentById,
  removeStudentFromClass,
  stepenNames,
  subjects,
  getStudentsWhoCompletedInOblast,
} from '@mekteb/shared';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function RazredDetailsPage({ params }: PageProps) {
  const [razredId, setRazredId] = useState<number | null>(null);
  const [razred, setRazred] = useState<ReturnType<typeof getClassById>>(undefined);
  const [students, setStudents] = useState<Array<ReturnType<typeof getStudentById>>>([]);
  const [removeDialogOpen, setRemoveDialogOpen] = useState(false);
  const [studentToRemove, setStudentToRemove] = useState<{
    id: number;
    name: string;
  } | null>(null);

  // Učitaj podatke
  useEffect(() => {
    params.then(({ id }) => {
      const parsedId = parseInt(id);
      setRazredId(parsedId);

      const loadedRazred = getClassById(parsedId);
      setRazred(loadedRazred);

      if (loadedRazred) {
        const loadedStudents = loadedRazred.studentIds
          .map((studentId) => getStudentById(studentId))
          .filter((s) => s !== undefined);
        setStudents(loadedStudents);
      }
    });
  }, [params]);

  const handleRemoveStudent = (studentId: number, studentName: string) => {
    setStudentToRemove({ id: studentId, name: studentName });
    setRemoveDialogOpen(true);
  };

  const confirmRemoveStudent = () => {
    if (!studentToRemove || !razredId) return;

    const success = removeStudentFromClass(studentToRemove.id, razredId);

    if (success) {
      // Ažuriraj state - ukloni učenika iz liste
      setStudents((prev) => prev.filter((s) => s?.id !== studentToRemove.id));

      // Ažuriraj razred objekat
      if (razred) {
        const updatedRazred = getClassById(razredId);
        setRazred(updatedRazred);
      }

      alert(`Učenik "${studentToRemove.name}" uspješno uklonjen iz razreda i prebačen u nesvrstane!`);
    } else {
      alert("Greška pri uklanjanju učenika!");
    }

    setRemoveDialogOpen(false);
    setStudentToRemove(null);
  };

  if (razredId === null || !razred) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-slate-600">Razred nije pronađen</p>
              <div className="mt-4 text-center">
                <Button asChild>
                  <Link href="/mualim">← Nazad na Mualim Panel</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Kalkuliši prosječan napredak
  const avgProgress =
    students.length > 0
      ? Math.round(
          students.reduce((sum, s) => {
            if (!s) return sum;
            return (
              sum +
              (s.progress.akida +
                s.progress.fikh +
                s.progress.ahlak +
                s.progress.sira +
                s.progress.kuran) /
                5
            );
          }, 0) / students.length
        )
      : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {razred.naziv}
            </h1>
            <p className="text-slate-600">
              {stepenNames[razred.stepen as keyof typeof stepenNames]} • {students.length} učenika
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/mualim">← Nazad</Link>
          </Button>
        </div>

        {/* Statistike */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Ukupno učenika</CardTitle>
              <CardDescription>U ovom razredu</CardDescription>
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
              <p className="text-4xl font-bold text-blue-600">{avgProgress}%</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Stepen</CardTitle>
              <CardDescription>Nivo edukacije</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-slate-900">{razred.stepen}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Predmeti</CardTitle>
              <CardDescription>Ukupno predmeta</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-slate-900">{razred.subjectIds.length}</p>
            </CardContent>
          </Card>
        </div>

        {/* Oblasti i predmeti */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Oblasti i predmeti</h2>
              <p className="text-slate-600 text-sm mt-1">
                Kliknite na oblast da vidite predmete i označite položene učenike
              </p>
            </div>
            <Button asChild>
              <Link href={`/mualim/razred/${razredId}/dodaj-oblast`}>
                ➕ Dodaj oblast
              </Link>
            </Button>
          </div>

          {razred.oblastiPredmeti.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-slate-500 text-lg mb-2">Nema oblasti u ovom razredu</p>
                <p className="text-slate-400 text-sm mb-4">
                  Dodajte oblasti kako biste organizovali predmete po tematskim cjelinama
                </p>
                <Button asChild>
                  <Link href={`/mualim/razred/${razredId}/dodaj-oblast`}>
                    ➕ Dodaj prvu oblast
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Grupiraj oblasti po nazivu */}
              {Array.from(new Set(razred.oblastiPredmeti.map((op) => op.oblastNaziv))).map(
                (oblastNaziv) => {
                  const oblastiSaIstimNazivom = razred.oblastiPredmeti.filter(
                    (op) => op.oblastNaziv === oblastNaziv
                  );

                  // Izračunaj ukupan broj položenih za ovu oblast
                  let ukupnoPolozenih = 0;
                  oblastiSaIstimNazivom.forEach((oblast) => {
                    const polozeni = getStudentsWhoCompletedInOblast(
                      razredId,
                      oblastNaziv,
                      oblast.subjectId
                    );
                    ukupnoPolozenih += polozeni.length;
                  });

                  // Ukupan broj mogućih položenih (broj predmeta * broj učenika)
                  const ukupnoMogucih = oblastiSaIstimNazivom.length * students.length;
                  const progressPercentage =
                    ukupnoMogucih > 0 ? Math.round((ukupnoPolozenih / ukupnoMogucih) * 100) : 0;

                  return (
                    <Card
                      key={oblastNaziv}
                      className="hover:shadow-lg transition-shadow cursor-pointer"
                    >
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
                            <span>Ukupno položeno</span>
                            <span className="font-semibold">
                              {ukupnoPolozenih}/{ukupnoMogucih} ({progressPercentage}%)
                            </span>
                          </div>
                          <Progress value={progressPercentage} className="h-2" />
                        </div>

                        {/* Dugme */}
                        <Button asChild variant="outline" className="w-full">
                          <Link
                            href={`/mualim/razred/${razredId}/oblast/${encodeURIComponent(oblastNaziv)}`}
                          >
                            Otvori oblast →
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  );
                }
              )}
            </div>
          )}
        </div>

        {/* Tabela učenika */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Lista učenika</CardTitle>
                <CardDescription>
                  Svi učenici u razredu &ldquo;{razred.naziv}&rdquo;
                </CardDescription>
              </div>
              <Badge variant="secondary">{students.length} učenika</Badge>
            </div>
          </CardHeader>
          <CardContent>
            {students.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-slate-500 mb-4">Nema učenika u ovom razredu</p>
                <Button asChild>
                  <Link href="/mualim">Dodaj učenike</Link>
                </Button>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[60px]">#</TableHead>
                    <TableHead>Ime i prezime</TableHead>
                    <TableHead>Ime oca</TableHead>
                    <TableHead>Grad</TableHead>
                    <TableHead className="text-right">Napredak</TableHead>
                    <TableHead className="w-[200px]"></TableHead>
                    <TableHead className="w-[150px] text-center">Akcije</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map((student, index) => {
                    if (!student) return null;

                    const studentAvgProgress = Math.round(
                      (student.progress.akida +
                        student.progress.fikh +
                        student.progress.ahlak +
                        student.progress.sira +
                        student.progress.kuran) /
                        5
                    );

                    return (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium text-slate-500">
                          {index + 1}
                        </TableCell>
                        <TableCell className="font-semibold text-slate-900">
                          {student.firstName} {student.lastName}
                        </TableCell>
                        <TableCell className="text-slate-600">{student.fatherName}</TableCell>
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
                        <TableCell className="text-center">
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

        {/* Informacije o razredu */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Informacije o razredu</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm font-medium text-slate-600">ID razreda:</span>
              <span className="text-sm font-semibold">{razred.id}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm font-medium text-slate-600">Naziv:</span>
              <span className="text-sm font-semibold">{razred.naziv}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm font-medium text-slate-600">Stepen:</span>
              <span className="text-sm font-semibold">
                {stepenNames[razred.stepen as keyof typeof stepenNames]}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm font-medium text-slate-600">Datum kreiranja:</span>
              <span className="text-sm font-semibold">
                {new Date(razred.createdAt).toLocaleDateString("bs-BA", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm font-medium text-slate-600">Broj učenika:</span>
              <span className="text-sm font-semibold">{students.length}</span>
            </div>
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
                  <p className="text-sm text-slate-600 mb-2">Učenik:</p>
                  <p className="text-lg font-semibold text-slate-900">
                    {studentToRemove.name}
                  </p>
                  <p className="text-sm text-slate-600 mt-4">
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
      </div>
    </div>
  );
}
