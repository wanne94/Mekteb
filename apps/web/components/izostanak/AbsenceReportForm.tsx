"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Student } from "@mekteb/shared";

interface AbsenceReportFormProps {
  children: Student[];
  onSubmit: (data: AbsenceFormData) => void;
  onCancel: () => void;
}

export interface AbsenceFormData {
  studentId: number;
  absenceDate: string;
  reason: string;
}

export function AbsenceReportForm({
  children,
  onSubmit,
  onCancel,
}: AbsenceReportFormProps) {
  const [formData, setFormData] = React.useState<AbsenceFormData>({
    studentId: children.length > 0 ? children[0].id : 0,
    absenceDate: "",
    reason: "",
  });

  const [errors, setErrors] = React.useState<
    Partial<Record<keyof AbsenceFormData, string>>
  >({});

  const handleChange = (field: keyof AbsenceFormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof AbsenceFormData, string>> = {};

    if (!formData.studentId || formData.studentId === 0) {
      newErrors.studentId = "Dijete je obavezno";
    }

    if (!formData.absenceDate) {
      newErrors.absenceDate = "Datum je obavezan";
    } else {
      const selectedDate = new Date(formData.absenceDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        newErrors.absenceDate = "Datum ne može biti u prošlosti";
      }
    }

    if (!formData.reason.trim()) {
      newErrors.reason = "Razlog izostanka je obavezan";
    } else if (formData.reason.trim().length < 5) {
      newErrors.reason = "Razlog mora imati najmanje 5 karaktera";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">
          Prijava izostanka
        </h3>

        {/* Dijete */}
        <div className="space-y-2">
          <Label htmlFor="studentId">
            Dijete <span className="text-red-500">*</span>
          </Label>
          <Select
            value={formData.studentId.toString()}
            onValueChange={(value) =>
              handleChange("studentId", parseInt(value, 10))
            }
          >
            <SelectTrigger
              id="studentId"
              className={errors.studentId ? "border-red-500" : ""}
            >
              <SelectValue placeholder="Izaberite dijete" />
            </SelectTrigger>
            <SelectContent>
              {children.map((child) => (
                <SelectItem key={child.id} value={child.id.toString()}>
                  {child.firstName} {child.lastName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.studentId && (
            <p className="text-sm text-red-500">{errors.studentId}</p>
          )}
        </div>

        {/* Datum izostanka */}
        <div className="space-y-2">
          <Label htmlFor="absenceDate">
            Datum izostanka <span className="text-red-500">*</span>
          </Label>
          <Input
            id="absenceDate"
            type="date"
            value={formData.absenceDate}
            onChange={(e) => handleChange("absenceDate", e.target.value)}
            className={errors.absenceDate ? "border-red-500" : ""}
          />
          {errors.absenceDate && (
            <p className="text-sm text-red-500">{errors.absenceDate}</p>
          )}
          <p className="text-xs text-slate-500">
            Izaberite datum kada dijete neće doći na čas
          </p>
        </div>

        {/* Razlog */}
        <div className="space-y-2">
          <Label htmlFor="reason">
            Razlog izostanka <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="reason"
            value={formData.reason}
            onChange={(e) => handleChange("reason", e.target.value)}
            className={errors.reason ? "border-red-500" : ""}
            placeholder="Npr. Dijete je bolesno, porodični razlozi, itd."
            rows={4}
          />
          {errors.reason && (
            <p className="text-sm text-red-500">{errors.reason}</p>
          )}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
        <Button type="button" variant="outline" onClick={onCancel}>
          Odustani
        </Button>
        <Button type="submit">Prijavi izostanak</Button>
      </div>
    </form>
  );
}
