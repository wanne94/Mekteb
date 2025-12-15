"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { useRazredi } from "@/hooks/useRazredi";
import { useStudents } from "@/hooks/useStudents";
import { useMualims } from "@/hooks/useMualims";
import { useLessons } from "@/hooks/useLessons";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, Eye, Trash2, Loader2, Plus, FileText } from "lucide-react";
import { LessonMaterialViewer } from "@/components/shared/LessonMaterialViewer";
import { AddMaterialDialog } from "@/components/dialogs/AddMaterialDialog";
import { apiClient } from "@/lib/api/client";

interface PageProps {
  params: Promise<{
    orgSlug: string;
    id: string;
  }>;
}

const stepenNames: Record<number, string> = {
  1: "I stepen",
  2: "II stepen",
  3: "III stepen",
  4: "IV stepen",
  5: "V stepen",
};

export default function RazredDetailsPage({ params }: PageProps) {
  const { orgSlug, id: razredId } = React.use(params);

  const { user, getOrganizationIdBySlug, isLoading: authLoading } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);
  const { razredi, loading: razrediLoading, updateRazred, fetchRazredi: refreshRazredi } = useRazredi({
    organizationId: organizationId || undefined
  });
  const { students: allStudents, loading: studentsLoading } = useStudents({
    organizationId: organizationId || undefined
  });
  const { mualims, loading: mualimLoading } = useMualims({
    organizationId: organizationId || undefined
  });
  const { lessons, loading: lessonsLoading } = useLessons({
    autoFetch: true
  });

  // State za dialoge
  const [isEditRazredDialogOpen, setIsEditRazredDialogOpen] = useState(false);
  const [isAddStudentsDialogOpen, setIsAddStudentsDialogOpen] = useState(false);
  const [isRemoveStudentDialogOpen, setIsRemoveStudentDialogOpen] = useState(false);

  // State za forme
  const [razredNaziv, setRazredNaziv] = useState("");
  const [razredStepen, setRazredStepen] = useState("1");
  const [razredMualimId, setRazredMualimId] = useState("");
  const [selectedStudentsToAdd, setSelectedStudentsToAdd] = useState<string[]>([]);
  const [studentToRemove, setStudentToRemove] = useState<{ id: string; name: string } | null>(null);

  // State za materijale
  const [selectedLessonForView, setSelectedLessonForView] = useState<{ id: string; title: string } | null>(null);
  const [selectedLessonForAdd, setSelectedLessonForAdd] = useState<{ id: string; title: string } | null>(null);
  const [lessonMaterialCounts, setLessonMaterialCounts] = useState<Record<string, number>>({});

  // State za tab navigaciju
  const [activeTab, setActiveTab] = useState("students");

  // Pronađi razred
  const razred = useMemo(() => {
    return razredi.find(r => r.id === razredId);
  }, [razredi, razredId]);

  // Učenici u razredu
  const razredStudents = useMemo(() => {
    if (!razred?.razredStudents) return [];
    const studentIds = razred.razredStudents.map((rs: { studentId: string }) => rs.studentId);
    return allStudents.filter(s => studentIds.includes(s.id));
  }, [razred, allStudents]);

  // Nesvrstani učenici (bez razreda)
  const unassignedStudents = useMemo(() => {
    const assignedIds = new Set<string>();
    razredi.forEach(r => {
      r.razredStudents?.forEach((rs: { studentId: string }) => {
        assignedIds.add(rs.studentId);
      });
    });
    return allStudents.filter(s => !assignedIds.has(s.id));
  }, [allStudents, razredi]);

  // Mualim razreda
  const mualim = useMemo(() => {
    return mualims.find(m => m.id === razred?.mualimId);
  }, [mualims, razred]);

  // Initialize form when razred loads
  React.useEffect(() => {
    if (razred) {
      setRazredNaziv(razred.naziv);
      setRazredStepen(razred.stepen.toString());
      setRazredMualimId(razred.mualimId);
    }
  }, [razred]);

  // Funkcije za razred
  const handleUpdateRazred = async () => {
    if (!razred) return;

    const success = await updateRazred(razred.id, {
      naziv: razredNaziv,
      stepen: parseInt(razredStepen),
      mualimId: razredMualimId,
    });

    if (success) {
      toast.success("Razred uspješno ažuriran!");
      setIsEditRazredDialogOpen(false);
      refreshRazredi();
    } else {
      toast.error("Greška pri ažuriranju razreda!");
    }
  };

  // Dodaj učenike
  const handleToggleStudentSelection = (studentId: string) => {
    setSelectedStudentsToAdd((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId)
        : [...prev, studentId]
    );
  };

  const handleAddStudents = async () => {
    try {
      const response = await fetch(
        `/api/razredi/${razredId}/students?organizationId=${organizationId}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ studentIds: selectedStudentsToAdd }),
        }
      );

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Greška pri dodavanju učenika');
      }

      const result = await response.json();
      toast.success(result.message || `Uspješno dodano ${selectedStudentsToAdd.length} učenika`);
      setIsAddStudentsDialogOpen(false);
      setSelectedStudentsToAdd([]);
      refreshRazredi();
    } catch (error) {
      console.error("Greška pri dodavanju učenika:", error);
      toast.error(error instanceof Error ? error.message : "Došlo je do greške pri dodavanju učenika");
    }
  };

  const handleRemoveStudent = (studentId: string, studentName: string) => {
    setStudentToRemove({ id: studentId, name: studentName });
    setIsRemoveStudentDialogOpen(true);
  };

  const confirmRemoveStudent = async () => {
    if (!studentToRemove) return;

    try {
      const response = await fetch(
        `/api/razredi/${razredId}/students?organizationId=${organizationId}&studentId=${studentToRemove.id}`,
        {
          method: 'DELETE',
        }
      );

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Greška pri uklanjanju učenika');
      }

      toast.success(`Učenik ${studentToRemove.name} uspješno uklonjen iz razreda`);
      setIsRemoveStudentDialogOpen(false);
      setStudentToRemove(null);
      refreshRazredi();
    } catch (error) {
      console.error("Greška pri uklanjanju učenika:", error);
      toast.error(error instanceof Error ? error.message : "Došlo je do greške pri uklanjanju učenika");
    }
  };

  const isLoading = authLoading || razrediLoading || studentsLoading || mualimLoading || lessonsLoading;

  // Lekcije za stepen ovog razreda
  const razredLessons = useMemo(() => {
    if (!razred) return [];
    return lessons.filter(l => l.stepen === razred.stepen);
  }, [lessons, razred]);

  // Funkcija za dohvaćanje broja materijala za lekciju
  const fetchMaterialCount = async (lessonId: string) => {
    try {
      const response = await apiClient.get<{ materials: unknown[] }>(
        `/lessons/${lessonId}/materials?organizationId=${organizationId}`
      );
      setLessonMaterialCounts(prev => ({
        ...prev,
        [lessonId]: response.materials.length
      }));
    } catch {
      // Ignore error, default to 0
    }
  };

  // Dohvati broj materijala za sve lekcije razreda
  React.useEffect(() => {
    if (razred && razredLessons.length > 0 && organizationId) {
      razredLessons.forEach(lesson => {
        fetchMaterialCount(lesson.id);
      });
    }
  }, [razred, razredLessons, organizationId]);

  // Handler nakon dodavanja materijala
  const handleMaterialAdded = (lessonId: string) => {
    fetchMaterialCount(lessonId);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!razred) {
    return (
      <>
        <Header
          role="moderator"
          userName={user?.name}
          userEmail={user?.email}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-center text-slate-600">Razred nije pronađen</p>
                <div className="text-center mt-4">
                  <Button asChild>
                    <Link href={`/org/${orgSlug}/moderator/razredi`}>← Nazad na razrede</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        role="moderator"
        userName={user?.name}
        userEmail={user?.email}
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
                {razredStudents.length} učenika • Mualim: {mualim ? `${mualim.firstName} ${mualim.lastName}` : "Nije dodijeljen"}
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
                <p className="text-4xl font-bold text-slate-900">{razredStudents.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Lekcije</CardTitle>
                <CardDescription>Za {razred.stepen}. stepen</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-blue-600">{razredLessons.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Stepen</CardTitle>
                <CardDescription>Nivo</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-green-600">{razred.stepen}</p>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="students">Učenici ({razredStudents.length})</TabsTrigger>
              <TabsTrigger value="lessons">Lekcije ({razredLessons.length})</TabsTrigger>
            </TabsList>

            {/* TAB: Učenici */}
            <TabsContent value="students">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Učenici u razredu</CardTitle>
                      <CardDescription>Lista svih učenika</CardDescription>
                    </div>
                    <Button onClick={() => setIsAddStudentsDialogOpen(true)}>
                      <Plus className="w-4 h-4 mr-2" />
                      Dodaj učenike
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {razredStudents.length === 0 ? (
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
                          <TableHead className="w-[100px]">Akcije</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {razredStudents.map((student, index) => (
                          <TableRow key={student.id}>
                            <TableCell className="font-medium text-slate-500">
                              {index + 1}
                            </TableCell>
                            <TableCell className="font-semibold text-slate-900">
                              {student.firstName} {student.lastName}
                            </TableCell>
                            <TableCell className="text-slate-600">{student.parentName || "N/A"}</TableCell>
                            <TableCell className="text-slate-600">{student.city || "N/A"}</TableCell>
                            <TableCell>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem asChild>
                                    <Link href={`/org/${orgSlug}/moderator/korisnik/ucenik/${student.id}`}>
                                      <Eye className="mr-2 h-4 w-4" />
                                      Pogledaj profil
                                    </Link>
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem
                                    onClick={() =>
                                      handleRemoveStudent(
                                        student.id,
                                        `${student.firstName} ${student.lastName}`
                                      )
                                    }
                                    className="text-red-600 focus:text-red-600"
                                  >
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Ukloni iz razreda
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* TAB: Lekcije */}
            <TabsContent value="lessons">
              <Card>
                <CardHeader>
                  <CardTitle>Lekcije za {razred.stepen}. stepen</CardTitle>
                  <CardDescription>Sve lekcije koje učenici ovog razreda trebaju savladati</CardDescription>
                </CardHeader>
                <CardContent>
                  {razredLessons.length === 0 ? (
                    <div className="text-center py-12">
                      <p className="text-slate-500">Nema lekcija za ovaj stepen</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {razredLessons.map((lesson, index) => {
                        const materialCount = lessonMaterialCounts[lesson.id] || 0;
                        return (
                          <div
                            key={lesson.id}
                            className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border hover:bg-slate-100 transition-colors"
                          >
                            <div className="flex items-center gap-4">
                              <span className="text-slate-400 font-medium w-8">{index + 1}.</span>
                              <div className="flex items-center gap-3">
                                <p className="font-medium text-slate-900">{lesson.title}</p>
                                {materialCount > 0 && (
                                  <Badge variant="secondary" className="text-xs">
                                    <FileText className="w-3 h-3 mr-1" />
                                    {materialCount}
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {materialCount > 0 && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setSelectedLessonForView({ id: lesson.id, title: lesson.title })}
                                >
                                  <Eye className="w-4 h-4 mr-1" />
                                  Pregledaj
                                </Button>
                              )}
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setSelectedLessonForAdd({ id: lesson.id, title: lesson.title })}
                              >
                                <Plus className="w-4 h-4 mr-1" />
                                Dodaj materijal
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Material Viewer Dialog */}
              {selectedLessonForView && organizationId && (
                <LessonMaterialViewer
                  lessonId={selectedLessonForView.id}
                  lessonTitle={selectedLessonForView.title}
                  isOpen={!!selectedLessonForView}
                  onClose={() => setSelectedLessonForView(null)}
                  organizationId={organizationId}
                  canAddMaterial={true}
                  uploadedBy={user?.id || ''}
                />
              )}

              {/* Add Material Dialog */}
              {selectedLessonForAdd && organizationId && user && (
                <AddMaterialDialog
                  open={!!selectedLessonForAdd}
                  onOpenChange={(open) => !open && setSelectedLessonForAdd(null)}
                  lessonId={selectedLessonForAdd.id}
                  lessonTitle={selectedLessonForAdd.title}
                  organizationId={organizationId}
                  uploadedBy={user.id}
                  onSuccess={() => {
                    handleMaterialAdded(selectedLessonForAdd.id);
                    setSelectedLessonForAdd(null);
                  }}
                />
              )}
            </TabsContent>
          </Tabs>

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
                      {[1, 2, 3, 4, 5].map(s => (
                        <SelectItem key={s} value={s.toString()}>
                          {stepenNames[s]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="razred-mualim">Mualim</Label>
                  <Select value={razredMualimId} onValueChange={setRazredMualimId}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {mualims.map((m) => (
                        <SelectItem key={m.id} value={m.id}>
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
                            {stepenNames[student.stepen]} • {student.city || "N/A"}
                          </p>
                        </label>
                      </div>
                      <Badge variant="outline">
                        {stepenNames[student.stepen]}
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
