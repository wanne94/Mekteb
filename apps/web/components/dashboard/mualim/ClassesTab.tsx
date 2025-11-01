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
import {
  Razred,
  Student,
  createClass,
  updateClass,
  calculateProgressPercentage,
} from "@mekteb/shared";
import { School, Users, TrendingUp } from "lucide-react";

interface ClassesTabProps {
  classes: Razred[];
  students: Student[];
  mualimId: number;
  orgSlug: string;
  onClassCreated?: () => void;
  onClassUpdated?: () => void;
}

export function ClassesTab({
  classes,
  students,
  mualimId,
  orgSlug,
  onClassCreated,
  onClassUpdated,
}: ClassesTabProps) {
  // State za kreiranje novog razreda
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newClassName, setNewClassName] = useState("");
  const [newClassStepen, setNewClassStepen] = useState<string>("");

  // State za uređivanje razreda
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<Razred | null>(null);
  const [editClassName, setEditClassName] = useState("");
  const [editClassStepen, setEditClassStepen] = useState<string>("");

  const handleCreateClass = () => {
    if (!newClassName || !newClassStepen) {
      alert("Molimo popunite sva polja!");
      return;
    }

    const stepen = parseInt(newClassStepen) as 1 | 2 | 3 | 4 | 5;
    createClass(mualimId, newClassName, stepen);
    alert(`Razred "${newClassName}" uspješno kreiran!`);

    // Reset i zatvori dialog
    setNewClassName("");
    setNewClassStepen("");
    setIsCreateDialogOpen(false);

    // Notify parent component
    onClassCreated?.();
  };

  const handleOpenEditDialog = (razred: Razred) => {
    setEditingClass(razred);
    setEditClassName(razred.naziv);
    setEditClassStepen(razred.stepen.toString());
    setIsEditDialogOpen(true);
  };

  const handleUpdateClass = () => {
    if (!editingClass || !editClassName || !editClassStepen) {
      alert("Molimo popunite sva polja!");
      return;
    }

    const updates = {
      naziv: editClassName,
      stepen: parseInt(editClassStepen) as 1 | 2 | 3 | 4 | 5,
    };

    const success = updateClass(editingClass.id, updates);
    if (success) {
      alert(`Razred "${editClassName}" uspješno ažuriran!`);
      setIsEditDialogOpen(false);
      setEditingClass(null);

      // Notify parent component
      onClassUpdated?.();
    } else {
      alert("Greška pri ažuriranju razreda!");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Moji razredi</h2>
          <p className="text-muted-foreground">Upravljanje razredima i učenicima</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <School className="w-4 h-4 mr-2" />
              Kreiraj novi razred
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Kreiraj novi razred</DialogTitle>
              <DialogDescription>
                Unesite naziv i stepen za novi razred
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="class-name">Naziv razreda</Label>
                <Input
                  id="class-name"
                  placeholder="npr. Razred A"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="class-stepen">Stepen</Label>
                <Select value={newClassStepen} onValueChange={setNewClassStepen}>
                  <SelectTrigger>
                    <SelectValue placeholder="Odaberi stepen" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">I Stepen</SelectItem>
                    <SelectItem value="2">II Stepen</SelectItem>
                    <SelectItem value="3">III Stepen</SelectItem>
                    <SelectItem value="4">IV Stepen</SelectItem>
                    <SelectItem value="5">V Stepen</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Otkaži
              </Button>
              <Button onClick={handleCreateClass}>Kreiraj razred</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Razredi */}
      {classes.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
          <School className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">Nema kreiranih razreda</h3>
          <p className="text-muted-foreground mb-4">
            Kreirajte svoj prvi razred da biste počeli sa radom
          </p>
          <Button onClick={() => setIsCreateDialogOpen(true)}>
            Kreiraj prvi razred
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((razred) => {
            const classStudents = students.filter((s) =>
              razred.studentIds.includes(s.id)
            );
            const avgProgress =
              classStudents.length > 0
                ? Math.round(
                    classStudents.reduce((sum, s) => {
                      return (
                        sum +
                        calculateProgressPercentage(s.stepen, s.progress)
                      );
                    }, 0) / classStudents.length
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
                        {razred.stepen === 1 && "I Stepen"}
                        {razred.stepen === 2 && "II Stepen"}
                        {razred.stepen === 3 && "III Stepen"}
                        {razred.stepen === 4 && "IV Stepen"}
                        {razred.stepen === 5 && "V Stepen"}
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
                        <p className="text-xs text-muted-foreground">Učenici</p>
                        <p className="text-sm font-semibold">{razred.studentIds.length}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-slate-50 rounded">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <div>
                        <p className="text-xs text-muted-foreground">Napredak</p>
                        <p className="text-sm font-semibold">{avgProgress}%</p>
                      </div>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Prosječan napredak razreda</span>
                      <span>{avgProgress}%</span>
                    </div>
                    <Progress value={avgProgress} className="h-2" />
                  </div>

                  {/* Oblasti/Predmeti */}
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-2">
                      Oblasti ({razred.oblastiPredmeti.length})
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {razred.oblastiPredmeti.slice(0, 3).map((oblast, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {oblast.oblastNaziv}
                        </Badge>
                      ))}
                      {razred.oblastiPredmeti.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{razred.oblastiPredmeti.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleOpenEditDialog(razred)}
                    >
                      Uredi
                    </Button>
                    <Button asChild variant="default" size="sm" className="flex-1">
                      <Link href={`/org/${orgSlug}/mualim/razred/${razred.id}`}>
                        Detalji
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
            <DialogTitle>Uredi razred</DialogTitle>
            <DialogDescription>Ažurirajte naziv i stepen razreda</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-class-name">Naziv razreda</Label>
              <Input
                id="edit-class-name"
                value={editClassName}
                onChange={(e) => setEditClassName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="edit-class-stepen">Stepen</Label>
              <Select value={editClassStepen} onValueChange={setEditClassStepen}>
                <SelectTrigger>
                  <SelectValue placeholder="Odaberi stepen" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">I Stepen</SelectItem>
                  <SelectItem value="2">II Stepen</SelectItem>
                  <SelectItem value="3">III Stepen</SelectItem>
                  <SelectItem value="4">IV Stepen</SelectItem>
                  <SelectItem value="5">V Stepen</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Otkaži
            </Button>
            <Button onClick={handleUpdateClass}>Sačuvaj promjene</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
