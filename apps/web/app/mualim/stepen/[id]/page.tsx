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
import { getStudentsByStepen, stepenNames } from '@mekteb/shared';
import { getPlansForStepen } from "@/lib/mockStepenPlans";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function StepenPage({ params }: PageProps) {
  const [stepenId, setStepenId] = useState<number | null>(null);
  const [students, setStudents] = useState<ReturnType<typeof getStudentsByStepen>>([]);
  const [stepenName, setStepenName] = useState("");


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
      setStudents(getStudentsByStepen(parsedId));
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
                  <Link href="/mualim">← Nazad na Mualim Panel</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }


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
            <Link href="/mualim">← Nazad</Link>
          </Button>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="pregled" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="pregled">📊 Pregled</TabsTrigger>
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
                    {students.length > 0
                      ? Math.round(
                          students.reduce((sum, s) => {
                            const avgProgress =
                              (s.progress.akida +
                                s.progress.fikh +
                                s.progress.ahlak +
                                s.progress.sira +
                                s.progress.kuran) /
                              5;
                            return sum + avgProgress;
                          }, 0) / students.length
                        )
                      : 0}%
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
                    {students.filter((s) => {
                      const avgProgress =
                        (s.progress.akida +
                          s.progress.fikh +
                          s.progress.ahlak +
                          s.progress.sira +
                          s.progress.kuran) /
                        5;
                      return avgProgress === 100;
                    }).length}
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
                    {students.map((student, index) => {
                      const avgProgress = Math.round(
                        (student.progress.akida +
                          student.progress.fikh +
                          student.progress.ahlak +
                          student.progress.sira +
                          student.progress.kuran) /
                          5
                      );

                      return (
                        <TableRow key={student.id}>
                          <TableCell className="font-medium text-slate-500">{index + 1}</TableCell>
                          <TableCell className="font-semibold text-slate-900">
                            {student.firstName} {student.lastName}
                          </TableCell>
                          <TableCell className="text-slate-600">sin {student.fatherName}</TableCell>
                          <TableCell className="text-right">
                            <Badge
                              variant={avgProgress === 100 ? "default" : "secondary"}
                              className={avgProgress === 100 ? "bg-green-600" : ""}
                            >
                              {avgProgress}%
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Progress value={avgProgress} className="h-2" />
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 2: PLAN I PROGRAM */}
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
      </div>
    </div>
  );
}
