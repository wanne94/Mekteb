"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { ClassSession } from "@mekteb/shared";
import { startSession, completeSession } from "@mekteb/shared";

interface SessionControlsProps {
  session: ClassSession;
  onSessionUpdated: () => void;
}

export function SessionControls({
  session,
  onSessionUpdated,
}: SessionControlsProps) {
  const [isStarting, setIsStarting] = React.useState(false);
  const [isCompleting, setIsCompleting] = React.useState(false);

  const handleStartSession = () => {
    if (
      confirm("Da li želite započeti ovaj čas? Status će se promijeniti na 'U toku'.")
    ) {
      setIsStarting(true);
      try {
        startSession(session.id);
        alert("Čas je uspješno započet!");
        onSessionUpdated();
      } catch (error: any) {
        alert(error.message || "Greška prilikom početka časa");
      } finally {
        setIsStarting(false);
      }
    }
  };

  const handleCompleteSession = () => {
    if (
      confirm(
        "Da li želite završiti ovaj čas? Status će se promijeniti na 'Završen' i više nećete moći označavati prisustvo ili lekcije."
      )
    ) {
      setIsCompleting(true);
      try {
        completeSession(session.id);
        alert("Čas je uspješno završen!");
        onSessionUpdated();
      } catch (error: any) {
        alert(error.message || "Greška prilikom završavanja časa");
      } finally {
        setIsCompleting(false);
      }
    }
  };

  const statusColors = {
    scheduled: "bg-blue-100 text-blue-800",
    in_progress: "bg-green-100 text-green-800",
    completed: "bg-gray-100 text-gray-800",
    cancelled: "bg-red-100 text-red-800",
  };

  const statusLabels = {
    scheduled: "Zakazan",
    in_progress: "U toku",
    completed: "Završen",
    cancelled: "Otkazan",
  };

  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
      <div>
        <p className="text-sm text-slate-600 mb-1">Status časa</p>
        <Badge className={statusColors[session.status]}>
          {statusLabels[session.status]}
        </Badge>
      </div>

      <div className="flex gap-3">
        {session.status === "scheduled" && (
          <Button onClick={handleStartSession} disabled={isStarting}>
            {isStarting ? "Započinjem..." : "Započni čas"}
          </Button>
        )}

        {session.status === "in_progress" && (
          <Button onClick={handleCompleteSession} disabled={isCompleting}>
            {isCompleting ? "Završavam..." : "Završi čas"}
          </Button>
        )}

        {session.status === "completed" && (
          <p className="text-slate-600 text-sm">Čas je završen</p>
        )}
      </div>
    </div>
  );
}
