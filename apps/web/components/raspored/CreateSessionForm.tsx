"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getAllRazredi } from "@mekteb/shared";

interface CreateSessionFormProps {
  onSubmit: (data: SessionFormData) => void;
  onCancel: () => void;
  organizationId: string;
}

export interface SessionFormData {
  razredId: number;
  sessionDate: string;
}

export function CreateSessionForm({
  onSubmit,
  onCancel,
  organizationId,
}: CreateSessionFormProps) {
  const razredi = getAllRazredi().filter((r) => r.organization_id === organizationId);

  const [formData, setFormData] = React.useState<SessionFormData>({
    razredId: razredi.length > 0 ? razredi[0].id : 0,
    sessionDate: "",
  });

  const [errors, setErrors] = React.useState<
    Partial<Record<keyof SessionFormData, string>>
  >({});

  const handleChange = (field: keyof SessionFormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Očisti grešku za ovo polje
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof SessionFormData, string>> = {};

    if (!formData.razredId || formData.razredId === 0) {
      newErrors.razredId = "Razred je obavezan";
    }

    if (!formData.sessionDate) {
      newErrors.sessionDate = "Datum je obavezan";
    } else {
      // Provjeri da li je datum u budućnosti ili danas
      const selectedDate = new Date(formData.sessionDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        newErrors.sessionDate = "Datum ne može biti u prošlosti";
      }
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
        <h3 className="text-lg font-semibold text-slate-900">Zakazivanje časa</h3>

        {/* Razred */}
        <div className="space-y-2">
          <Label htmlFor="razredId">
            Razred <span className="text-red-500">*</span>
          </Label>
          <Select
            value={formData.razredId.toString()}
            onValueChange={(value) => handleChange("razredId", parseInt(value, 10))}
          >
            <SelectTrigger id="razredId" className={errors.razredId ? "border-red-500" : ""}>
              <SelectValue placeholder="Izaberite razred" />
            </SelectTrigger>
            <SelectContent>
              {razredi.map((razred) => (
                <SelectItem key={razred.id} value={razred.id.toString()}>
                  {razred.naziv}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.razredId && (
            <p className="text-sm text-red-500">{errors.razredId}</p>
          )}
        </div>

        {/* Datum */}
        <div className="space-y-2">
          <Label htmlFor="sessionDate">
            Datum časa <span className="text-red-500">*</span>
          </Label>
          <Input
            id="sessionDate"
            type="date"
            value={formData.sessionDate}
            onChange={(e) => handleChange("sessionDate", e.target.value)}
            className={errors.sessionDate ? "border-red-500" : ""}
          />
          {errors.sessionDate && (
            <p className="text-sm text-red-500">{errors.sessionDate}</p>
          )}
          <p className="text-xs text-slate-500">
            Izaberite datum kada će se čas održati
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
        <Button type="button" variant="outline" onClick={onCancel}>
          Odustani
        </Button>
        <Button type="submit">Zakaži čas</Button>
      </div>
    </form>
  );
}
