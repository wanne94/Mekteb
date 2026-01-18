"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { useStudents, type Student } from "@/hooks/useStudents";
import { EditStudentDialog } from "@/components/shared/EditStudentDialog";
import { ChangeClassDialog } from "@/components/shared/ChangeClassDialog";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { getStepenLabel, STEPEN_NAMES_DETAILED } from "@/lib/constants";
import { calculateProgressPercentage } from "@/lib/utils/progress";
import { Search, MoreHorizontal, Eye, Pencil, ArrowRightLeft, Trash2 } from "lucide-react";

export default function StepenPage({ params: paramsPromise }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(paramsPromise);
  const params = useParams();
  const stepenId = parseInt((params?.id as string) ?? '0');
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
    fetchStudents,
    deleteStudent
  } = useStudents({
    organizationId: organizationId || undefined,
    autoFetch: !!organizationId,
  });

  // Dialog states
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [changeClassDialogOpen, setChangeClassDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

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
          role="moderator"
          userName={user?.name || undefined}
          userEmail={user?.email || undefined}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-center text-slate-600">Nevazeci stepen</p>
                <div className="mt-4 text-center">
                  <Button asChild>
                    <Link href={`/org/${orgSlug}/moderator`}>Nazad na Admin Panel</Link>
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

  // Handlers
  const handleEdit = (student: Student) => {
    setSelectedStudent(student);
    setEditDialogOpen(true);
  };

  const handleChangeClass = (student: Student) => {
    setSelectedStudent(student);
    setChangeClassDialogOpen(true);
  };

  const handleDeleteClick = (student: Student) => {
    setSelectedStudent(student);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedStudent) return;

    setDeleteLoading(true);
    try {
      await deleteStudent(selectedStudent.id);
      toast.success("Ucenik obrisan!", {
        description: `${selectedStudent.firstName} ${selectedStudent.lastName}`,
      });
      setDeleteDialogOpen(false);
      setSelectedStudent(null);
    } catch {
      toast.error("Greska pri brisanju ucenika", {
        description: "Molimo pokusajte ponovo",
      });
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleSuccess = () => {
    fetchStudents();
  };

  // Loading state
  if (loading || !organizationId) {
    return (
      <>
        <Header
          role="moderator"
          userName={user?.name || undefined}
          userEmail={user?.email || undefined}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Ucitavanje...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        role="moderator"
        userName={user?.name || undefined}
        userEmail={user?.email || undefined}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                {stepenName}
              </h1>
              <p className="text-slate-600">Lista svih ucenika na ovom stepenu</p>
            </div>
            <Button asChild variant="outline">
              <Link href={`/org/${orgSlug}/moderator`}>Nazad</Link>
            </Button>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                type="text"
                placeholder="Pretrazi ucenike po imenu, prezimenu ili imenu roditelja..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            {searchQuery && (
              <p className="text-sm text-slate-600 mt-2">
                Pronadeno {filteredStudents.length} od {studentsByStepen.length} ucenika
              </p>
            )}
          </div>

          {/* Statistike */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Ukupno ucenika</CardTitle>
                <CardDescription>Na ovom stepenu</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-slate-900">{studentsByStepen.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Prosjecan napredak</CardTitle>
                <CardDescription>Svi ucenici</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-blue-600">{avgProgress}%</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Zavrseno</CardTitle>
                <CardDescription>Ucenici sa 100% napretka</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-green-600">{completedCount}</p>
              </CardContent>
            </Card>
          </div>

          {/* Tabela ucenika */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Lista ucenika</CardTitle>
                  <CardDescription>Svi ucenici na {getStepenLabel(stepenId)}</CardDescription>
                </div>
                <Badge variant="secondary">{filteredStudents.length} ucenika</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[60px]">#</TableHead>
                    <TableHead>Ime i prezime</TableHead>
                    <TableHead>Ime roditelja</TableHead>
                    <TableHead>Grad</TableHead>
                    <TableHead className="text-right">Napredak</TableHead>
                    <TableHead className="w-[200px]"></TableHead>
                    <TableHead className="w-[80px]">Akcije</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="h-24 text-center">
                        <p className="text-slate-500">
                          {searchQuery
                            ? `Nije pronaden nijedan ucenik sa upitom "${searchQuery}"`
                            : "Nema ucenika na ovom stepenu"}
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
                            <Link
                              href={`/org/${orgSlug}/moderator/korisnik/ucenik/${student.id}`}
                              className="hover:text-blue-600 hover:underline"
                            >
                              {student.firstName} {student.lastName}
                            </Link>
                          </TableCell>
                          <TableCell className="text-slate-600">
                            {student.parentName || "-"}
                          </TableCell>
                          <TableCell className="text-slate-600">
                            {student.city || "-"}
                          </TableCell>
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
                                <DropdownMenuItem onClick={() => handleEdit(student)}>
                                  <Pencil className="mr-2 h-4 w-4" />
                                  Uredi podatke
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleChangeClass(student)}>
                                  <ArrowRightLeft className="mr-2 h-4 w-4" />
                                  Premjesti u razred
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={() => handleDeleteClick(student)}
                                  className="text-red-600 focus:text-red-600"
                                >
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Obrisi ucenika
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Dialogs */}
      <EditStudentDialog
        student={selectedStudent}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        onSuccess={handleSuccess}
        organizationId={organizationId}
      />

      <ChangeClassDialog
        student={selectedStudent}
        open={changeClassDialogOpen}
        onOpenChange={setChangeClassDialogOpen}
        onSuccess={handleSuccess}
        organizationId={organizationId}
      />

      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Obrisi ucenika"
        description={`Da li ste sigurni da zelite obrisati ucenika ${selectedStudent?.firstName} ${selectedStudent?.lastName}? Ova akcija se ne moze ponistiti.`}
        confirmText="Obrisi"
        cancelText="Otkazi"
        variant="destructive"
        onConfirm={handleDeleteConfirm}
        isLoading={deleteLoading}
      />
    </>
  );
}
