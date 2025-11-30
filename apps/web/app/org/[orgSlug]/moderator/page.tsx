"use client"

import * as React from "react"
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EnrollStudentForm, StudentFormData } from "@/components/forms/EnrollStudentForm";
import { convertDateToISO } from "@/lib/utils/dateUtils";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/layout/Header";
import { NaredniTerminCard } from "@/components/shared/NaredniTerminCard";
import { useMualims } from "@/hooks/useMualims";
import { useStudents } from "@/hooks/useStudents";
import { useParents } from "@/hooks/useParents";
import { useRazredi } from "@/hooks/useRazredi";
import { stepenNames } from "@/lib/constants";
import { Loader2 } from "lucide-react";

export default function ModeratorPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const { user, organizationId, loading: authLoading } = useAuth();

  // Fetch data using hooks
  const { students, createStudent, loading: studentsLoading } = useStudents({
    organizationId: organizationId || undefined,
  });
  const { parents, loading: parentsLoading } = useParents({
    organizationId: organizationId || undefined,
  });
  const { razredi, loading: razrediLoading } = useRazredi({
    organizationId: organizationId || undefined,
  });
  const { mualims, loading: mualimLoading } = useMualims({
    organizationId: organizationId || undefined,
  });

  // Helper function to get students by stepen
  const getStudentsByStepen = React.useCallback((stepen: number) => {
    return students.filter(s => s.stepen === stepen);
  }, [students]);

  const handleEnrollStudent = async (data: StudentFormData) => {
    if (!organizationId) return;

    // Konvertuj datum iz dd.mm.yyyy u ISO format
    const isoDateOfBirth = convertDateToISO(data.dateOfBirth)

    try {
      // Kreiraj učenika preko API
      const newStudent = await createStudent({
        organizationId,
        firstName: data.firstName,
        lastName: data.lastName,
        parentName: data.parentName,
        dateOfBirth: isoDateOfBirth,
        city: data.city,
        phone: data.parentPhone,
        stepen: 1, // Default stepen
        progress: {},
      });

      if (newStudent) {
        // Zatvorit će se dialog
        setIsDialogOpen(false)

        // Obavijesti korisnika
        alert(`Dijete ${data.firstName} ${data.lastName} je uspješno upisano u mekteb!\n\nID: ${newStudent.id}`)
      }
    } catch (error) {
      console.error("Greška prilikom upisa djeteta:", error)
      alert("Došlo je do greške prilikom upisa djeteta. Molimo pokušajte ponovo.")
    }
  }

  const isLoading = authLoading || studentsLoading || parentsLoading || razrediLoading || mualimLoading;

  // Loading state
  if (isLoading) {
    return (
      <>
        <Header
          role="moderator"
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4 text-blue-600" />
            <p className="text-slate-600">Učitavanje...</p>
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
          {/* Page Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                Moderator Panel
              </h1>
              <p className="text-slate-600">Pregled svih učenika i statističkih podataka</p>
            </div>
            <Button onClick={() => setIsDialogOpen(true)} variant="default">
              Upiši novo dijete
            </Button>
          </div>

          {/* Naredni termin - statistika odsustva za cijeli mekteb */}
          {organizationId && (
            <NaredniTerminCard organizationId={organizationId} />
          )}

        {/* SEKCIJA: BRZI LINKOVI - ADMIN FUNKCIONALNOSTI */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Moderatorske funkcije</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Upravljanje predmetima */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-blue-100">
              <Link href={`/org/${orgSlug}/moderator/predmeti`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-3xl">📚</span>
                      Upravljaj predmetima
                    </CardTitle>
                  </div>
                  <CardDescription>Dodavanje, uređivanje i brisanje predmeta</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Ukupno predmeta:</span>
                      <Badge variant="secondary">{subjects.length}</Badge>
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      Otvori →
                    </Button>
                  </div>
                </CardContent>
              </Link>
            </Card>

            {/* Svi razredi */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-green-100">
              <Link href={`/org/${orgSlug}/moderator/razredi`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-3xl">🏫</span>
                      Svi razredi
                    </CardTitle>
                  </div>
                  <CardDescription>Upravljanje svim razredima u mektebu</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Ukupno razreda:</span>
                      <Badge variant="secondary">{razredi.length}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Ukupno učenika:</span>
                      <Badge variant="secondary">
                        {razredi.reduce((sum, r) => sum + (r.razredStudents?.length || 0), 0)}
                      </Badge>
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      Otvori →
                    </Button>
                  </div>
                </CardContent>
              </Link>
            </Card>

            {/* Upiši novo dijete */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-purple-100">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-3xl">➕</span>
                    Upiši novo dijete
                  </CardTitle>
                </div>
                <CardDescription>Dodavanje novog učenika u mekteb</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm text-slate-600">
                    Upisivanje novog djeteta u mekteb sa podacima roditelja
                  </p>
                  <Button variant="outline" className="w-full mt-4" onClick={() => setIsDialogOpen(true)}>
                    Upiši dijete →
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Roditeljstvo */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-pink-100">
              <Link href={`/org/${orgSlug}/moderator/roditeljstvo`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-3xl">👨‍👩‍👧‍👦</span>
                      Roditeljstvo
                    </CardTitle>
                  </div>
                  <CardDescription>Upravljanje vezama roditelj-dijete</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Ukupno roditelja:</span>
                      <Badge variant="secondary">{parents.length}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Ukupno djece:</span>
                      <Badge variant="secondary">{students.length}</Badge>
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      Otvori →
                    </Button>
                  </div>
                </CardContent>
              </Link>
            </Card>
          </div>
        </div>

        {/* SEKCIJA 2: UČENICI PO STEPENIMA */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Učenici po stepenima</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5].map((stepen) => {
              const stepenStudents = getStudentsByStepen(stepen);
              return (
                <Card key={stepen}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{stepenNames[stepen as keyof typeof stepenNames]}</CardTitle>
                      <Badge variant="secondary">{stepenStudents.length} učenika</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="outline" className="w-full">
                      <Link href={`/org/${orgSlug}/moderator/stepen/${stepen}`}>
                        Vidi sve učenike →
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* SEKCIJA 3: MUALIMI */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Mualimi</h2>
            <Button variant="default" size="sm">
              ➕ Dodaj mualima
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mualims.map((mualim) => {
              // Izvuci jedinstvene stepene iz učenika
              const uniqueStepeni = mualim.students
                ? [...new Set(mualim.students.map(s => s.stepen))].sort()
                : [];

              return (
                <Card key={mualim.id}>
                  <CardHeader>
                    <CardTitle>
                      {mualim.firstName} {mualim.lastName}
                    </CardTitle>
                    <CardDescription>
                      {mualim.students?.length || 0} učenika
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="text-sm">
                      <p className="text-slate-500">Email:</p>
                      <p className="font-medium">{mualim.email}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-slate-500">Telefon:</p>
                      <p className="font-medium">{mualim.phone || '-'}</p>
                    </div>
                    {uniqueStepeni.length > 0 && (
                      <div className="text-sm">
                        <p className="text-slate-500">Stepeni:</p>
                        <div className="flex gap-2 mt-1">
                          {uniqueStepeni.map((stepen) => (
                            <Badge key={stepen} variant="outline">
                              {["I", "II", "III", "IV", "V"][stepen - 1]}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    <Link href={`/org/${orgSlug}/moderator/korisnik/mualim/${mualim.id}`}>
                      <Button variant="outline" size="sm" className="w-full mt-4">
                        Vidi detalje
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

      </div>

      {/* Dialog za upis novog djeteta */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Upiši novo dijete u mekteb</DialogTitle>
            <DialogDescription>
              Popunite formu sa osnovnim podacima o djetetu i kontakt informacijama roditelja.
            </DialogDescription>
          </DialogHeader>
          <EnrollStudentForm
            onSubmit={handleEnrollStudent}
            onCancel={() => setIsDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
      </div>
    </>
  );
}
