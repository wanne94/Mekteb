"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { SessionCard } from "@/components/raspored/SessionCard";
import {
  getChildrenByParentId,
  getSessionsByOrganizationId,
} from "@mekteb/shared";

export default function RoditeljRasporedPage({
  params,
}: {
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = React.use(params);
  const { session, isLoading } = useAuth();

  if (isLoading) {
    return (
      <>
        <Header role="parent" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Učitavanje...</p>
          </div>
        </div>
      </>
    );
  }

  if (!session) {
    return null;
  }

  const parentId = parseInt(session.userId.replace("user_", ""), 10);
  const children = getChildrenByParentId(parentId);
  const allSessions = getSessionsByOrganizationId(session.organizationId);

  // Filter sessions that include at least one of parent's children
  const relevantSessions = allSessions.filter((s) =>
    s.expectedStudentIds.some((studentId) =>
      children.some((child) => child.id === studentId)
    )
  );

  const upcomingSessions = relevantSessions.filter((s) => {
    const today = new Date().toISOString().split("T")[0];
    return s.status === "scheduled" && s.sessionDate >= today;
  });

  return (
    <>
      <Header
        role="parent"
        userName={`${session.firstName} ${session.lastName}`}
        orgSlug={orgSlug}
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">
              Raspored časova
            </h1>
            <p className="text-slate-600 mt-2">
              Raspored časova za vašu djecu
            </p>
          </div>

          {/* Stats */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg">Pregled</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-blue-600">
                    {upcomingSessions.length}
                  </p>
                  <p className="text-sm text-slate-600">Nadolazeći časovi</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">
                    {children.length}
                  </p>
                  <p className="text-sm text-slate-600">Djeca</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sessions list */}
          {upcomingSessions.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-slate-500">Nema nadolazećih časova</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcomingSessions.map((session) => (
                <SessionCard
                  key={session.id}
                  session={session}
                  orgSlug={orgSlug}
                  userRole="moderator"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
