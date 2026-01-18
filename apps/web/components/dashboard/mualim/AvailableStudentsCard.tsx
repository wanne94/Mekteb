"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { useUnassignedStudents } from "@/hooks/useUnassignedStudents";
import { formatDateStandard } from "@/lib/utils/dateUtils";
import { Loader2, UserPlus, Users } from "lucide-react";

interface AvailableStudentsCardProps {
  organizationId: string;
  razredId: string;
  razredStepen: number;
  onStudentAdded?: () => void;
}

export function AvailableStudentsCard({
  organizationId,
  razredId,
  razredStepen,
  onStudentAdded,
}: AvailableStudentsCardProps) {
  const [confirmDialogOpen, setConfirmDialogOpen] = React.useState(false);
  const [selectedStudent, setSelectedStudent] = React.useState<{
    id: string;
    firstName: string;
    lastName: string;
  } | null>(null);
  const [assigning, setAssigning] = React.useState(false);

  const { students, loading, fetchUnassigned, assignToRazred } = useUnassignedStudents({
    organizationId,
    stepen: razredStepen,
  });

  React.useEffect(() => {
    fetchUnassigned();
  }, [fetchUnassigned]);

  const handleAssign = async () => {
    if (!selectedStudent) return;

    setAssigning(true);
    try {
      await assignToRazred(selectedStudent.id, razredId);
      setConfirmDialogOpen(false);
      setSelectedStudent(null);
      onStudentAdded?.();
    } catch {
      alert("Greska pri dodjeli ucenika");
    } finally {
      setAssigning(false);
    }
  };

  const openConfirmDialog = (student: { id: string; firstName: string; lastName: string }) => {
    setSelectedStudent(student);
    setConfirmDialogOpen(true);
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-6 text-center">
          <Loader2 className="w-6 h-6 animate-spin mx-auto" />
        </CardContent>
      </Card>
    );
  }

  if (students.length === 0) {
    return null; // Ne prikazuj karticu ako nema dostupnih ucenika
  }

  return (
    <>
      <Card className="border-2 border-orange-100">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-orange-500" />
                Dostupni ucenici
              </CardTitle>
              <CardDescription>
                Nesvrstani ucenici stepena {razredStepen} koje mozete dodati u razred
              </CardDescription>
            </div>
            <Badge variant="secondary">{students.length}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {students.slice(0, 5).map((student) => (
              <div
                key={student.id}
                className="flex items-center justify-between p-2 bg-slate-50 rounded-lg"
              >
                <div>
                  <span className="font-medium">
                    {student.firstName} {student.lastName}
                  </span>
                  <span className="text-sm text-slate-500 ml-2">
                    (upisan: {formatDateStandard(student.createdAt)})
                  </span>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => openConfirmDialog(student)}
                >
                  <UserPlus className="w-4 h-4 mr-1" />
                  Dodaj
                </Button>
              </div>
            ))}
            {students.length > 5 && (
              <p className="text-sm text-slate-500 text-center pt-2">
                i jos {students.length - 5} ucenika...
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Dialog za potvrdu */}
      <Dialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dodaj ucenika u razred</DialogTitle>
            <DialogDescription>
              {selectedStudent && (
                <>
                  Da li zelite dodati ucenika{" "}
                  <strong>
                    {selectedStudent.firstName} {selectedStudent.lastName}
                  </strong>{" "}
                  u ovaj razred?
                </>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setConfirmDialogOpen(false)}
            >
              Odustani
            </Button>
            <Button onClick={handleAssign} disabled={assigning}>
              {assigning && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Dodaj u razred
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
