"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import {
  getClassById,
  getStudentById,
  subjects,
  markStudentCompletedInOblast,
  getStudentsWhoCompletedInOblast,
} from '@mekteb/shared';
import { LearningMaterialsTab } from "@/components/dashboard/mualim/LearningMaterialsTab";

interface PageProps {
  params: Promise<{
    orgSlug: string;
    id: string;
    oblastNaziv: string;
    subjectId: string;
  }>;
}

export default function PredmetDetailsPage({ params }: PageProps) {
  const [orgSlug, setOrgSlug] = useState<string>("");
  const [razredId, setRazredId] = useState<number | null>(null);
  const [oblastNaziv, setOblastNaziv] = useState<string>("");
  const [subjectId, setSubjectId] = useState<number | null>(null);
  const [razred, setRazred] = useState<ReturnType<typeof getClassById>>(undefined);
  const [selectedStudents, setSelectedStudents] = useState<Set<number>>(new Set());
  const [grade, setGrade] = useState<"odlican" | "vrlo-dobar" | "dobar" | "dovoljan">(
    "odlican"
  );
  const [finalScore, setFinalScore] = useState<number>(95);
  const [notes, setNotes] = useState<string>("");
  const [alreadyCompleted, setAlreadyCompleted] = useState<Set<number>>(new Set());

  // Učitaj podatke
  useEffect(() => {
    params.then(({ orgSlug: slug, id, oblastNaziv: naziv, subjectId: subjId }) => {
      setOrgSlug(slug);
      const parsedRazredId = parseInt(id);
      const parsedSubjectId = parseInt(subjId);
      const decodedNaziv = decodeURIComponent(naziv);

      setRazredId(parsedRazredId);
      setOblastNaziv(decodedNaziv);
      setSubjectId(parsedSubjectId);

      const loadedRazred = getClassById(parsedRazredId);
      setRazred(loadedRazred);

      // Provjeri koji učenici su već položili ovaj predmet u ovoj oblasti
      const completed = getStudentsWhoCompletedInOblast(
        parsedRazredId,
        decodedNaziv,
        parsedSubjectId
      );
      const completedIds = new Set(completed.map((c) => c.studentId));
      setAlreadyCompleted(completedIds);
    });
  }, [params]);

  const handleToggleStudent = (studentId: number) => {
    const newSelected = new Set(selectedStudents);
    if (newSelected.has(studentId)) {
      newSelected.delete(studentId);
    } else {
      newSelected.add(studentId);
    }
    setSelectedStudents(newSelected);
  };

  const handleSelectAll = () => {
    if (!razred) return;
    const availableStudents = razred.studentIds.filter(
      (id) => !alreadyCompleted.has(id)
    );
    setSelectedStudents(new Set(availableStudents));
  };

  const handleDeselectAll = () => {
    setSelectedStudents(new Set());
  };

  const handleSave = () => {
    if (!razredId || !subjectId) return;

    let successCount = 0;
    selectedStudents.forEach((studentId) => {
      const result = markStudentCompletedInOblast(
        studentId,
        razredId,
        oblastNaziv,
        subjectId,
        grade,
        finalScore,
        notes
      );
      if (result !== -1) {
        successCount++;
      }
    });

    if (successCount > 0) {
      alert(
        `Uspješno označeno ${successCount} učenika kao da su položili predmet u oblasti "${oblastNaziv}"!`
      );
      // Reload page to refresh data
      window.location.reload();
    } else {
      alert("Greška pri označavanju učenika!");
    }
  };

  if (razredId === null || !razred || subjectId === null) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-slate-600">Podaci nisu pronađeni</p>
              <div className="mt-4 text-center">
                <Button asChild>
                  <Link href={"/org/" + orgSlug + "/mualim"}>← Nazad na Mualim Panel</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const subject = subjects.find((s) => s.id === subjectId);
  if (!subject) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-slate-600">Predmet nije pronađen</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const students = razred.studentIds
    .map((id) => getStudentById(id))
    .filter((s) => s !== undefined);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-slate-600">
          <Link href={"/org/" + orgSlug + "/mualim"} className="hover:text-slate-900">
            Dashboard
          </Link>
          {" > "}
          <Link href={"/org/" + orgSlug + "/mualim/razred/" + razredId} className="hover:text-slate-900">
            {razred.naziv}
          </Link>
          {" > "}
          <Link
            href={"/org/" + orgSlug + "/mualim/razred/" + razredId + "/oblast/" + encodeURIComponent(oblastNaziv)}
            className="hover:text-slate-900"
          >
            {oblastNaziv}
          </Link>
          {" > "}
          <span className="text-slate-900 font-medium">{subject.name}</span>
        </div>

        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {subject.icon} {subject.name}
            </h1>
            <p className="text-slate-600">
              Oblast: &ldquo;{oblastNaziv}&rdquo;
            </p>
            <p className="text-slate-500 text-sm mt-1">
              {razred.naziv} (Stepen {razred.stepen})
            </p>
          </div>
          <Button asChild variant="outline">
            <Link
              href={"/org/" + orgSlug + "/mualim/razred/" + razredId + "/oblast/" + encodeURIComponent(oblastNaziv)}
            >
              ← Nazad
            </Link>
          </Button>
        </div>

        {/* Tabs navigacija */}
        <Tabs defaultValue="students" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="students">✅ Označi položene</TabsTrigger>
            <TabsTrigger value="materials">📚 Materijali za učenje</TabsTrigger>
          </TabsList>

          {/* TAB 1: OZNAČI POLOŽENE UČENIKE */}
          <TabsContent value="students" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Lista učenika - 2/3 širine */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Lista učenika</CardTitle>
                        <CardDescription>
                          Odaberite učenike koji su položili ovaj predmet
                        </CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={handleSelectAll}>
                          Označi sve dostupne
                        </Button>
                        <Button variant="outline" size="sm" onClick={handleDeselectAll}>
                          Poništi sve
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {students.map((student) => {
                        if (!student) return null;

                        const isCompleted = alreadyCompleted.has(student.id);
                        const isSelected = selectedStudents.has(student.id);

                        return (
                          <div
                            key={student.id}
                            className={"flex items-center justify-between p-4 rounded-lg border transition-colors " + (
                              isCompleted
                                ? "bg-green-50 border-green-200"
                                : isSelected
                                ? "bg-blue-50 border-blue-300"
                                : "bg-white border-slate-200 hover:border-slate-300"
                            )}
                          >
                            <div className="flex items-center gap-3 flex-1">
                              <Checkbox
                                id={"student-" + student.id}
                                checked={isSelected}
                                onCheckedChange={() => handleToggleStudent(student.id)}
                                disabled={isCompleted}
                              />
                              <Label
                                htmlFor={"student-" + student.id}
                                className="flex-1 cursor-pointer"
                              >
                                <span className="font-semibold text-slate-900">
                                  {student.firstName} {student.lastName}
                                </span>
                                <span className="text-slate-500 text-sm ml-2">
                                  ({student.parentName})
                                </span>
                              </Label>
                            </div>

                            {/* Status indikator */}
                            <div>
                              {isCompleted ? (
                                <Badge className="bg-green-600">✓ Položio/la</Badge>
                              ) : (
                                <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                                  ⚠️ Može polagati
                                </Badge>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {students.length === 0 && (
                      <div className="text-center py-12">
                        <p className="text-slate-500">Nema učenika u ovom razredu</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Forma za unos rezultata - 1/3 širine */}
              <div className="lg:col-span-1">
                <Card className="sticky top-8">
                  <CardHeader>
                    <CardTitle>Rezultati</CardTitle>
                    <CardDescription>
                      Unesite ocjenu i rezultat za sve odabrane učenike
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Odabrano učenika */}
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-sm text-slate-600 mb-1">Odabrano učenika:</p>
                      <p className="text-3xl font-bold text-blue-600">
                        {selectedStudents.size}
                      </p>
                    </div>

                    {/* Ocjena */}
                    <div className="space-y-2">
                      <Label htmlFor="grade">Ocjena</Label>
                      <Select
                        value={grade}
                        onValueChange={(value) =>
                          setGrade(value as "odlican" | "vrlo-dobar" | "dobar" | "dovoljan")
                        }
                      >
                        <SelectTrigger id="grade">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="odlican">🥇 Odličan (5)</SelectItem>
                          <SelectItem value="vrlo-dobar">🥈 Vrlo dobar (4)</SelectItem>
                          <SelectItem value="dobar">🥉 Dobar (3)</SelectItem>
                          <SelectItem value="dovoljan">Dovoljan (2)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Konačan rezultat */}
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <Label htmlFor="finalScore">Konačan rezultat (%)</Label>
                        <span className="text-sm font-semibold text-slate-900">
                          {finalScore}%
                        </span>
                      </div>
                      <Slider
                        id="finalScore"
                        min={50}
                        max={100}
                        step={1}
                        value={[finalScore]}
                        onValueChange={(value) => setFinalScore(value[0])}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-slate-500">
                        <span>50%</span>
                        <span>100%</span>
                      </div>
                    </div>

                    {/* Napomene */}
                    <div className="space-y-2">
                      <Label htmlFor="notes">Napomene (opcionalno)</Label>
                      <Textarea
                        id="notes"
                        placeholder="Dodatne napomene o polaganju..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={3}
                      />
                    </div>

                    {/* Dugme za čuvanje */}
                    <Button
                      onClick={handleSave}
                      className="w-full"
                      disabled={selectedStudents.size === 0}
                      size="lg"
                    >
                      💾 Sačuvaj ({selectedStudents.size})
                    </Button>

                    {/* Info */}
                    {selectedStudents.size === 0 && (
                      <p className="text-xs text-slate-500 text-center">
                        Odaberite barem jednog učenika da biste sačuvali rezultate
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* TAB 2: MATERIJALI ZA UČENJE */}
          <TabsContent value="materials" className="space-y-6">
            <LearningMaterialsTab
              classId={razredId}
              oblastNaziv={oblastNaziv}
              subjectId={subjectId}
              mualimId={1} // TODO: Get from auth context
              orgSlug={orgSlug}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
