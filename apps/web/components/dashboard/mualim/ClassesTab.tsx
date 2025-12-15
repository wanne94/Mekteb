"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRazredi, type Razred } from "@/hooks/useRazredi";
import { toast } from "sonner";
import { getStepenLabel } from "@/lib/constants";
import { calculateProgressPercentage } from "@/lib/utils/progress";
import { EmptyState } from "@/components/shared/EmptyState";
import { School, Users, TrendingUp } from "lucide-react";
import { useLanguage } from "@/lib/contexts/LanguageContext";

interface ClassesTabProps {
  classes: Razred[];
  mualimId: string;
  organizationId: string;
  orgSlug: string;
  onClassCreated?: () => void;
  onClassUpdated?: () => void;
}


export function ClassesTab({
  classes,
  mualimId,
  organizationId,
  orgSlug,
  onClassCreated,
  onClassUpdated,
}: ClassesTabProps) {
  const { t } = useLanguage();
  const { createRazred, updateRazred, deleteRazred } = useRazredi({
    organizationId,
    mualimId,
    autoFetch: false,
  });

  // State za kreiranje novog razreda
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newClassName, setNewClassName] = useState("");
  const [newClassStepen, setNewClassStepen] = useState<string>("");
  const [isCreating, setIsCreating] = useState(false);

  // State za uređivanje razreda
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<Razred | null>(null);
  const [editClassName, setEditClassName] = useState("");
  const [editClassStepen, setEditClassStepen] = useState<string>("");
  const [isUpdating, setIsUpdating] = useState(false);

  const handleCreateClass = async () => {
    if (!newClassName || !newClassStepen) {
      toast.error(t("classesPage.fillAllFields"));
      return;
    }

    setIsCreating(true);

    try {
      const stepen = parseInt(newClassStepen);
      await createRazred({
        organizationId,
        naziv: newClassName,
        stepen,
        mualimId,
      });

      toast.success(String(t("classesPage.createSuccess")).replace("{name}", newClassName));

      // Reset i zatvori dialog
      setNewClassName("");
      setNewClassStepen("");
      setIsCreateDialogOpen(false);

      // Notify parent component
      onClassCreated?.();
    } catch (error) {
      toast.error(t("classesPage.createError"), {
        description: error instanceof Error ? error.message : t("toast.tryAgain"),
      });
    } finally {
      setIsCreating(false);
    }
  };

  const handleOpenEditDialog = (razred: Razred) => {
    setEditingClass(razred);
    setEditClassName(razred.naziv);
    setEditClassStepen(razred.stepen.toString());
    setIsEditDialogOpen(true);
  };

  const handleUpdateClass = async () => {
    if (!editingClass || !editClassName || !editClassStepen) {
      toast.error(t("classesPage.fillAllFields"));
      return;
    }

    setIsUpdating(true);

    try {
      const stepen = parseInt(editClassStepen);
      await updateRazred(editingClass.id, {
        naziv: editClassName,
        stepen,
      });

      toast.success(String(t("classesPage.updateSuccess")).replace("{name}", editClassName));

      // Reset i zatvori dialog
      setIsEditDialogOpen(false);
      setEditingClass(null);

      // Notify parent component
      onClassUpdated?.();
    } catch (error) {
      toast.error(t("classesPage.updateError"), {
        description: error instanceof Error ? error.message : t("toast.tryAgain"),
      });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{t("classesPage.myClasses")}</h2>
          <p className="text-muted-foreground">{t("classesPage.classManagement")}</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <School className="w-4 h-4 mr-2" />
              {t("classesPage.createNewClass")}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("classesPage.createDialog.title")}</DialogTitle>
              <DialogDescription>
                {t("classesPage.createDialog.description")}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="class-name">{t("classesPage.classNameLabel")}</Label>
                <Input
                  id="class-name"
                  placeholder={String(t("classesPage.classNamePlaceholder"))}
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="class-stepen">{t("classesPage.levelLabel")}</Label>
                <Select value={newClassStepen} onValueChange={setNewClassStepen}>
                  <SelectTrigger>
                    <SelectValue placeholder={String(t("classesPage.levelPlaceholder"))} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">{t("classesPage.levelOptions.1")}</SelectItem>
                    <SelectItem value="2">{t("classesPage.levelOptions.2")}</SelectItem>
                    <SelectItem value="3">{t("classesPage.levelOptions.3")}</SelectItem>
                    <SelectItem value="4">{t("classesPage.levelOptions.4")}</SelectItem>
                    <SelectItem value="5">{t("classesPage.levelOptions.5")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsCreateDialogOpen(false)}
                disabled={isCreating}
              >
                {t("classesPage.cancel")}
              </Button>
              <Button onClick={handleCreateClass} disabled={isCreating}>
                {isCreating ? t("classesPage.creating") : t("classesPage.createClass")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Razredi */}
      {classes.length === 0 ? (
        <EmptyState
          icon={School}
          title={String(t("classesPage.emptyTitle"))}
          description={String(t("classesPage.emptyDescription"))}
          action={
            <Button onClick={() => setIsCreateDialogOpen(true)}>
              {t("classesPage.createFirstClass")}
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((razred) => {
            // Koristi razredStudents relaciju za broj učenika
            const studentCount = razred.razredStudents?.length || 0;

            const avgProgress =
              studentCount > 0
                ? Math.round(
                    (razred.razredStudents || []).reduce((sum, rs) => {
                      return sum + calculateProgressPercentage(rs.student.stepen as 1|2|3|4|5, rs.student.progress as Record<string, boolean>);
                    }, 0) / studentCount
                  )
                : 0;

            return (
              <Card key={razred.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1">
                        {razred.naziv}
                      </CardTitle>
                      <Badge variant="secondary">
                        {getStepenLabel(razred.stepen)}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Statistika */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 p-2 bg-slate-50 rounded">
                      <Users className="w-4 h-4 text-blue-600" />
                      <div>
                        <p className="text-xs text-muted-foreground">{t("classesPage.students")}</p>
                        <p className="text-sm font-semibold">{studentCount}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-slate-50 rounded">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <div>
                        <p className="text-xs text-muted-foreground">{t("classesPage.progressLabel")}</p>
                        <p className="text-sm font-semibold">{avgProgress}%</p>
                      </div>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>{t("classesPage.avgProgress")}</span>
                      <span>{avgProgress}%</span>
                    </div>
                    <Progress value={avgProgress} className="h-2" />
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleOpenEditDialog(razred)}
                    >
                      {t("classesPage.edit")}
                    </Button>
                    <Button asChild variant="default" size="sm" className="flex-1">
                      <Link href={`/org/${orgSlug}/mualim/razred/${razred.id}`}>
                        {t("classesPage.details")}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Dialog za uređivanje razreda */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("classesPage.editDialog.title")}</DialogTitle>
            <DialogDescription>{t("classesPage.editDialog.description")}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-class-name">{t("classesPage.classNameLabel")}</Label>
              <Input
                id="edit-class-name"
                value={editClassName}
                onChange={(e) => setEditClassName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="edit-class-stepen">{t("classesPage.levelLabel")}</Label>
              <Select value={editClassStepen} onValueChange={setEditClassStepen}>
                <SelectTrigger>
                  <SelectValue placeholder={String(t("classesPage.levelPlaceholder"))} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">{t("classesPage.levelOptions.1")}</SelectItem>
                  <SelectItem value="2">{t("classesPage.levelOptions.2")}</SelectItem>
                  <SelectItem value="3">{t("classesPage.levelOptions.3")}</SelectItem>
                  <SelectItem value="4">{t("classesPage.levelOptions.4")}</SelectItem>
                  <SelectItem value="5">{t("classesPage.levelOptions.5")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsEditDialogOpen(false)}
              disabled={isUpdating}
            >
              {t("classesPage.cancel")}
            </Button>
            <Button onClick={handleUpdateClass} disabled={isUpdating}>
              {isUpdating ? t("classesPage.saving") : t("classesPage.saveChanges")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
