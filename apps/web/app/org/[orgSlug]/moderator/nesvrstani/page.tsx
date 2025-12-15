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
  DialogFooter,
} from "@/components/ui/dialog";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { useRazredi } from "@/hooks/useRazredi";
import { Loader2, UserPlus, Users } from "lucide-react";
import { useLanguage } from "@/lib/contexts/LanguageContext";
import { toast } from "sonner";

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  stepen: number;
  createdAt: string;
  parent?: {
    id: string;
    firstName: string;
    lastName: string;
  } | null;
}

interface UnassignedResponse {
  students: Student[];
  byStepen: Record<number, Student[]>;
  total: number;
}

export default function NesvrstaniUceniciPage({
  params,
}: {
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = React.use(params);
  const { t, locale } = useLanguage();
  const [stepenFilter, setStepenFilter] = React.useState<string>("all");
  const [students, setStudents] = React.useState<Student[]>([]);
  const [byStepen, setByStepen] = React.useState<Record<number, Student[]>>({});
  const [loading, setLoading] = React.useState(true);
  const [assignDialogOpen, setAssignDialogOpen] = React.useState(false);
  const [selectedStudent, setSelectedStudent] = React.useState<Student | null>(null);
  const [selectedRazredId, setSelectedRazredId] = React.useState<string>("");
  const [assigning, setAssigning] = React.useState(false);

  const { user, getOrganizationIdBySlug, isLoading: authLoading } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);
  const { razredi } = useRazredi({
    organizationId: organizationId || undefined,
  });

  // Dohvati nesvrstane ucenike
  const fetchUnassigned = React.useCallback(async () => {
    if (!organizationId) return;

    setLoading(true);
    try {
      const url = new URL("/api/students/unassigned", window.location.origin);
      url.searchParams.set("organizationId", organizationId);
      if (stepenFilter !== "all") {
        url.searchParams.set("stepen", stepenFilter);
      }

      const res = await fetch(url.toString());
      if (res.ok) {
        const data: UnassignedResponse = await res.json();
        setStudents(data.students);
        setByStepen(data.byStepen);
      }
    } catch (error) {
      console.error("Greska pri dohvatanju nesvrstanih ucenika:", error);
    } finally {
      setLoading(false);
    }
  }, [organizationId, stepenFilter]);

  React.useEffect(() => {
    fetchUnassigned();
  }, [fetchUnassigned]);

  // Dodijeli ucenika razredu
  const handleAssign = async () => {
    if (!selectedStudent || !selectedRazredId) return;

    setAssigning(true);
    try {
      const res = await fetch(`/api/students/${selectedStudent.id}/assign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ razredId: selectedRazredId }),
      });

      if (res.ok) {
        setAssignDialogOpen(false);
        setSelectedStudent(null);
        setSelectedRazredId("");
        toast.success(t("nesvrstraniPage.assignSuccess"));
        fetchUnassigned();
      } else {
        const data = await res.json();
        toast.error(data.error || t("nesvrstraniPage.assignError"));
      }
    } catch (error) {
      console.error("Greska pri dodjeli ucenika:", error);
      toast.error(t("nesvrstraniPage.assignError"));
    } finally {
      setAssigning(false);
    }
  };

  // Filtriraj razrede po stepenu odabranog ucenika
  const availableRazredi = React.useMemo(() => {
    if (!selectedStudent) return [];
    return razredi.filter((r) => r.stepen === selectedStudent.stepen);
  }, [razredi, selectedStudent]);

  const openAssignDialog = (student: Student) => {
    setSelectedStudent(student);
    setSelectedRazredId("");
    setAssignDialogOpen(true);
  };

  const isLoading = authLoading || loading;

  if (isLoading && students.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  const stepenNames: Record<number, string> = {
    1: String(t("nesvrstraniPage.stepenNames.1")),
    2: String(t("nesvrstraniPage.stepenNames.2")),
    3: String(t("nesvrstraniPage.stepenNames.3")),
    4: String(t("nesvrstraniPage.stepenNames.4")),
  };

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
                {t("nesvrstraniPage.title")}
              </h1>
              <p className="text-slate-600">
                {t("nesvrstraniPage.subtitle")}
              </p>
            </div>
            <div className="flex gap-3 items-center">
              <Select value={stepenFilter} onValueChange={setStepenFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder={String(t("nesvrstraniPage.filterPlaceholder"))} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("nesvrstraniPage.allLevels")}</SelectItem>
                  <SelectItem value="1">{t("nesvrstraniPage.levelI")}</SelectItem>
                  <SelectItem value="2">{t("nesvrstraniPage.levelII")}</SelectItem>
                  <SelectItem value="3">{t("nesvrstraniPage.levelIII")}</SelectItem>
                  <SelectItem value="4">{t("nesvrstraniPage.levelIV")}</SelectItem>
                </SelectContent>
              </Select>
              <Button asChild variant="outline">
                <Link href={`/org/${orgSlug}/moderator`}>{t("nesvrstraniPage.back")}</Link>
              </Button>
            </div>
          </div>

          {/* Statistika po stepenima */}
          <div className="grid md:grid-cols-5 gap-4 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">{t("nesvrstraniPage.total")}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-slate-900">
                  {students.length}
                </p>
              </CardContent>
            </Card>
            {[1, 2, 3, 4].map((stepen) => (
              <Card key={stepen}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">{t("nesvrstraniPage.level")} {stepen}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-blue-600">
                    {byStepen[stepen]?.length || 0}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Lista ucenika */}
          {students.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 text-lg">
                  {t("nesvrstraniPage.noUnassigned")}
                </p>
                <p className="text-slate-400 text-sm mt-2">
                  {t("nesvrstraniPage.allAssigned")}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-8">
              {/* Grupirano po stepenima */}
              {Object.entries(byStepen)
                .sort(([a], [b]) => Number(a) - Number(b))
                .map(([stepen, stepenStudents]) => (
                  <div key={stepen}>
                    <h2 className="text-xl font-bold text-slate-900 mb-4">
                      {stepenNames[Number(stepen)] || `${t("nesvrstraniPage.level")} ${stepen}`}
                      <Badge variant="secondary" className="ml-2">
                        {stepenStudents.length}
                      </Badge>
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {stepenStudents.map((student) => (
                        <Card
                          key={student.id}
                          className="hover:shadow-md transition-shadow"
                        >
                          <CardHeader className="pb-2">
                            <CardTitle className="text-lg">
                              {student.firstName} {student.lastName}
                            </CardTitle>
                            <CardDescription>
                              {t("nesvrstraniPage.enrolled")}{" "}
                              {new Date(student.createdAt).toLocaleDateString(
                                locale === "de" ? "de-DE" : "bs-BA"
                              )}
                            </CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            {student.parent && (
                              <div className="text-sm text-slate-500">
                                {t("nesvrstraniPage.parent")} {student.parent.firstName}{" "}
                                {student.parent.lastName}
                              </div>
                            )}
                            <Button
                              onClick={() => openAssignDialog(student)}
                              variant="default"
                              className="w-full"
                            >
                              <UserPlus className="w-4 h-4 mr-2" />
                              {t("nesvrstraniPage.assignToClass")}
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Dialog za dodjelu razredu */}
        <Dialog open={assignDialogOpen} onOpenChange={setAssignDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("nesvrstraniPage.assignDialog.title")}</DialogTitle>
              <DialogDescription>
                {selectedStudent && (
                  <>
                    {String(t("nesvrstraniPage.assignDialog.description"))
                      .replace("{level}", String(selectedStudent.stepen))}{" "}
                    <strong>
                      {selectedStudent.firstName} {selectedStudent.lastName}
                    </strong>
                  </>
                )}
              </DialogDescription>
            </DialogHeader>

            {availableRazredi.length === 0 ? (
              <div className="py-4 text-center text-slate-500">
                {t("nesvrstraniPage.assignDialog.noClasses")}
                <br />
                {String(t("nesvrstraniPage.assignDialog.createFirst")).replace("{level}", String(selectedStudent?.stepen))}
              </div>
            ) : (
              <div className="py-4">
                <label className="text-sm font-medium mb-2 block">
                  {t("nesvrstraniPage.assignDialog.selectClass")}
                </label>
                <Select
                  value={selectedRazredId}
                  onValueChange={setSelectedRazredId}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={String(t("nesvrstraniPage.assignDialog.selectPlaceholder"))} />
                  </SelectTrigger>
                  <SelectContent>
                    {availableRazredi.map((razred) => (
                      <SelectItem key={razred.id} value={razred.id}>
                        {razred.naziv}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setAssignDialogOpen(false)}
              >
                {t("nesvrstraniPage.assignDialog.cancel")}
              </Button>
              <Button
                onClick={handleAssign}
                disabled={!selectedRazredId || assigning}
              >
                {assigning && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {t("nesvrstraniPage.assignDialog.assign")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}
