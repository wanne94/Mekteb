"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { useStudents } from "@/hooks/useStudents";
import { getStepenLabel, STEPEN_NAMES_DETAILED } from "@/lib/constants";
import { calculateProgressPercentage } from "@/lib/utils/progress";
import { Search } from "lucide-react";

interface PageProps {
  params: Promise<{
    orgSlug: string;
    id: string;
  }>;
}

export default function StepenPage({ params }: PageProps) {
  const { orgSlug } = React.use(params);
  const routeParams = useParams();
  const stepenId = parseInt((routeParams?.id as string) ?? '0');
  const { user, session } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");

  // Get organizationId from session
  const [organizationId, setOrganizationId] = useState<string | null>(null);

  useEffect(() => {
    if (session?.user?.memberships && session.user.memberships.length > 0) {
      const membership = session.user.memberships[0];
      setOrganizationId(membership.organizationId);
    }
  }, [session]);

  // Fetch students using hook
  const {
    students: allStudents,
    loading,
  } = useStudents({
    organizationId: organizationId || undefined,
    autoFetch: !!organizationId,
  });

  // State za plan i program
  const [newPlanTitle, setNewPlanTitle] = useState("");
  const [newPlanDescription, setNewPlanDescription] = useState("");
  const [newPlanNotes, setNewPlanNotes] = useState("");

  // Filter students by stepen
  const studentsByStepen = useMemo(() => {
    return allStudents.filter(s => s.stepen === stepenId);
  }, [allStudents, stepenId]);

  // Filter by search query
  const filteredStudents = useMemo(() => {
    if (!searchQuery) return studentsByStepen;

    const query = searchQuery.toLowerCase();
    return studentsByStepen.filter((student) => {
      return (
        student.firstName.toLowerCase().includes(query) ||
        student.lastName.toLowerCase().includes(query) ||
        (student.parentName?.toLowerCase().includes(query) ?? false) ||
        `${student.firstName} ${student.lastName}`.toLowerCase().includes(query)
      );
    });
  }, [studentsByStepen, searchQuery]);

  // Validacija stepena
  if (stepenId < 1 || stepenId > 5 || isNaN(stepenId)) {
    return (
      <>
        <Header
          role="mualim"
          userName={user?.name || undefined}
          userEmail={user?.email || undefined}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-center text-slate-600">Nevažeći stepen</p>
                <div className="mt-4 text-center">
                  <Button asChild>
                    <Link href={`/org/${orgSlug}/mualim`}>← Nazad na Mualim Panel</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    );
  }

  const stepenName = STEPEN_NAMES_DETAILED[stepenId] || `${stepenId}. Stepen`;

  // Calculate statistics
  const avgProgress = studentsByStepen.length > 0
    ? Math.round(
        studentsByStepen.reduce((sum, s) => {
          return sum + calculateProgressPercentage(s.stepen as 1|2|3|4|5, s.progress as Record<string, boolean>);
        }, 0) / studentsByStepen.length
      )
    : 0;

  const completedCount = studentsByStepen.filter(s => {
    return calculateProgressPercentage(s.stepen as 1|2|3|4|5, s.progress as Record<string, boolean>) === 100;
  }).length;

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

  // Loading state
  if (loading || !organizationId) {
    return (
      <>
        <Header
          role="mualim"
          userName={user?.name || undefined}
          userEmail={user?.email || undefined}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Učitavanje...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        role="mualim"
        userName={user?.name || undefined}
        userEmail={user?.email || undefined}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{stepenName}</h1>
              <p className="text-slate-600">Upravljanje učenicima, prisustvom i planom</p>
            </div>
            <Button asChild variant="outline">
              <Link href={`/org/${orgSlug}/mualim`}>← Nazad</Link>
            </Button>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                type="text"
                placeholder="Pretraži učenike po imenu, prezimenu ili imenu oca..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            {searchQuery && (
              <p className="text-sm text-slate-600 mt-2">
                Pronađeno {filteredStudents.length} od {studentsByStepen.length} učenika
              </p>
            )}
          </div>

          {/* Tabs */}
          <Tabs defaultValue="pregled" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="pregled">Pregled</TabsTrigger>
              <TabsTrigger value="plan">Plan i Program</TabsTrigger>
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
                    <p className="text-4xl font-bold text-slate-900">{studentsByStepen.length}</p>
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
                    <CardTitle>Završeno</CardTitle>
                    <CardDescription>Učenici sa 100% napretka</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-4xl font-bold text-green-600">{completedCount}</p>
                  </CardContent>
                </Card>
              </div>

              {/* Tabela učenika */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Lista učenika</CardTitle>
                      <CardDescription>Svi učenici na {getStepenLabel(stepenId)}</CardDescription>
                    </div>
                    <Badge variant="secondary">{filteredStudents.length} učenika</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[60px]">#</TableHead>
                        <TableHead>Ime i prezime</TableHead>
                        <TableHead>Ime roditelja</TableHead>
                        <TableHead className="text-right">Napredak</TableHead>
                        <TableHead className="w-[200px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredStudents.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} className="h-24 text-center">
                            <p className="text-slate-500">
                              {searchQuery
                                ? `Nije pronađen nijedan učenik sa upitom "${searchQuery}"`
                                : "Nema učenika na ovom stepenu"}
                            </p>
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredStudents.map((student, index) => {
                          const studentProgress = calculateProgressPercentage(student.stepen as 1|2|3|4|5, student.progress as Record<string, boolean>);

                          return (
                            <TableRow key={student.id}>
                              <TableCell className="font-medium text-slate-500">{index + 1}</TableCell>
                              <TableCell className="font-semibold text-slate-900">
                                {student.firstName} {student.lastName}
                              </TableCell>
                              <TableCell className="text-slate-600">{student.parentName || "-"}</TableCell>
                              <TableCell className="text-right">
                                <Badge
                                  variant={studentProgress === 100 ? "default" : "secondary"}
                                  className={studentProgress === 100 ? "bg-green-600" : ""}
                                >
                                  {studentProgress}%
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Progress value={studentProgress} className="h-2" />
                              </TableCell>
                            </TableRow>
                          );
                        })
                      )}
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
                    <CardTitle>Dodaj novi plan/program</CardTitle>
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

                {/* Poruka o planovima */}
                <Card>
                  <CardHeader>
                    <CardTitle>Postojeći planovi i programi</CardTitle>
                    <CardDescription>
                      Lista svih kreiranih planova za {stepenName}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-center text-slate-500 py-8">
                      Još nema kreiranih planova za ovaj stepen.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}
