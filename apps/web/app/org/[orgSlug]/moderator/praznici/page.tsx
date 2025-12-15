"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { useHolidays } from "@/hooks/useHolidays";
import { Loader2, Plus, Pencil, Trash2, Calendar } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/lib/contexts/LanguageContext";
import type { Holiday } from "@/lib/generated/prisma";

export default function ModeratorPrazniciPage({
  params,
}: {
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = React.use(params);
  const { t, locale } = useLanguage();
  const { user, getOrganizationIdBySlug, isLoading: authLoading } = useAuth();

  const organizationId = getOrganizationIdBySlug(orgSlug);

  const {
    holidays,
    loading: holidaysLoading,
    createHoliday,
    updateHoliday,
    deleteHoliday,
  } = useHolidays({
    organizationId: organizationId || "",
    autoFetch: !!organizationId,
  });

  // Dialog states
  const [isCreateDialogOpen, setIsCreateDialogOpen] = React.useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false);
  const [selectedHoliday, setSelectedHoliday] = React.useState<Holiday | null>(null);
  const [formLoading, setFormLoading] = React.useState(false);

  // Form state
  const [formData, setFormData] = React.useState({
    name: "",
    startDate: "",
    endDate: "",
    description: "",
  });

  const resetForm = () => {
    setFormData({
      name: "",
      startDate: "",
      endDate: "",
      description: "",
    });
  };

  const openEditDialog = (holiday: Holiday) => {
    setSelectedHoliday(holiday);
    setFormData({
      name: holiday.name,
      startDate: new Date(holiday.startDate).toISOString().split("T")[0],
      endDate: new Date(holiday.endDate).toISOString().split("T")[0],
      description: holiday.description || "",
    });
    setIsEditDialogOpen(true);
  };

  const openDeleteDialog = (holiday: Holiday) => {
    setSelectedHoliday(holiday);
    setIsDeleteDialogOpen(true);
  };

  const handleCreate = async () => {
    if (!organizationId || !user) return;

    if (!formData.name || !formData.startDate || !formData.endDate) {
      toast.error(t("prazniciPage.validation.fillRequired"));
      return;
    }

    if (new Date(formData.endDate) < new Date(formData.startDate)) {
      toast.error(t("prazniciPage.validation.endBeforeStart"));
      return;
    }

    setFormLoading(true);
    try {
      const result = await createHoliday({
        organizationId,
        name: formData.name,
        startDate: formData.startDate,
        endDate: formData.endDate,
        description: formData.description || undefined,
        createdBy: user.id,
      });

      if (result) {
        toast.success(String(t("prazniciPage.createSuccess")).replace("{name}", formData.name));
        setIsCreateDialogOpen(false);
        resetForm();
      }
    } catch {
      toast.error(t("prazniciPage.createError"));
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!selectedHoliday) return;

    if (!formData.name || !formData.startDate || !formData.endDate) {
      toast.error(t("prazniciPage.validation.fillRequired"));
      return;
    }

    if (new Date(formData.endDate) < new Date(formData.startDate)) {
      toast.error(t("prazniciPage.validation.endBeforeStart"));
      return;
    }

    setFormLoading(true);
    try {
      const result = await updateHoliday(selectedHoliday.id, {
        name: formData.name,
        startDate: formData.startDate,
        endDate: formData.endDate,
        description: formData.description || undefined,
      });

      if (result) {
        toast.success(String(t("prazniciPage.updateSuccess")).replace("{name}", formData.name));
        setIsEditDialogOpen(false);
        setSelectedHoliday(null);
        resetForm();
      }
    } catch {
      toast.error(t("prazniciPage.updateError"));
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedHoliday) return;

    const success = await deleteHoliday(selectedHoliday.id);

    if (success) {
      toast.success(String(t("prazniciPage.deleteSuccess")).replace("{name}", selectedHoliday.name));
      setIsDeleteDialogOpen(false);
      setSelectedHoliday(null);
    } else {
      toast.error(t("prazniciPage.deleteError"));
    }
  };

  // Format date for display
  const dateLocale = locale === "de" ? "de-DE" : "bs-BA";
  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString(dateLocale, {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // Check if holiday is upcoming, ongoing, or past
  const getHolidayStatus = (holiday: Holiday) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(holiday.startDate);
    const end = new Date(holiday.endDate);

    if (end < today) return "past";
    if (start <= today && end >= today) return "ongoing";
    return "upcoming";
  };

  const isLoading = authLoading || holidaysLoading;

  if (isLoading) {
    return (
      <>
        <Header role="moderator" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4 text-blue-600" />
            <p className="text-slate-600">{t("prazniciPage.loading")}</p>
          </div>
        </div>
      </>
    );
  }

  // Separate holidays by status
  const upcomingHolidays = holidays.filter((h) => getHolidayStatus(h) === "upcoming");
  const ongoingHolidays = holidays.filter((h) => getHolidayStatus(h) === "ongoing");
  const pastHolidays = holidays.filter((h) => getHolidayStatus(h) === "past");

  return (
    <>
      <Header
        role="moderator"
        userName={user?.name}
        userEmail={user?.email}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                {t("prazniciPage.title")}
              </h1>
              <p className="text-slate-600">
                {t("prazniciPage.subtitle")}
              </p>
            </div>
            <Button onClick={() => setIsCreateDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              {t("prazniciPage.addHoliday")}
            </Button>
          </div>

          {/* Ongoing Holidays */}
          {ongoingHolidays.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-green-600" />
                {t("prazniciPage.currentlyActive")}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ongoingHolidays.map((holiday) => (
                  <HolidayCard
                    key={holiday.id}
                    holiday={holiday}
                    status="ongoing"
                    formatDate={formatDate}
                    onEdit={() => openEditDialog(holiday)}
                    onDelete={() => openDeleteDialog(holiday)}
                    t={t}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Holidays */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              {t("prazniciPage.upcoming")}
            </h2>
            {upcomingHolidays.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Calendar className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                  <p className="text-slate-500">{t("prazniciPage.noUpcoming")}</p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => setIsCreateDialogOpen(true)}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    {t("prazniciPage.addFirstHoliday")}
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {upcomingHolidays.map((holiday) => (
                  <HolidayCard
                    key={holiday.id}
                    holiday={holiday}
                    status="upcoming"
                    formatDate={formatDate}
                    onEdit={() => openEditDialog(holiday)}
                    onDelete={() => openDeleteDialog(holiday)}
                    t={t}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Past Holidays */}
          {pastHolidays.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-slate-400" />
                {t("prazniciPage.past")}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pastHolidays.map((holiday) => (
                  <HolidayCard
                    key={holiday.id}
                    holiday={holiday}
                    status="past"
                    formatDate={formatDate}
                    onEdit={() => openEditDialog(holiday)}
                    onDelete={() => openDeleteDialog(holiday)}
                    t={t}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Create Holiday Dialog */}
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{t("prazniciPage.createDialog.title")}</DialogTitle>
              <DialogDescription>
                {t("prazniciPage.createDialog.description")}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">{t("prazniciPage.createDialog.nameLabel")}</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder={String(t("prazniciPage.createDialog.namePlaceholder"))}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">{t("prazniciPage.createDialog.startLabel")}</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, startDate: e.target.value }))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">{t("prazniciPage.createDialog.endLabel")}</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, endDate: e.target.value }))
                    }
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">{t("prazniciPage.createDialog.descriptionLabel")}</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, description: e.target.value }))
                  }
                  placeholder={String(t("prazniciPage.createDialog.descriptionPlaceholder"))}
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setIsCreateDialogOpen(false);
                  resetForm();
                }}
                disabled={formLoading}
              >
                {t("prazniciPage.createDialog.cancel")}
              </Button>
              <Button onClick={handleCreate} disabled={formLoading}>
                {formLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t("prazniciPage.createDialog.creating")}
                  </>
                ) : (
                  t("prazniciPage.createDialog.create")
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Holiday Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{t("prazniciPage.editDialog.title")}</DialogTitle>
              <DialogDescription>
                {t("prazniciPage.editDialog.description")}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">{t("prazniciPage.createDialog.nameLabel")}</Label>
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder={String(t("prazniciPage.createDialog.namePlaceholder"))}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-startDate">{t("prazniciPage.createDialog.startLabel")}</Label>
                  <Input
                    id="edit-startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, startDate: e.target.value }))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-endDate">{t("prazniciPage.createDialog.endLabel")}</Label>
                  <Input
                    id="edit-endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, endDate: e.target.value }))
                    }
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-description">{t("prazniciPage.createDialog.descriptionLabel")}</Label>
                <Textarea
                  id="edit-description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, description: e.target.value }))
                  }
                  placeholder={String(t("prazniciPage.createDialog.descriptionPlaceholder"))}
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setIsEditDialogOpen(false);
                  setSelectedHoliday(null);
                  resetForm();
                }}
                disabled={formLoading}
              >
                {t("prazniciPage.editDialog.cancel")}
              </Button>
              <Button onClick={handleUpdate} disabled={formLoading}>
                {formLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t("prazniciPage.editDialog.updating")}
                  </>
                ) : (
                  t("prazniciPage.editDialog.save")
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{t("prazniciPage.deleteDialog.title")}</AlertDialogTitle>
              <AlertDialogDescription>
                {String(t("prazniciPage.deleteDialog.description")).replace("{name}", selectedHoliday?.name || "")}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setSelectedHoliday(null)}>
                {t("prazniciPage.deleteDialog.cancel")}
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                className="bg-red-600 hover:bg-red-700"
              >
                {t("prazniciPage.deleteDialog.delete")}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </>
  );
}

