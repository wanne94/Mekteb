"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import {
  Loader2,
  GraduationCap,
  Download,
  Search,
  Calendar,
  User,
} from "lucide-react";
import { useLanguage } from "@/lib/contexts/LanguageContext";
import { toast } from "sonner";

interface CompletedStep {
  stepen: number;
  stepenName?: string;
  mualimName: string;
  completedAt: string;
}

interface Alumni {
  id: string;
  firstName: string;
  lastName: string;
  parentName?: string | null;
  dateOfBirth?: string | null;
  city?: string | null;
  profileImage?: string | null;
  enrolledAt: string;
  graduatedAt: string;
  completedSteps: CompletedStep[];
  badges: string[];
  notes?: string | null;
  duration?: string;
}

interface AlumniResponse {
  alumni: Alumni[];
  years: number[];
  stats: {
    total: number;
    thisYear: number;
  };
  total: number;
}

export default function AlumniPage({
  params,
}: {
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = React.use(params);
  const { t, locale } = useLanguage();
  const [yearFilter, setYearFilter] = React.useState<string>("all");
  const [search, setSearch] = React.useState("");
  const [alumni, setAlumni] = React.useState<Alumni[]>([]);
  const [years, setYears] = React.useState<number[]>([]);
  const [stats, setStats] = React.useState({ total: 0, thisYear: 0 });
  const [loading, setLoading] = React.useState(true);
  const [selectedAlumni, setSelectedAlumni] = React.useState<Alumni | null>(null);
  const [detailDialogOpen, setDetailDialogOpen] = React.useState(false);
  const [downloadingPdf, setDownloadingPdf] = React.useState<string | null>(null);

  const { user, getOrganizationIdBySlug, isLoading: authLoading } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);

  // Dohvati alumni
  const fetchAlumni = React.useCallback(async () => {
    if (!organizationId) return;

    setLoading(true);
    try {
      const url = new URL("/api/alumni", window.location.origin);
      url.searchParams.set("organizationId", organizationId);
      if (yearFilter !== "all") {
        url.searchParams.set("year", yearFilter);
      }
      if (search) {
        url.searchParams.set("search", search);
      }

      const res = await fetch(url.toString());
      if (res.ok) {
        const data: AlumniResponse = await res.json();
        setAlumni(data.alumni);
        setYears(data.years);
        setStats(data.stats);
      }
    } catch (error) {
      console.error("Greska pri dohvatanju alumni:", error);
    } finally {
      setLoading(false);
    }
  }, [organizationId, yearFilter, search]);

  React.useEffect(() => {
    fetchAlumni();
  }, [fetchAlumni]);

  // Debounce search
  React.useEffect(() => {
    const timer = setTimeout(() => {
      fetchAlumni();
    }, 300);
    return () => clearTimeout(timer);
  }, [search, fetchAlumni]);

  // Download PDF
  const handleDownloadPdf = async (alumniItem: Alumni) => {
    setDownloadingPdf(alumniItem.id);
    try {
      const res = await fetch(`/api/alumni/${alumniItem.id}/pdf`);
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `svjedocanstvo-${alumniItem.firstName}-${alumniItem.lastName}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        toast.error(t("alumniPage.pdfError"));
      }
    } catch (error) {
      console.error("Greska pri preuzimanju PDF-a:", error);
      toast.error(t("alumniPage.pdfDownloadError"));
    } finally {
      setDownloadingPdf(null);
    }
  };

  // Otvori detalje
  const openDetails = async (alumniItem: Alumni) => {
    try {
      const res = await fetch(`/api/alumni/${alumniItem.id}`);
      if (res.ok) {
        const data = await res.json();
        setSelectedAlumni(data);
        setDetailDialogOpen(true);
      }
    } catch (error) {
      console.error("Greska pri dohvatanju detalja:", error);
    }
  };

  const isLoading = authLoading || loading;

  if (isLoading && alumni.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  const stepenNames: Record<number, string> = {
    1: String(t("alumniPage.stepenNames.1")),
    2: String(t("alumniPage.stepenNames.2")),
    3: String(t("alumniPage.stepenNames.3")),
    4: String(t("alumniPage.stepenNames.4")),
  };

  const dateLocale = locale === "de" ? "de-DE" : "bs-BA";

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
                {t("alumniPage.title")}
              </h1>
              <p className="text-slate-600">
                {t("alumniPage.subtitle")}
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href={`/org/${orgSlug}/moderator`}>{t("alumniPage.back")}</Link>
            </Button>
          </div>

          {/* Statistika */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <GraduationCap className="w-5 h-5" />
                  {t("alumniPage.stats.totalAlumni")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-slate-900">{stats.total}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  {t("alumniPage.stats.thisYear")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-green-600">
                  {stats.thisYear}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">{t("alumniPage.stats.yearsWithGraduates")}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-blue-600">{years.length}</p>
              </CardContent>
            </Card>
          </div>

          {/* Filteri */}
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder={String(t("alumniPage.searchPlaceholder"))}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={yearFilter} onValueChange={setYearFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder={String(t("alumniPage.filterByYear"))} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("alumniPage.allYears")}</SelectItem>
                {years.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Lista alumni */}
          {alumni.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <GraduationCap className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 text-lg">{t("alumniPage.noAlumni")}</p>
                <p className="text-slate-400 text-sm mt-2">
                  {search
                    ? t("alumniPage.noSearchResults")
                    : t("alumniPage.noAlumniDescription")}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {alumni.map((alumniItem) => (
                <Card
                  key={alumniItem.id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">
                          {alumniItem.firstName} {alumniItem.lastName}
                        </CardTitle>
                        <CardDescription>
                          {t("alumniPage.graduated")}{" "}
                          {new Date(alumniItem.graduatedAt).toLocaleDateString(
                            dateLocale
                          )}
                        </CardDescription>
                      </div>
                      <Badge variant="secondary">
                        {new Date(alumniItem.graduatedAt).getFullYear()}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Grad */}
                    {alumniItem.city && (
                      <div className="text-sm text-slate-500">
                        {alumniItem.city}
                      </div>
                    )}

                    {/* Period */}
                    <div className="text-sm">
                      <span className="text-slate-500">{t("alumniPage.period")} </span>
                      {new Date(alumniItem.enrolledAt).getFullYear()} -{" "}
                      {new Date(alumniItem.graduatedAt).getFullYear()}
                    </div>

                    {/* Dugmad */}
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => openDetails(alumniItem)}
                      >
                        <User className="w-4 h-4 mr-1" />
                        {t("alumniPage.details")}
                      </Button>
                      <Button
                        variant="default"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleDownloadPdf(alumniItem)}
                        disabled={downloadingPdf === alumniItem.id}
                      >
                        {downloadingPdf === alumniItem.id ? (
                          <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                        ) : (
                          <Download className="w-4 h-4 mr-1" />
                        )}
                        {t("alumniPage.pdf")}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Dialog za detalje */}
        <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {selectedAlumni?.firstName} {selectedAlumni?.lastName}
              </DialogTitle>
              <DialogDescription>{t("alumniPage.detailsDialog.title")}</DialogDescription>
            </DialogHeader>

            {selectedAlumni && (
              <div className="space-y-4">
                {/* Osnovni podaci */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {selectedAlumni.dateOfBirth && (
                    <div>
                      <span className="text-slate-500">{t("alumniPage.detailsDialog.dateOfBirth")}</span>
                      <br />
                      {new Date(selectedAlumni.dateOfBirth).toLocaleDateString(
                        dateLocale
                      )}
                    </div>
                  )}
                  {selectedAlumni.city && (
                    <div>
                      <span className="text-slate-500">{t("alumniPage.detailsDialog.city")}</span>
                      <br />
                      {selectedAlumni.city}
                    </div>
                  )}
                  <div>
                    <span className="text-slate-500">{t("alumniPage.detailsDialog.enrolled")}</span>
                    <br />
                    {new Date(selectedAlumni.enrolledAt).toLocaleDateString(
                      dateLocale
                    )}
                  </div>
                  <div>
                    <span className="text-slate-500">{t("alumniPage.detailsDialog.graduated")}</span>
                    <br />
                    {new Date(selectedAlumni.graduatedAt).toLocaleDateString(
                      dateLocale
                    )}
                  </div>
                </div>

                {/* Trajanje */}
                {selectedAlumni.duration && (
                  <div className="text-sm">
                    <span className="text-slate-500">{t("alumniPage.detailsDialog.duration")}</span>{" "}
                    {selectedAlumni.duration}
                  </div>
                )}

                {/* Zavrseni stepeni */}
                <div>
                  <h4 className="font-semibold mb-2">{t("alumniPage.detailsDialog.completedSteps")}</h4>
                  <div className="space-y-2">
                    {selectedAlumni.completedSteps.map((step) => (
                      <div
                        key={step.stepen}
                        className="p-2 bg-slate-50 rounded text-sm"
                      >
                        <div className="font-medium">
                          {step.stepenName ||
                            stepenNames[step.stepen] ||
                            `${t("alumniPage.detailsDialog.step")} ${step.stepen}`}
                        </div>
                        <div className="text-slate-500">
                          {t("alumniPage.detailsDialog.mualim")} {step.mualimName}
                        </div>
                        <div className="text-slate-500">
                          {t("alumniPage.detailsDialog.completed")}{" "}
                          {new Date(step.completedAt).toLocaleDateString(dateLocale)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Download dugme */}
                <Button
                  className="w-full"
                  onClick={() => handleDownloadPdf(selectedAlumni)}
                  disabled={downloadingPdf === selectedAlumni.id}
                >
                  {downloadingPdf === selectedAlumni.id ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Download className="w-4 h-4 mr-2" />
                  )}
                  {t("alumniPage.downloadCertificate")}
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}
