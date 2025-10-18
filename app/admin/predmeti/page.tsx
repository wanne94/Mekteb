"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  subjects,
  subjectCompletions,
  addSubject,
  updateSubject,
  deleteSubject,
  isSubjectInUse,
  type Subject,
} from "@/lib/mockData";

export default function AdminPredmetiPage() {
  // State za dialoge
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  // State za forme
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [deletingSubject, setDeletingSubject] = useState<Subject | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    icon: "",
    lessons: [""] as string[],
  });

  // Resetuj formu
  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      icon: "",
      lessons: [""],
    });
  };

  // Otvori dialog za dodavanje
  const handleOpenAddDialog = () => {
    resetForm();
    setIsAddDialogOpen(true);
  };

  // Otvori dialog za uređivanje
  const handleOpenEditDialog = (subject: Subject) => {
    setEditingSubject(subject);
    setFormData({
      name: subject.name,
      description: subject.description,
      icon: subject.icon,
      lessons: subject.lessons.map((l) => l.title),
    });
    setIsEditDialogOpen(true);
  };

  // Otvori dialog za brisanje
  const handleOpenDeleteDialog = (subject: Subject) => {
    setDeletingSubject(subject);
    setIsDeleteDialogOpen(true);
  };

  // Dodaj novu lekciju
  const handleAddLesson = () => {
    setFormData((prev) => ({
      ...prev,
      lessons: [...prev.lessons, ""],
    }));
  };

  // Ukloni lekciju
  const handleRemoveLesson = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      lessons: prev.lessons.filter((_, i) => i !== index),
    }));
  };

  // Ažuriraj lekciju
  const handleUpdateLesson = (index: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      lessons: prev.lessons.map((l, i) => (i === index ? value : l)),
    }));
  };

  // Sačuvaj novi predmet
  const handleSaveNewSubject = () => {
    if (!formData.name || !formData.icon) {
      alert("Molimo popunite naziv i ikonu predmeta!");
      return;
    }

    const lessons = formData.lessons
      .filter((l) => l.trim() !== "")
      .map((title) => ({ title, completed: false }));

    addSubject(formData.name, formData.description, formData.icon, lessons);
    alert(`Predmet "${formData.name}" uspješno kreiran!`);
    setIsAddDialogOpen(false);
    resetForm();
  };

  // Ažuriraj postojeći predmet
  const handleUpdateSubject = () => {
    if (!editingSubject || !formData.name || !formData.icon) {
      alert("Molimo popunite naziv i ikonu predmeta!");
      return;
    }

    const lessons = formData.lessons
      .filter((l) => l.trim() !== "")
      .map((title, index) => ({
        id: index + 1,
        title,
        completed: false,
      }));

    const success = updateSubject(editingSubject.id, {
      name: formData.name,
      description: formData.description,
      icon: formData.icon,
      lessons,
    });

    if (success) {
      alert(`Predmet "${formData.name}" uspješno ažuriran!`);
      setIsEditDialogOpen(false);
      setEditingSubject(null);
      resetForm();
    } else {
      alert("Greška pri ažuriranju predmeta!");
    }
  };

  // Obriši predmet
  const handleDeleteSubject = () => {
    if (!deletingSubject) return;

    const inUse = isSubjectInUse(deletingSubject.id);

    if (inUse) {
      alert(
        `Ne možete obrisati predmet "${deletingSubject.name}" jer se koristi u razredima ili ima položenih učenika.`
      );
      setIsDeleteDialogOpen(false);
      setDeletingSubject(null);
      return;
    }

    const success = deleteSubject(deletingSubject.id);

    if (success) {
      alert(`Predmet "${deletingSubject.name}" uspješno obrisan!`);
      setIsDeleteDialogOpen(false);
      setDeletingSubject(null);
    } else {
      alert("Greška pri brisanju predmeta!");
    }
  };

  // Izračunaj broj učenika koji su položili svaki predmet
  const getCompletionsCount = (subjectId: number) => {
    return subjectCompletions.filter((sc) => sc.subjectId === subjectId).length;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Upravljanje Predmetima
            </h1>
            <p className="text-slate-600">Dodavanje, uređivanje i brisanje predmeta</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={handleOpenAddDialog} variant="default">
              ➕ Dodaj predmet
            </Button>
            <Button asChild variant="outline">
              <Link href="/admin">← Nazad</Link>
            </Button>
          </div>
        </div>

        {/* Statistika */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Ukupno predmeta</CardTitle>
              <CardDescription>U sistemu</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-slate-900">{subjects.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Ukupno lekcija</CardTitle>
              <CardDescription>Sve lekcije</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-blue-600">
                {subjects.reduce((sum, s) => sum + s.lessons.length, 0)}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Ukupno položenih</CardTitle>
              <CardDescription>Svi predmeti</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-green-600">
                {subjectCompletions.length}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Grid predmeta */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Svi predmeti</h2>

          {subjects.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-slate-500 text-lg mb-4">Nema predmeta u sistemu</p>
                <Button onClick={handleOpenAddDialog}>Dodaj prvi predmet</Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map((subject) => (
                <Card key={subject.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{subject.icon}</span>
                        <div>
                          <CardTitle className="text-lg">{subject.name}</CardTitle>
                          <CardDescription className="text-xs mt-1">
                            ID: {subject.id}
                          </CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-slate-600 line-clamp-2">
                      {subject.description}
                    </p>

                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <p className="text-slate-500">Lekcija:</p>
                        <p className="font-semibold">{subject.lessons.length}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Položilo:</p>
                        <p className="font-semibold text-green-600">
                          {getCompletionsCount(subject.id)}
                        </p>
                      </div>
                      <div>
                        <Badge
                          variant={isSubjectInUse(subject.id) ? "default" : "secondary"}
                        >
                          {isSubjectInUse(subject.id) ? "U upotrebi" : "Neaktivan"}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleOpenEditDialog(subject)}
                      >
                        Uredi
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleOpenDeleteDialog(subject)}
                      >
                        Obriši
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Dialog za dodavanje predmeta */}
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Dodaj novi predmet</DialogTitle>
              <DialogDescription>
                Popunite informacije o novom predmetu
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Naziv predmeta *</Label>
                <Input
                  id="name"
                  placeholder="npr. Akida"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
              </div>

              <div>
                <Label htmlFor="icon">Ikona (emoji) *</Label>
                <Input
                  id="icon"
                  placeholder="📿"
                  value={formData.icon}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, icon: e.target.value }))
                  }
                  maxLength={2}
                />
              </div>

              <div>
                <Label htmlFor="description">Opis</Label>
                <Textarea
                  id="description"
                  placeholder="Opis predmeta..."
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, description: e.target.value }))
                  }
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label>Lekcije</Label>
                  <Button variant="outline" size="sm" onClick={handleAddLesson}>
                    ➕ Dodaj lekciju
                  </Button>
                </div>
                <div className="space-y-2">
                  {formData.lessons.map((lesson, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        placeholder={`Lekcija ${index + 1}`}
                        value={lesson}
                        onChange={(e) => handleUpdateLesson(index, e.target.value)}
                      />
                      {formData.lessons.length > 1 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveLesson(index)}
                        >
                          ✕
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Otkaži
              </Button>
              <Button onClick={handleSaveNewSubject}>Sačuvaj</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Dialog za uređivanje predmeta */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Uredi predmet</DialogTitle>
              <DialogDescription>
                Ažurirajte informacije o predmetu
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-name">Naziv predmeta *</Label>
                <Input
                  id="edit-name"
                  placeholder="npr. Akida"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
              </div>

              <div>
                <Label htmlFor="edit-icon">Ikona (emoji) *</Label>
                <Input
                  id="edit-icon"
                  placeholder="📿"
                  value={formData.icon}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, icon: e.target.value }))
                  }
                  maxLength={2}
                />
              </div>

              <div>
                <Label htmlFor="edit-description">Opis</Label>
                <Textarea
                  id="edit-description"
                  placeholder="Opis predmeta..."
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, description: e.target.value }))
                  }
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label>Lekcije</Label>
                  <Button variant="outline" size="sm" onClick={handleAddLesson}>
                    ➕ Dodaj lekciju
                  </Button>
                </div>
                <div className="space-y-2">
                  {formData.lessons.map((lesson, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        placeholder={`Lekcija ${index + 1}`}
                        value={lesson}
                        onChange={(e) => handleUpdateLesson(index, e.target.value)}
                      />
                      {formData.lessons.length > 1 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveLesson(index)}
                        >
                          ✕
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Otkaži
              </Button>
              <Button onClick={handleUpdateSubject}>Sačuvaj promjene</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Dialog za brisanje predmeta */}
        <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Obriši predmet</DialogTitle>
              <DialogDescription>
                Da li ste sigurni da želite obrisati ovaj predmet?
              </DialogDescription>
            </DialogHeader>

            {deletingSubject && (
              <div className="py-4">
                <div className="p-4 bg-slate-50 rounded-lg border">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{deletingSubject.icon}</span>
                    <div>
                      <p className="font-semibold text-lg">{deletingSubject.name}</p>
                      <p className="text-sm text-slate-500">
                        {deletingSubject.lessons.length} lekcija
                      </p>
                    </div>
                  </div>

                  {isSubjectInUse(deletingSubject.id) ? (
                    <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded">
                      <p className="text-sm text-red-700 font-medium">
                        ⚠️ Upozorenje: Ovaj predmet se koristi u razredima ili ima
                        učenika koji su ga položili. Ne možete ga obrisati.
                      </p>
                    </div>
                  ) : (
                    <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded">
                      <p className="text-sm text-green-700 font-medium">
                        ✓ Ovaj predmet nije u upotrebi i može biti obrisan.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
                Otkaži
              </Button>
              <Button
                variant="destructive"
                onClick={handleDeleteSubject}
                disabled={deletingSubject ? isSubjectInUse(deletingSubject.id) : false}
              >
                Obriši predmet
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
