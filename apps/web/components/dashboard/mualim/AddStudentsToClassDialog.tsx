"use client";

import { useState, useMemo, useEffect } from "react";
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
import { EmptyState } from "@/components/shared/EmptyState";
import { Plus, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { useStudents, type Student } from "@/hooks/useStudents";
import { getStepenLabel } from "@/lib/constants";

interface AddStudentsToClassDialogProps {
  classId: string;
  organizationId: string;
  mualimId: string;
  onStudentAdded?: () => void;
}

export function AddStudentsToClassDialog({
  classId,
  organizationId,
  mualimId,
  onStudentAdded,
}: AddStudentsToClassDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { students, fetchStudents, updateStudent } = useStudents({
    organizationId,
    autoFetch: false,
  });

  // Filter unassigned students (mualimId is null)
  const unassignedStudents = useMemo(() => {
    return students.filter(student => !student.mualimId);
  }, [students]);

  // Fetch students when dialog opens
  useEffect(() => {
    if (isOpen) {
      fetchStudents();
    }
  }, [isOpen, fetchStudents]);

  const handleAddStudent = async (studentId: string, studentName: string) => {
    try {
      // Assign student to mualim (which also assigns to class)
      await updateStudent(studentId, {
        mualimId: mualimId,
      });

      toast.success("Učenik dodan u razred!", {
        description: `${studentName} je uspješno dodan u razred.`,
      });

      // Refresh student list
      await fetchStudents();

      // Notify parent component
      onStudentAdded?.();

      // Close dialog if no more unassigned students
      if (unassignedStudents.length <= 1) {
        setIsOpen(false);
      }
    } catch (error) {
      toast.error("Greška prilikom dodavanja učenika", {
        description: error instanceof Error ? error.message : "Molimo pokušajte ponovo.",
      });
    }
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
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
            <EmptyState
              icon={UserPlus}
              title="Nema nesvrstanih učenika"
              description="Svi učenici su već dodijeljeni u razrede."
              variant="card"
            />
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
                                {getStepenLabel(student.stepen)}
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
