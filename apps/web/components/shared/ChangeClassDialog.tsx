"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useStudents, type Student } from "@/hooks/useStudents";
import { useMualims } from "@/hooks/useMualims";

interface ChangeClassDialogProps {
  student: Student | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
  organizationId: string;
}

export function ChangeClassDialog({
  student,
  open,
  onOpenChange,
  onSuccess,
  organizationId,
}: ChangeClassDialogProps) {
  const { updateStudent, loading: updating } = useStudents({ organizationId, autoFetch: false });
  const { mualims, loading: loadingMualims, fetchMualims } = useMualims({ organizationId, autoFetch: false });

  const [selectedMualimId, setSelectedMualimId] = useState<string>("");

  // Dohvati mualime kada se dialog otvori
  useEffect(() => {
    if (open) {
      fetchMualims();
    }
  }, [open, fetchMualims]);

  // Postavi trenutnog mualima kao default
  useEffect(() => {
    if (student && open) {
      setSelectedMualimId(student.mualimId || "none");
    }
  }, [student, open]);

  const handleSubmit = async () => {
    if (!student) return;

    const newMualimId = selectedMualimId === "none" ? null : selectedMualimId;

    // Provjeri da li je isto kao trenutno
    if (newMualimId === student.mualimId) {
      toast.info("Učenik je već u tom razredu");
      return;
    }

    try {
      await updateStudent(student.id, {
        mualimId: newMualimId,
      });

      const mualim = mualims.find(m => m.id === newMualimId);
      const message = newMualimId
        ? `Učenik premješten kod ${mualim?.firstName} ${mualim?.lastName}`
        : "Učenik uklonjen iz razreda";

      toast.success("Uspješno!", {
        description: message,
      });

      onOpenChange(false);
      onSuccess();
    } catch {
      toast.error("Greška pri premještanju učenika", {
        description: "Molimo pokušajte ponovo",
      });
    }
  };

  const currentMualim = student?.mualimId
    ? mualims.find(m => m.id === student.mualimId)
    : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Premjesti učenika</DialogTitle>
          <DialogDescription>
            Odaberite novog mualima/razred za učenika{" "}
            <strong>{student?.firstName} {student?.lastName}</strong>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {currentMualim && (
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-600">Trenutni mualim:</p>
              <p className="font-medium">
                {currentMualim.firstName} {currentMualim.lastName}
              </p>
            </div>
          )}

          {!currentMualim && student?.mualimId === null && (
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
              <p className="text-sm text-amber-700">
                Učenik trenutno nije dodijeljen nijednom mualima
              </p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="mualim">Novi mualim/razred</Label>
            <Select
              value={selectedMualimId}
              onValueChange={setSelectedMualimId}
              disabled={loadingMualims}
            >
              <SelectTrigger>
                <SelectValue placeholder={loadingMualims ? "Učitavanje..." : "Odaberite mualima"} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">
                  Bez mualima (nesvrstan)
                </SelectItem>
                {mualims.map((mualim) => (
                  <SelectItem key={mualim.id} value={mualim.id}>
                    {mualim.firstName} {mualim.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={updating}
          >
            Otkaži
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={updating || loadingMualims || !selectedMualimId}
          >
            {updating ? "Premještanje..." : "Premjesti"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
