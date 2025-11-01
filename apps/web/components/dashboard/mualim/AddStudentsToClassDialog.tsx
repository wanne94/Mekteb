"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, UserPlus } from "lucide-react";
import { toast } from "sonner";
import {
  getUnassignedStudents,
  addStudentToClass,
  stepenNames,
} from "@mekteb/shared";

interface AddStudentsToClassDialogProps {
  classId: number;
  onStudentAdded?: () => void;
}

export function AddStudentsToClassDialog({
  classId,
  onStudentAdded,
}: AddStudentsToClassDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [unassignedStudents, setUnassignedStudents] = useState(() =>
    getUnassignedStudents()
  );

  const handleAddStudent = (studentId: number, studentName: string) => {
    const success = addStudentToClass(studentId, classId);

    if (success) {
      toast.success("Učenik dodan u razred!", {
        description: `${studentName} je uspješno dodan u razred.`,
      });

      // Refresh listu nesvrstanih učenika
      setUnassignedStudents(getUnassignedStudents());

      // Pozovi callback za refresh parent komponente
      if (onStudentAdded) {
        onStudentAdded();
      }

      // Ako nema više učenika, zatvori dialog
      const remainingStudents = getUnassignedStudents();
      if (remainingStudents.length === 0) {
        setIsOpen(false);
      }
    } else {
      toast.error("Greška prilikom dodavanja učenika", {
        description: "Molimo pokušajte ponovo.",
      });
    }
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open) {
      // Refresh listu kada se otvori dialog
      setUnassignedStudents(getUnassignedStudents());
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Dodaj učenike
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Dodaj učenike u razred</DialogTitle>
          <DialogDescription>
            Odaberite učenike koji nisu dodijeljeni nijednom razredu
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          {unassignedStudents.length === 0 ? (
            <Card>
              <CardContent className="py-12">
                <div className="text-center">
                  <UserPlus className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">
                    Nema nesvrstanih učenika
                  </h3>
                  <p className="text-muted-foreground">
                    Svi učenici su već dodijeljeni u razrede.
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-slate-600 mb-4">
                Ukupno nesvrstanih učenika: {unassignedStudents.length}
              </p>
              {unassignedStudents.map((student) => (
                <Card
                  key={student.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
                            <span className="text-sm font-bold text-slate-600">
                              {student.firstName.charAt(0)}
                              {student.lastName.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">
                              {student.firstName} {student.lastName}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {
                                  stepenNames[
                                    student.stepen as keyof typeof stepenNames
                                  ]
                                }
                              </Badge>
                              <span className="text-xs text-slate-600">
                                {student.parentName} (otac)
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        onClick={() =>
                          handleAddStudent(
                            student.id,
                            `${student.firstName} ${student.lastName}`
                          )
                        }
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Dodaj
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Zatvori
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