// Holiday Card Component
interface HolidayCardProps {
  holiday: Holiday;
  status: "upcoming" | "ongoing" | "past";
  formatDate: (date: Date | string) => string;
  onEdit: () => void;
  onDelete: () => void;
  t: (key: string) => string | Record<string, unknown>;
}

function HolidayCard({ holiday, status, formatDate, onEdit, onDelete, t }: HolidayCardProps) {
  const statusConfig = {
    upcoming: { badge: String(t("prazniciPage.status.upcoming")), variant: "secondary" as const, border: "border-blue-100" },
    ongoing: { badge: String(t("prazniciPage.status.ongoing")), variant: "default" as const, border: "border-green-200" },
    past: { badge: String(t("prazniciPage.status.past")), variant: "outline" as const, border: "border-slate-100" },
  };

  const config = statusConfig[status];
  const isSameDay = new Date(holiday.startDate).toDateString() === new Date(holiday.endDate).toDateString();

  return (
    <Card className={`${config.border} border-2 ${status === "past" ? "opacity-60" : ""}`}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{holiday.name}</CardTitle>
            <CardDescription>
              {isSameDay
                ? formatDate(holiday.startDate)
                : `${formatDate(holiday.startDate)} - ${formatDate(holiday.endDate)}`}
            </CardDescription>
          </div>
          <Badge variant={config.variant}>{config.badge}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        {holiday.description && (
          <p className="text-sm text-slate-600 mb-4">{holiday.description}</p>
        )}
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onEdit}>
            <Pencil className="w-4 h-4 mr-1" />
            {t("prazniciPage.edit")}
          </Button>
          <Button variant="outline" size="sm" onClick={onDelete} className="text-red-600 hover:text-red-700">
            <Trash2 className="w-4 h-4 mr-1" />
            {t("prazniciPage.delete")}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
