"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { apiClient } from "@/lib/api/client";
import { Loader2, ArrowUp, GraduationCap, Check } from "lucide-react";

interface StudentAdvanceButtonProps {
  studentId: string;
  mualimId: string;
  onAdvanced?: () => void;
}

interface CompletionStatus {
  studentId: string;
  studentName: string;
  currentStepen: number;
  currentStepenName: string;
  nextStepen: number | null;
  nextStepenName: string | null;
  completedCount: number;
  totalCount: number;
  isComplete: boolean;
  canAdvance: boolean;
  canGraduate: boolean;
  status: string;
}

export function StudentAdvanceButton({
  studentId,
  mualimId,
  onAdvanced,
}: StudentAdvanceButtonProps) {
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [advancing, setAdvancing] = React.useState(false);
  const [completionStatus, setCompletionStatus] = React.useState<CompletionStatus | null>(null);

  // Dohvati status zavrsetka stepena
  const checkCompletion = async () => {
    setLoading(true);
    try {
      const data = await apiClient.get<CompletionStatus>(`/api/students/${studentId}/advance`);
      setCompletionStatus(data);
      setDialogOpen(true);
    } catch (error) {
      console.error("Greska pri provjeri statusa:", error);
      alert("Greska pri provjeri statusa napredovanja");
    } finally {
      setLoading(false);
    }
  };

  // Unaprijedi na sljedeci stepen
  const handleAdvance = async () => {
    if (!completionStatus) return;

    setAdvancing(true);
    try {
      await apiClient.post(`/api/students/${studentId}/advance`, { mualimId });
      setDialogOpen(false);
      onAdvanced?.();
    } catch (error) {
      console.error("Greska pri napredovanju:", error);
      alert("Greska pri napredovanju ucenika");
    } finally {
      setAdvancing(false);
    }
  };

  // Proglasi zavrsenim (graduate)
  const handleGraduate = async () => {
    if (!completionStatus) return;

    setAdvancing(true);
    try {
      await apiClient.post(`/api/students/${studentId}/graduate`, { mualimId });
      setDialogOpen(false);
      onAdvanced?.();
      alert(`${completionStatus.studentName} je uspjesno zavrsio/la mekteb!`);
    } catch (error) {
      console.error("Greska pri zavrsetku:", error);
      alert("Greska pri proglasenju ucenika zavrsenim");
    } finally {
      setAdvancing(false);
    }
  };

  const progressPercentage = completionStatus
    ? Math.round((completionStatus.completedCount / completionStatus.totalCount) * 100)
    : 0;

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={checkCompletion}
        disabled={loading}
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <>
            <ArrowUp className="w-4 h-4 mr-1" />
            Napredovanje
          </>
        )}
      </Button>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Status napredovanja</DialogTitle>
            <DialogDescription>
              {completionStatus?.studentName}
            </DialogDescription>
          </DialogHeader>

          {completionStatus && (
            <div className="space-y-4 py-4">
              {/* Trenutni stepen */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Trenutni stepen:</span>
                <Badge variant="secondary">{completionStatus.currentStepenName}</Badge>
              </div>

              {/* Progres */}
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-slate-500">Progres:</span>
                  <span>
                    {completionStatus.completedCount} / {completionStatus.totalCount} ({progressPercentage}%)
                  </span>
                </div>
                <Progress value={progressPercentage} className="h-2" />
              </div>

              {/* Status */}
              <div className="flex items-center gap-2">
                {completionStatus.isComplete ? (
                  <Badge className="bg-green-100 text-green-800">
                    <Check className="w-3 h-3 mr-1" />
                    Stepen zavrsen
                  </Badge>
                ) : (
                  <Badge variant="outline">U toku</Badge>
                )}
              </div>

              {/* Informacija o sljedecem koraku */}
              {completionStatus.isComplete && (
                <div className="p-3 bg-slate-50 rounded-lg">
                  {completionStatus.canAdvance && (
                    <p className="text-sm">
                      Ucenik moze napredovati na{" "}
                      <strong>{completionStatus.nextStepenName}</strong>
                    </p>
                  )}
                  {completionStatus.canGraduate && (
                    <p className="text-sm flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-green-600" />
                      Ucenik je spreman za zavrsetak mekteba!
                    </p>
                  )}
                </div>
              )}

              {!completionStatus.isComplete && (
                <p className="text-sm text-slate-500">
                  Ucenik mora zavrsiti sve stavke trenutnog stepena prije napredovanja.
                </p>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Zatvori
            </Button>

            {completionStatus?.canAdvance && (
              <Button onClick={handleAdvance} disabled={advancing}>
                {advancing && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                <ArrowUp className="w-4 h-4 mr-1" />
                Unaprijedi na {completionStatus.nextStepenName}
              </Button>
            )}

            {completionStatus?.canGraduate && (
              <Button
                onClick={handleGraduate}
                disabled={advancing}
                className="bg-green-600 hover:bg-green-700"
              >
                {advancing && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                <GraduationCap className="w-4 h-4 mr-1" />
                Proglasi zavrsenim
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
