"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendarIcon, AlertCircle } from "lucide-react";
import { format, isSunday, nextSunday, addWeeks } from "date-fns";
import { bs } from "date-fns/locale";

interface Child {
  id: string;
  firstName: string;
  lastName: string;
}

interface NajaviOdsustvoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  childrenList: Child[];
  onSubmit: (data: { studentId: string; datum: Date; razlog?: string }) => Promise<boolean>;
  isLoading?: boolean;
  preselectedChild?: Child | null;
}

export function NajaviOdsustvoDialog({
  open,
  onOpenChange,
  childrenList,
  onSubmit,
  isLoading = false,
  preselectedChild,
}: NajaviOdsustvoDialogProps) {
  const [selectedChildId, setSelectedChildId] = useState<string>(
    preselectedChild?.id || (childrenList.length === 1 ? childrenList[0].id : "")
  );

  // Ažuriraj selectedChildId kada se preselectedChild promijeni
  React.useEffect(() => {
    if (preselectedChild) {
      setSelectedChildId(preselectedChild.id);
    } else if (childrenList.length === 1) {
      setSelectedChildId(childrenList[0].id);
    } else {
      setSelectedChildId("");
    }
  }, [preselectedChild, childrenList]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [razlog, setRazlog] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Sljedeca 4 nedjelje
  const today = new Date();
  const nextSundayDate = isSunday(today) ? today : nextSunday(today);
  const maxDate = addWeeks(nextSundayDate, 4);

  const handleSubmit = async () => {
    setError(null);

    if (!selectedChildId) {
      setError("Molimo odaberite dijete");
      return;
    }

    if (!selectedDate) {
      setError("Molimo odaberite datum");
      return;
    }

    const success = await onSubmit({
      studentId: selectedChildId,
      datum: selectedDate,
      razlog: razlog.trim() || undefined,
    });

    if (success) {
      // Reset forme
      setSelectedDate(undefined);
      setRazlog("");
      setError(null);
      onOpenChange(false);
    }
  };

  const handleClose = () => {
    setSelectedDate(undefined);
    setRazlog("");
    setError(null);
    onOpenChange(false);
  };

  // Samo nedjelje su dostupne
  const disabledDays = (date: Date) => {
    return !isSunday(date) || date < today || date > maxDate;
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Najavi odsustvo</DialogTitle>
          <DialogDescription>
            Najavite odsustvo vašeg djeteta za sljedeći čas (nedjelja).
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Odabir djeteta */}
          {childrenList.length > 1 && (
            <div className="space-y-2">
              <Label htmlFor="child">Dijete</Label>
              <Select value={selectedChildId} onValueChange={setSelectedChildId}>
                <SelectTrigger id="child">
                  <SelectValue placeholder="Odaberite dijete" />
                </SelectTrigger>
                <SelectContent>
                  {childrenList.map((child) => (
                    <SelectItem key={child.id} value={child.id}>
                      {child.firstName} {child.lastName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Prikaz odabranog djeteta ako ima samo jedno */}
          {childrenList.length === 1 && (
            <div className="space-y-2">
              <Label>Dijete</Label>
              <p className="text-sm text-muted-foreground">
                {childrenList[0].firstName} {childrenList[0].lastName}
              </p>
            </div>
          )}

          {/* Odabir datuma */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <CalendarIcon className="h-4 w-4" />
              Datum (nedjelja)
            </Label>
            <div className="flex justify-center">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={disabledDays}
                locale={bs}
                className="rounded-md border"
              />
            </div>
            {selectedDate && (
              <p className="text-sm text-center text-muted-foreground">
                Odabrano: {format(selectedDate, "EEEE, d. MMMM yyyy.", { locale: bs })}
              </p>
            )}
          </div>

          {/* Razlog (opcionalno) */}
          <div className="space-y-2">
            <Label htmlFor="razlog">Razlog (opcionalno)</Label>
            <Textarea
              id="razlog"
              value={razlog}
              onChange={(e) => setRazlog(e.target.value)}
              placeholder="Npr. porodicni razlozi, bolest..."
              rows={2}
            />
          </div>

          {/* Error poruka */}
          {error && (
            <div className="flex items-center gap-2 text-sm text-destructive">
              <AlertCircle className="h-4 w-4" />
              {error}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose} disabled={isLoading}>
            Otkazi
          </Button>
          <Button onClick={handleSubmit} disabled={isLoading || !selectedDate}>
            {isLoading ? "Slanje..." : "Najavi odsustvo"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
