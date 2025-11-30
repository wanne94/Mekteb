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
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { useRazredi } from "@/hooks/useRazredi";
import { useStudents } from "@/hooks/useStudents";
import { useMualims } from "@/hooks/useMualims";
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
import { MoreHorizontal, Eye, Trash2, Loader2, Plus } from "lucide-react";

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

  const { user, organizationId, loading: authLoading } = useAuth();
  const { razredi, loading: razrediLoading, updateRazred, refresh: refreshRazredi } = useRazredi({
    organizationId: organizationId || undefined
  });
  const { students: allStudents, loading: studentsLoading } = useStudents({
    organizationId: organizationId || undefined
  });
  const { mualims, loading: mualimLoading } = useMualims({
    organizationId: organizationId || undefined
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
    // TODO: Implementirati API za dodavanje učenika u razred
    toast.info(`Dodavanje ${selectedStudentsToAdd.length} učenika će biti implementirano`);
    setIsAddStudentsDialogOpen(false);
    setSelectedStudentsToAdd([]);
  };

  const handleRemoveStudent = (studentId: string, studentName: string) => {
    setStudentToRemove({ id: studentId, name: studentName });
    setIsRemoveStudentDialogOpen(true);
  };

  const confirmRemoveStudent = async () => {
    if (!studentToRemove) return;

    // TODO: Implementirati API za uklanjanje učenika iz razreda
    toast.info(`Uklanjanje učenika ${studentToRemove.name} će biti implementirano`);
    setIsRemoveStudentDialogOpen(false);
    setStudentToRemove(null);
  };

  const isLoading = authLoading || razrediLoading || studentsLoading || mualimLoading;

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
          userName={user ? `${user.firstName} ${user.lastName}` : undefined}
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
        userName={user ? `${user.firstName} ${user.lastName}` : undefined}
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
                <CardTitle>Stepen</CardTitle>
                <CardDescription>Nivo</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-green-600">{razred.stepen}</p>
              </CardContent>
            </Card>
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
