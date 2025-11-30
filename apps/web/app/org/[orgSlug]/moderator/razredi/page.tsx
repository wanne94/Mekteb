"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { useRazredi } from "@/hooks/useRazredi";
import { useMualims } from "@/hooks/useMualims";
import { CreateClassForm, ClassFormData } from "@/components/forms/CreateClassForm";
import { Loader2 } from "lucide-react";

export default function ModeratorRazrediPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);

  const { user, organizationId, loading: authLoading } = useAuth();
  const { razredi, loading: razrediLoading, createRazred } = useRazredi({
    organizationId: organizationId || undefined
  });
  const { mualims } = useMualims({ organizationId: organizationId || undefined });

  const handleCreateClass = async (data: ClassFormData) => {
    if (!organizationId) return;

    try {
      const newRazred = await createRazred({
        organizationId,
        naziv: data.naziv,
        stepen: data.stepen,
        mualimId: data.mualimId ? `mualim_${data.mualimId}` : mualims[0]?.id || "",
      });

      if (newRazred) {
        setIsDialogOpen(false);
        alert(`Razred "${data.naziv}" je uspješno kreiran!`);
      }
    } catch (error) {
      console.error("Greška prilikom kreiranja razreda:", error);
      alert("Došlo je do greške prilikom kreiranja razreda. Molimo pokušajte ponovo.");
    }
  };

  // Izračunaj statistike
  const totalStudents = React.useMemo(() => {
    return razredi.reduce((sum, r) => {
      const studentCount = r.razredStudents?.length || 0;
      return sum + studentCount;
    }, 0);
  }, [razredi]);

  const totalSubjects = React.useMemo(() => {
    return razredi.reduce((sum, r) => {
      const subjectCount = r.razredSubjects?.length || 0;
      return sum + subjectCount;
    }, 0);
  }, [razredi]);

  const avgStudentsPerClass = React.useMemo(() => {
    if (razredi.length === 0) return 0;
    return Math.round(totalStudents / razredi.length);
  }, [razredi, totalStudents]);

  const isLoading = authLoading || razrediLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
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
                Svi Razredi
              </h1>
              <p className="text-slate-600">Pregled i upravljanje svim razredima u mektebu</p>
            </div>
            <div className="flex gap-3">
              <Button onClick={() => setIsDialogOpen(true)} variant="default">
                Dodaj novi razred
              </Button>
              <Button asChild variant="outline">
                <Link href={`/org/${orgSlug}/moderator`}>← Nazad</Link>
              </Button>
            </div>
          </div>

          {/* Statistika */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Ukupno razreda</CardTitle>
                <CardDescription>U mektebu</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-slate-900">{razredi.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Ukupno učenika</CardTitle>
                <CardDescription>Svi razredi</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-blue-600">{totalStudents}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Ukupno predmeta</CardTitle>
                <CardDescription>Svi predmeti</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-green-600">{totalSubjects}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Prosječno učenika</CardTitle>
                <CardDescription>Po razredu</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-purple-600">{avgStudentsPerClass}</p>
              </CardContent>
            </Card>
          </div>

          {/* Grid razreda */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Svi razredi</h2>

            {razredi.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-slate-500 text-lg mb-4">Nema razreda u sistemu</p>
                  <Button onClick={() => setIsDialogOpen(true)}>
                    Dodaj prvi razred
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {razredi.map((razred) => {
                  // Pronađi mualima
                  const mualim = mualims.find(m => m.id === razred.mualimId);
                  const studentCount = razred.razredStudents?.length || 0;
                  const subjectCount = razred.razredSubjects?.length || 0;

                  return (
                    <Card
                      key={razred.id}
                      className="hover:shadow-lg transition-shadow border-2 border-slate-100"
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg mb-1">
                              {razred.naziv} (Stepen {razred.stepen})
                            </CardTitle>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {/* Mualim */}
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-500">Mualim:</span>
                          <span className="font-semibold">
                            {mualim
                              ? `${mualim.firstName} ${mualim.lastName}`
                              : "Nije dodijeljen"}
                          </span>
                        </div>

                        {/* Broj učenika */}
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-500">Učenika:</span>
                          <Badge variant="secondary">{studentCount}</Badge>
                        </div>

                        {/* Broj predmeta */}
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-500">Predmeta:</span>
                          <Badge variant="secondary">{subjectCount}</Badge>
                        </div>

                        {/* Dugme */}
                        <Button asChild variant="outline" className="w-full">
                          <Link href={`/org/${orgSlug}/moderator/razredi/${razred.id}`}>
                            Upravljaj razredom →
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Dialog za kreiranje novog razreda */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Kreiraj novi razred</DialogTitle>
              <DialogDescription>
                Popunite formu sa podacima o novom razredu koji želite kreirati.
              </DialogDescription>
            </DialogHeader>
            <CreateClassForm
              onSubmit={handleCreateClass}
              onCancel={() => setIsDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}
