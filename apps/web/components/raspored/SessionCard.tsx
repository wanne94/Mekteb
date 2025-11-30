"use client";

import * as React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ClassSession } from "@mekteb/shared";
import { getRazredById, getMualimById } from "@mekteb/shared";

interface SessionCardProps {
  session: ClassSession;
  orgSlug: string;
  userRole: "moderator" | "mualim";
}

export function SessionCard({ session, orgSlug, userRole }: SessionCardProps) {
  const razred = getRazredById(session.razredId);
  const mualim = getMualimById(session.mualimId);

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

  const formattedDate = new Date(session.sessionDate).toLocaleDateString("bs-BA", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const baseUrl =
    userRole === "moderator"
      ? `/org/${orgSlug}/moderator/raspored/${session.id}`
      : `/org/${orgSlug}/mualim/cas/${session.id}`;

  return (
    <Link href={baseUrl}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-lg">{razred?.naziv || "Nepoznat razred"}</CardTitle>
              <p className="text-sm text-slate-600 mt-1">{formattedDate}</p>
            </div>
            <Badge className={statusColors[session.status]}>
              {statusLabels[session.status]}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Mualim:</span>
              <span className="font-medium">
                {mualim ? `${mualim.firstName} ${mualim.lastName}` : "Nepoznat"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Učenici:</span>
              <span className="font-medium">{session.expectedStudentIds.length}</span>
            </div>
            {session.notes && (
              <div className="mt-3 pt-3 border-t border-slate-200">
                <p className="text-xs text-slate-500 line-clamp-2">{session.notes}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
