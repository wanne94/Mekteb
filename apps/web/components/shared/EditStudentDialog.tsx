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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useStudents, type Student } from "@/hooks/useStudents";

interface EditStudentDialogProps {
  student: Student | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
  organizationId: string;
}

export function EditStudentDialog({
  student,
  open,
  onOpenChange,
  onSuccess,
  organizationId,
}: EditStudentDialogProps) {
  const { updateStudent, loading } = useStudents({ organizationId, autoFetch: false });

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [parentName, setParentName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [stepen, setStepen] = useState("1");

  // Popuni formu kada se otvori dialog sa podacima učenika
  useEffect(() => {
    if (student && open) {
      setFirstName(student.firstName);
      setLastName(student.lastName);
      setParentName(student.parentName || "");
      setDateOfBirth(student.dateOfBirth ? student.dateOfBirth.split("T")[0] : "");
      setCity(student.city || "");
      setPhone(student.phone || "");
      setStepen(student.stepen.toString());
    }
  }, [student, open]);

  const handleSubmit = async () => {
    if (!student) return;

    if (!firstName.trim() || !lastName.trim()) {
      toast.error("Ime i prezime su obavezna polja");
      return;
    }

    try {
      await updateStudent(student.id, {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        parentName: parentName.trim() || null,
        dateOfBirth: dateOfBirth || null,
        city: city.trim() || null,
        phone: phone.trim() || null,
        stepen: parseInt(stepen),
      });

      toast.success("Učenik uspješno ažuriran!", {
        description: `${firstName} ${lastName}`,
      });

      onOpenChange(false);
      onSuccess();
    } catch {
      toast.error("Greška pri ažuriranju učenika", {
        description: "Molimo pokušajte ponovo",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Uredi učenika</DialogTitle>
          <DialogDescription>
            Ažurirajte podatke o učeniku
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">Ime *</Label>
              <Input
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Ime"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Prezime *</Label>
              <Input
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Prezime"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="parentName">Ime roditelja</Label>
            <Input
              id="parentName"
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              placeholder="Ime oca ili majke"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="dateOfBirth">Datum rođenja</Label>
            <Input
              id="dateOfBirth"
              type="date"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">Grad</Label>
              <Input
                id="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Grad"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Telefon</Label>
              <Input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Telefon"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="stepen">Stepen</Label>
            <Select value={stepen} onValueChange={setStepen}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">I stepen</SelectItem>
                <SelectItem value="2">II stepen</SelectItem>
                <SelectItem value="3">III stepen</SelectItem>
                <SelectItem value="4">IV stepen</SelectItem>
                <SelectItem value="5">V stepen</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={loading}
          >
            Otkaži
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Spremanje..." : "Sačuvaj"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
