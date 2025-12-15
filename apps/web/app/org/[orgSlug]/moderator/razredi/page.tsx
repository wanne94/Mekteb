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
import { toast } from "sonner";
import { useLanguage } from "@/lib/contexts/LanguageContext";

export default function ModeratorRazrediPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { t } = useLanguage();
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);

  const { user, getOrganizationIdBySlug, isLoading: authLoading } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);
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
        toast.success(String(t("razrediPage.createSuccess")).replace("{name}", data.naziv));
      }
    } catch (error) {
      console.error("Greška prilikom kreiranja razreda:", error);
      toast.error(t("razrediPage.createError"));
    }
  };

  // Izračunaj statistike
  const totalStudents = React.useMemo(() => {
    return razredi.reduce((sum, r) => {
      const studentCount = r.razredStudents?.length || 0;
      return sum + studentCount;
    }, 0);
  }, [razredi]);

  // Subjects su uklonjeni, sada se koriste stepeni direktno
  const totalStepeni = React.useMemo(() => {
    const uniqueStepeni = new Set(razredi.map(r => r.stepen));
    return uniqueStepeni.size;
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
                {t("razrediPage.title")}
              </h1>
              <p className="text-slate-600">{t("razrediPage.subtitle")}</p>
            </div>
            <div className="flex gap-3">
              <Button onClick={() => setIsDialogOpen(true)} variant="default">
                {t("razrediPage.addNewClass")}
              </Button>
              <Button asChild variant="outline">
                <Link href={`/org/${orgSlug}/moderator`}>{t("razrediPage.back")}</Link>
              </Button>
            </div>
          </div>

          {/* Statistika */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>{t("razrediPage.stats.totalClasses")}</CardTitle>
                <CardDescription>{t("razrediPage.stats.inMekteb")}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-slate-900">{razredi.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>{t("razrediPage.stats.totalStudents")}</CardTitle>
                <CardDescription>{t("razrediPage.stats.allClasses")}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-blue-600">{totalStudents}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>{t("razrediPage.stats.levels")}</CardTitle>
                <CardDescription>{t("razrediPage.stats.differentLevels")}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-green-600">{totalStepeni}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>{t("razrediPage.stats.avgStudents")}</CardTitle>
                <CardDescription>{t("razrediPage.stats.perClass")}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-purple-600">{avgStudentsPerClass}</p>
              </CardContent>
            </Card>
          </div>

          {/* Grid razreda */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">{t("razrediPage.allClasses")}</h2>

            {razredi.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-slate-500 text-lg mb-4">{t("razrediPage.noClasses")}</p>
                  <Button onClick={() => setIsDialogOpen(true)}>
                    {t("razrediPage.addFirstClass")}
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {razredi.map((razred) => {
                  // Pronađi mualima
                  const mualim = mualims.find(m => m.id === razred.mualimId);
                  const studentCount = razred.razredStudents?.length || 0;

                  return (
                    <Card
                      key={razred.id}
                      className="hover:shadow-lg transition-shadow border-2 border-slate-100"
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg mb-1">
                              {razred.naziv} ({t("razrediPage.classLevel")} {razred.stepen})
                            </CardTitle>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {/* Mualim */}
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-500">{t("razrediPage.mualim")}</span>
                          <span className="font-semibold">
                            {mualim
                              ? `${mualim.firstName} ${mualim.lastName}`
                              : t("razrediPage.notAssigned")}
                          </span>
                        </div>

                        {/* Broj učenika */}
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-500">{t("razrediPage.students")}</span>
                          <Badge variant="secondary">{studentCount}</Badge>
                        </div>

                        {/* Stepen */}
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-500">{t("razrediPage.level")}</span>
                          <Badge variant="secondary">{razred.stepen}</Badge>
                        </div>

                        {/* Dugme */}
                        <Button asChild variant="outline" className="w-full">
                          <Link href={`/org/${orgSlug}/moderator/razredi/${razred.id}`}>
                            {t("razrediPage.manageClass")}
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
              <DialogTitle>{t("razrediPage.createDialog.title")}</DialogTitle>
              <DialogDescription>
                {t("razrediPage.createDialog.description")}
              </DialogDescription>
            </DialogHeader>
            <CreateClassForm
              onSubmit={handleCreateClass}
              onCancel={() => setIsDialogOpen(false)}
              organizationId={organizationId || undefined}
            />
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}
