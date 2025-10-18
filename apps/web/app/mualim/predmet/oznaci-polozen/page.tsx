"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  getStudentsByMualimId,
  subjects,
  markSubjectAsCompleted,
  canCompleteSubject,
  getSubjectCompletionDetails,
  stepenNames,
  issueCertificate as issueCertificateFunc,
  type Student,
} from '@mekteb/shared';

export default function OznaciPolozenPage() {
  // Mock: pretpostavljamo da je mualim ID = 1
  const mualimId = 1;
  const myStudents = getStudentsByMualimId(mualimId);

  // Step state
  const [currentStep, setCurrentStep] = useState(1);

  // Step 1: Odabir predmeta
  const [selectedSubjectId, setSelectedSubjectId] = useState<number | null>(null);

  // Step 2: Odabir učenika
  const [selectedStudents, setSelectedStudents] = useState<Record<number, boolean>>({});

  // Step 3: Unos rezultata
  const [grade, setGrade] = useState<"odlican" | "vrlo-dobar" | "dobar" | "dovoljan">("odlican");
  const [finalScore, setFinalScore] = useState(100);
  const [notes, setNotes] = useState("");
  const [issueCertificate, setIssueCertificate] = useState(true);

  // Confirmation dialog
  const [showConfirmation, setShowConfirmation] = useState(false);

  const selectedSubject = subjects.find((s) => s.id === selectedSubjectId);

  const handleToggleStudent = (studentId: number) => {
    setSelectedStudents((prev) => ({ ...prev, [studentId]: !prev[studentId] }));
  };

  const handleSelectAll = () => {
    const eligible = myStudents.filter((s) => canCompleteSubject(s.id, selectedSubjectId!));
    const allSelected = eligible.reduce(
      (acc, student) => ({ ...acc, [student.id]: true }),
      {}
    );
    setSelectedStudents(allSelected);
  };

  const handleDeselectAll = () => {
    setSelectedStudents({});
  };

  const getStudentStatus = (student: Student) => {
    if (!selectedSubjectId) return "unknown";

    const alreadyCompleted = getSubjectCompletionDetails(student.id, selectedSubjectId);
    if (alreadyCompleted) return "completed";

    const canComplete = canCompleteSubject(student.id, selectedSubjectId);
    return canComplete ? "eligible" : "not-eligible";
  };

  const handleConfirm = () => {
    const studentsToMark = Object.entries(selectedStudents)
      .filter(([, isSelected]) => isSelected)
      .map(([studentId]) => parseInt(studentId));

    studentsToMark.forEach((studentId) => {
      markSubjectAsCompleted(studentId, selectedSubjectId!, mualimId, grade, finalScore, notes);

      // Izdaj sertifikat ako je checkbox-ovan
      if (issueCertificate) {
        issueCertificateFunc(studentId, selectedSubjectId!);
      }
    });

    alert(
      `Uspješno označeno!\n\n${studentsToMark.length} ${
        studentsToMark.length === 1 ? "učenik je označen" : "učenika je označeno"
      } kao položilo/la predmet ${selectedSubject?.name} sa ocjenom "${grade}".`
    );

    // Reset
    setCurrentStep(1);
    setSelectedSubjectId(null);
    setSelectedStudents({});
    setGrade("odlican");
    setFinalScore(100);
    setNotes("");
    setIssueCertificate(true);
    setShowConfirmation(false);
  };

  const handleNext = () => {
    if (currentStep === 1 && !selectedSubjectId) {
      alert("Molimo odaberite predmet!");
      return;
    }

    if (currentStep === 2) {
      const selected = Object.values(selectedStudents).filter(Boolean).length;
      if (selected === 0) {
        alert("Molimo označite bar jednog učenika!");
        return;
      }
    }

    if (currentStep === 3) {
      setShowConfirmation(true);
      return;
    }

    setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Označi položene predmete
            </h1>
            <p className="text-slate-600">
              3-korak wizard za označavanje položenih predmeta
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/mualim">← Nazad</Link>
          </Button>
        </div>

        {/* Progress stepper */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            <div className={`flex items-center ${currentStep >= 1 ? "text-blue-600" : "text-gray-400"}`}>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  currentStep >= 1 ? "bg-blue-600 text-white" : "bg-gray-200"
                }`}
              >
                1
              </div>
              <span className="ml-2 hidden md:inline">Predmet</span>
            </div>

            <div className="w-12 h-1 bg-gray-200">
              <div
                className={`h-full transition-all ${currentStep >= 2 ? "bg-blue-600" : "bg-gray-200"}`}
                style={{ width: currentStep >= 2 ? "100%" : "0%" }}
              />
            </div>

            <div className={`flex items-center ${currentStep >= 2 ? "text-blue-600" : "text-gray-400"}`}>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  currentStep >= 2 ? "bg-blue-600 text-white" : "bg-gray-200"
                }`}
              >
                2
              </div>
              <span className="ml-2 hidden md:inline">Učenici</span>
            </div>

            <div className="w-12 h-1 bg-gray-200">
              <div
                className={`h-full transition-all ${currentStep >= 3 ? "bg-blue-600" : "bg-gray-200"}`}
                style={{ width: currentStep >= 3 ? "100%" : "0%" }}
              />
            </div>

            <div className={`flex items-center ${currentStep >= 3 ? "text-blue-600" : "text-gray-400"}`}>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  currentStep >= 3 ? "bg-blue-600 text-white" : "bg-gray-200"
                }`}
              >
                3
              </div>
              <span className="ml-2 hidden md:inline">Rezultat</span>
            </div>
          </div>
        </div>

        {/* Step 1: Odabir predmeta */}
        {currentStep === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Korak 1: Odaberite predmet</CardTitle>
              <CardDescription>Izaberite predmet koji želite označiti kao položen</CardDescription>
            </CardHeader>
            <CardContent>
              <Select
                value={selectedSubjectId?.toString() || ""}
                onValueChange={(value) => setSelectedSubjectId(parseInt(value))}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Odaberite predmet..." />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject.id} value={subject.id.toString()}>
                      <span className="flex items-center gap-2">
                        <span>{subject.icon}</span>
                        <span>{subject.name}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {selectedSubject && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-900">
                    <strong>Opis:</strong> {selectedSubject.description}
                  </p>
                  <p className="text-sm text-blue-700 mt-2">
                    <strong>Lekcije:</strong> {selectedSubject.lessons.length} lekcija ukupno
                  </p>
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <Button onClick={handleNext} disabled={!selectedSubjectId}>
                  Sljedeći korak →
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Odabir učenika */}
        {currentStep === 2 && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Korak 2: Odaberite učenike</CardTitle>
                  <CardDescription>
                    Označite učenike koji su položili predmet {selectedSubject?.name}
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleSelectAll}>
                    Označi sve dostupne
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleDeselectAll}>
                    Poništi sve
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Lista učenika */}
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {myStudents.map((student) => {
                  const status = getStudentStatus(student);

                  return (
                    <div
                      key={student.id}
                      className={`flex items-center justify-between p-3 rounded-lg border ${
                        status === "completed"
                          ? "border-green-300 bg-green-50"
                          : status === "eligible"
                          ? "border-yellow-300 bg-yellow-50 hover:bg-yellow-100"
                          : "border-gray-200 bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id={`student-${student.id}`}
                          checked={selectedStudents[student.id] || false}
                          onCheckedChange={() => handleToggleStudent(student.id)}
                          disabled={status === "completed" || status === "not-eligible"}
                        />
                        <label
                          htmlFor={`student-${student.id}`}
                          className={`text-sm font-medium cursor-pointer ${
                            status === "completed" ? "text-green-700" : ""
                          }`}
                        >
                          {student.firstName} {student.lastName}
                        </label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">
                          {stepenNames[student.stepen as keyof typeof stepenNames]}
                        </Badge>
                        {status === "completed" && (
                          <Badge className="bg-green-600 text-white">✓ Položio/la</Badge>
                        )}
                        {status === "eligible" && (
                          <Badge className="bg-yellow-600 text-white">⚠️ Može polagati</Badge>
                        )}
                        {status === "not-eligible" && (
                          <Badge className="bg-red-600 text-white">✗ Ne može još</Badge>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm text-slate-600 mb-4">
                  Odabrano učenika:{" "}
                  <span className="font-bold text-blue-600">
                    {Object.values(selectedStudents).filter(Boolean).length}
                  </span>
                </p>
                <div className="flex justify-between">
                  <Button variant="outline" onClick={handleBack}>
                    ← Nazad
                  </Button>
                  <Button onClick={handleNext}>Sljedeći korak →</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Unos rezultata */}
        {currentStep === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>Korak 3: Unesite rezultate i odobrite</CardTitle>
              <CardDescription>
                Unesite ocjenu, konačan rezultat i napomene
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Ocjena */}
              <div>
                <Label htmlFor="grade">Ocjena</Label>
                <Select value={grade} onValueChange={(value: "odlican" | "vrlo-dobar" | "dobar" | "dovoljan") => setGrade(value)}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="odlican">🥇 Odličan (95-100%)</SelectItem>
                    <SelectItem value="vrlo-dobar">🥈 Vrlo dobar (85-94%)</SelectItem>
                    <SelectItem value="dobar">🥉 Dobar (70-84%)</SelectItem>
                    <SelectItem value="dovoljan">Dovoljan (60-69%)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Konačan rezultat */}
              <div>
                <Label htmlFor="finalScore">Konačan rezultat (%)</Label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    id="finalScore"
                    min="0"
                    max="100"
                    value={finalScore}
                    onChange={(e) => setFinalScore(parseInt(e.target.value))}
                    className="flex-1"
                  />
                  <span className="text-2xl font-bold text-blue-600 w-16 text-right">
                    {finalScore}%
                  </span>
                </div>
              </div>

              {/* Napomene */}
              <div>
                <Label htmlFor="notes">Napomene (opcionalno)</Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Unesite dodatne napomene..."
                  rows={4}
                />
              </div>

              {/* Izdavanje sertifikata */}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="issueCertificate"
                  checked={issueCertificate}
                  onCheckedChange={(checked) => setIssueCertificate(checked as boolean)}
                />
                <label
                  htmlFor="issueCertificate"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Automatski izdaj sertifikat
                </label>
              </div>

              <div className="pt-4 border-t flex justify-between">
                <Button variant="outline" onClick={handleBack}>
                  ← Nazad
                </Button>
                <Button onClick={handleNext} size="lg" className="bg-green-600 hover:bg-green-700">
                  Potvrdi i označi ✓
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Confirmation Dialog */}
        <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Potvrdite označavanje položenog predmeta</DialogTitle>
              <DialogDescription>
                Molimo provjerite sve podatke prije potvrde.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <p className="text-sm font-medium text-gray-700">Predmet:</p>
                <p className="text-lg font-bold">{selectedSubject?.name}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Broj učenika:</p>
                <p className="text-lg font-bold">
                  {Object.values(selectedStudents).filter(Boolean).length}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Ocjena:</p>
                <p className="text-lg font-bold">{grade}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Konačan rezultat:</p>
                <p className="text-lg font-bold">{finalScore}%</p>
              </div>
              {notes && (
                <div>
                  <p className="text-sm font-medium text-gray-700">Napomene:</p>
                  <p className="text-sm">{notes}</p>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowConfirmation(false)}>
                Otkaži
              </Button>
              <Button onClick={handleConfirm} className="bg-green-600 hover:bg-green-700">
                Potvrdi i označi
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
