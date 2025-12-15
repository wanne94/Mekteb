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
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { toast } from "sonner";
import { useLanguage } from "@/lib/contexts/LanguageContext";

export default function ModeratorPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { t } = useLanguage();
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const [isMualimDialogOpen, setIsMualimDialogOpen] = React.useState(false)
  const { user, getOrganizationIdBySlug, isLoading: authLoading } = useAuth();

  // Dobij organizationId iz slug-a
  const organizationId = getOrganizationIdBySlug(orgSlug);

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
  const { mualims, loading: mualimLoading, registerMualim } = useMualims({
    organizationId: organizationId || undefined,
  });

  // State za formu novog mualima
  const [mualimForm, setMualimForm] = React.useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
  });
  const [mualimFormLoading, setMualimFormLoading] = React.useState(false);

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
        toast.success(String(t("moderatorPage.enrollSuccess")).replace("{name}", `${data.firstName} ${data.lastName}`))
      }
    } catch (error) {
      console.error("Greška prilikom upisa djeteta:", error)
      toast.error(t("moderatorPage.enrollError"))
    }
  }

  // Handler za registraciju mualima
  const handleRegisterMualim = async () => {
    if (!organizationId) return;

    // Validacija
    if (!mualimForm.firstName || !mualimForm.lastName || !mualimForm.email || !mualimForm.password) {
      toast.error(t("moderatorPage.mualimValidation.fillRequired"));
      return;
    }

    if (mualimForm.password.length < 6) {
      toast.error(t("moderatorPage.mualimValidation.passwordMinLength"));
      return;
    }

    setMualimFormLoading(true);
    try {
      await registerMualim({
        organizationId,
        firstName: mualimForm.firstName,
        lastName: mualimForm.lastName,
        email: mualimForm.email,
        password: mualimForm.password,
        phone: mualimForm.phone || undefined,
      });

      toast.success(String(t("moderatorPage.mualimSuccess")).replace("{name}", `${mualimForm.firstName} ${mualimForm.lastName}`));
      setIsMualimDialogOpen(false);
      // Reset forme
      setMualimForm({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        phone: "",
      });
    } catch (error) {
      console.error("Greška prilikom kreiranja mualima:", error);
      toast.error(error instanceof Error ? error.message : t("moderatorPage.mualimError"));
    } finally {
      setMualimFormLoading(false);
    }
  };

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
            <p className="text-slate-600">{t("classDetails.loading")}</p>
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
          {/* Page Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                {t("moderatorPage.title")}
              </h1>
              <p className="text-slate-600">{t("moderatorPage.subtitle")}</p>
            </div>
            <Button onClick={() => setIsDialogOpen(true)} variant="default">
              {t("moderatorPage.enrollNewChild")}
            </Button>
          </div>

          {/* Naredni termin - statistika odsustva za cijeli mekteb */}
          {organizationId && (
            <NaredniTerminCard organizationId={organizationId} />
          )}

        {/* SEKCIJA: BRZI LINKOVI - ADMIN FUNKCIONALNOSTI */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">{t("moderatorPage.moderatorFunctions")}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Svi razredi */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-green-100">
              <Link href={`/org/${orgSlug}/moderator/razredi`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-3xl">🏫</span>
                      {t("moderatorPage.allClasses.title")}
                    </CardTitle>
                  </div>
                  <CardDescription>{t("moderatorPage.allClasses.description")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">{t("moderatorPage.allClasses.totalClasses")}</span>
                      <Badge variant="secondary">{razredi.length}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">{t("moderatorPage.allClasses.totalStudents")}</span>
                      <Badge variant="secondary">
                        {razredi.reduce((sum, r) => sum + (r.razredStudents?.length || 0), 0)}
                      </Badge>
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      {t("moderatorPage.openButton")}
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
                    {t("moderatorPage.enrollChild.title")}
                  </CardTitle>
                </div>
                <CardDescription>{t("moderatorPage.enrollChild.description")}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm text-slate-600">
                    {t("moderatorPage.enrollChild.info")}
                  </p>
                  <Button variant="outline" className="w-full mt-4" onClick={() => setIsDialogOpen(true)}>
                    {t("moderatorPage.enrollChild.button")}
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
                      {t("moderatorPage.parenting.title")}
                    </CardTitle>
                  </div>
                  <CardDescription>{t("moderatorPage.parenting.description")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">{t("moderatorPage.parenting.totalParents")}</span>
                      <Badge variant="secondary">{parents.length}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">{t("moderatorPage.parenting.totalChildren")}</span>
                      <Badge variant="secondary">{students.length}</Badge>
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      {t("moderatorPage.openButton")}
                    </Button>
                  </div>
                </CardContent>
              </Link>
            </Card>

            {/* Izvještaji */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-amber-100">
              <Link href={`/org/${orgSlug}/moderator/izvjestaji`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-3xl">📊</span>
                      {t("moderatorPage.reports.title")}
                    </CardTitle>
                  </div>
                  <CardDescription>{t("moderatorPage.reports.description")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-slate-600">
                      {t("moderatorPage.reports.info")}
                    </p>
                    <Button variant="outline" className="w-full mt-4">
                      {t("moderatorPage.openButton")}
                    </Button>
                  </div>
                </CardContent>
              </Link>
            </Card>

            {/* Praznici */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-teal-100">
              <Link href={`/org/${orgSlug}/moderator/praznici`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-3xl">🌙</span>
                      {t("moderatorPage.holidays.title")}
                    </CardTitle>
                  </div>
                  <CardDescription>{t("moderatorPage.holidays.description")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-slate-600">
                      {t("moderatorPage.holidays.info")}
                    </p>
                    <Button variant="outline" className="w-full mt-4">
                      {t("moderatorPage.openButton")}
                    </Button>
                  </div>
                </CardContent>
              </Link>
            </Card>

            {/* Nesvrstani ucenici */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-orange-100">
              <Link href={`/org/${orgSlug}/moderator/nesvrstani`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-3xl">👥</span>
                      {t("moderatorPage.unassigned.title")}
                    </CardTitle>
                  </div>
                  <CardDescription>{t("moderatorPage.unassigned.description")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-slate-600">
                      {t("moderatorPage.unassigned.info")}
                    </p>
                    <Button variant="outline" className="w-full mt-4">
                      {t("moderatorPage.openButton")}
                    </Button>
                  </div>
                </CardContent>
              </Link>
            </Card>

            {/* Alumni - Zavrseni ucenici */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-indigo-100">
              <Link href={`/org/${orgSlug}/moderator/alumni`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-3xl">🎓</span>
                      {t("moderatorPage.alumni.title")}
                    </CardTitle>
                  </div>
                  <CardDescription>{t("moderatorPage.alumni.description")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-slate-600">
                      {t("moderatorPage.alumni.info")}
                    </p>
                    <Button variant="outline" className="w-full mt-4">
                      {t("moderatorPage.openButton")}
                    </Button>
                  </div>
                </CardContent>
              </Link>
            </Card>
          </div>
        </div>

        {/* SEKCIJA 2: UČENICI PO STEPENIMA */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">{t("moderatorPage.studentsByLevel")}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5].map((stepen) => {
              const stepenStudents = getStudentsByStepen(stepen);
              return (
                <Card key={stepen}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{stepenNames[stepen as keyof typeof stepenNames]}</CardTitle>
                      <Badge variant="secondary">{stepenStudents.length} {t("moderatorPage.students")}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="outline" className="w-full">
                      <Link href={`/org/${orgSlug}/moderator/stepen/${stepen}`}>
                        {t("moderatorPage.viewAllStudents")}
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
            <h2 className="text-2xl font-bold text-slate-900">{t("moderatorPage.mualims")}</h2>
            <Button variant="default" size="sm" onClick={() => setIsMualimDialogOpen(true)}>
              {t("moderatorPage.addMualim")}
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
                      {mualim.students?.length || 0} {t("moderatorPage.students")}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="text-sm">
                      <p className="text-slate-500">{t("moderatorPage.email")}</p>
                      <p className="font-medium">{mualim.email}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-slate-500">{t("moderatorPage.phone")}</p>
                      <p className="font-medium">{mualim.phone || '-'}</p>
                    </div>
                    {uniqueStepeni.length > 0 && (
                      <div className="text-sm">
                        <p className="text-slate-500">{t("moderatorPage.levels")}</p>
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
                        {t("moderatorPage.viewDetails")}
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
            <DialogTitle>{t("moderatorPage.enrollDialog.title")}</DialogTitle>
            <DialogDescription>
              {t("moderatorPage.enrollDialog.description")}
            </DialogDescription>
          </DialogHeader>
          <EnrollStudentForm
            onSubmit={handleEnrollStudent}
            onCancel={() => setIsDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Dialog za dodavanje novog mualima */}
      <Dialog open={isMualimDialogOpen} onOpenChange={setIsMualimDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{t("moderatorPage.mualimDialog.title")}</DialogTitle>
            <DialogDescription>
              {t("moderatorPage.mualimDialog.description")}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="mualim-firstName">{t("moderatorPage.mualimDialog.firstName")}</Label>
                <Input
                  id="mualim-firstName"
                  value={mualimForm.firstName}
                  onChange={(e) => setMualimForm(prev => ({ ...prev, firstName: e.target.value }))}
                  placeholder={String(t("moderatorPage.mualimDialog.firstNamePlaceholder"))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mualim-lastName">{t("moderatorPage.mualimDialog.lastName")}</Label>
                <Input
                  id="mualim-lastName"
                  value={mualimForm.lastName}
                  onChange={(e) => setMualimForm(prev => ({ ...prev, lastName: e.target.value }))}
                  placeholder={String(t("moderatorPage.mualimDialog.lastNamePlaceholder"))}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="mualim-email">{t("moderatorPage.mualimDialog.email")}</Label>
              <Input
                id="mualim-email"
                type="email"
                value={mualimForm.email}
                onChange={(e) => setMualimForm(prev => ({ ...prev, email: e.target.value }))}
                placeholder={String(t("moderatorPage.mualimDialog.emailPlaceholder"))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mualim-password">{t("moderatorPage.mualimDialog.password")}</Label>
              <Input
                id="mualim-password"
                type="password"
                value={mualimForm.password}
                onChange={(e) => setMualimForm(prev => ({ ...prev, password: e.target.value }))}
                placeholder={String(t("moderatorPage.mualimDialog.passwordPlaceholder"))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mualim-phone">{t("moderatorPage.mualimDialog.phone")}</Label>
              <Input
                id="mualim-phone"
                type="tel"
                value={mualimForm.phone}
                onChange={(e) => setMualimForm(prev => ({ ...prev, phone: e.target.value }))}
                placeholder={String(t("moderatorPage.mualimDialog.phonePlaceholder"))}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsMualimDialogOpen(false)} disabled={mualimFormLoading}>
              {t("moderatorPage.mualimDialog.cancel")}
            </Button>
            <Button onClick={handleRegisterMualim} disabled={mualimFormLoading}>
              {mualimFormLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t("moderatorPage.mualimDialog.creating")}
                </>
              ) : (
                t("moderatorPage.mualimDialog.create")
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      </div>
    </>
  );
}
