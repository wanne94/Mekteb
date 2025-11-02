"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { SessionCard } from "@/components/raspored/SessionCard";
import {
  getAllSessions,
  getSessionsByOrganizationId,
  getSessionsByStatus,
  getUpcomingSessions,
} from "@mekteb/shared";

export default function ModeratorRasporedPage({
  params,
}: {
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = React.use(params);
  const { session, isLoading } = useAuth();

  if (isLoading) {
    return (
      <>
        <Header role="moderator" orgSlug={orgSlug} />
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

  const organizationId = session.organizationId;
  const allSessions = getSessionsByOrganizationId(organizationId);
  const upcomingSessions = getUpcomingSessions(organizationId);
  const scheduledSessions = allSessions.filter((s) => s.status === "scheduled");
  const inProgressSessions = allSessions.filter((s) => s.status === "in_progress");
  const completedSessions = allSessions.filter((s) => s.status === "completed");

  return (
    <>
      <Header
        role="moderator"
        userName={`${session.firstName} ${session.lastName}`}
        orgSlug={orgSlug}
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header section */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">Raspored časova</h1>
                <p className="text-slate-600 mt-2">
                  Pregledajte i upravljajte svim zakazanim časovima
                </p>
              </div>
              <Link href={`/org/${orgSlug}/moderator/raspored/zakazi`}>
                <Button>+ Zakaži novi čas</Button>
              </Link>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">
                  Ukupno časova
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">
                  {allSessions.length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">
                  Zakazani
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  {scheduledSessions.length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">
                  U toku
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {inProgressSessions.length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">
                  Završeni
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-600">
                  {completedSessions.length}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="nadolazeci" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="nadolazeci">
                Nadolazeći ({upcomingSessions.length})
              </TabsTrigger>
              <TabsTrigger value="zakazani">
                Zakazani ({scheduledSessions.length})
              </TabsTrigger>
              <TabsTrigger value="utoku">U toku ({inProgressSessions.length})</TabsTrigger>
              <TabsTrigger value="zavrseni">
                Završeni ({completedSessions.length})
              </TabsTrigger>
            </TabsList>

            {/* Nadolazeći časovi */}
            <TabsContent value="nadolazeci">
              {upcomingSessions.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-slate-500">Nema nadolazećih časova</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
            </TabsContent>

            {/* Zakazani časovi */}
            <TabsContent value="zakazani">
              {scheduledSessions.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-slate-500">Nema zakazanih časova</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {scheduledSessions.map((session) => (
                    <SessionCard
                      key={session.id}
                      session={session}
                      orgSlug={orgSlug}
                      userRole="moderator"
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            {/* U toku */}
            <TabsContent value="utoku">
              {inProgressSessions.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-slate-500">Nema časova u toku</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {inProgressSessions.map((session) => (
                    <SessionCard
                      key={session.id}
                      session={session}
                      orgSlug={orgSlug}
                      userRole="moderator"
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Završeni časovi */}
            <TabsContent value="zavrseni">
              {completedSessions.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-slate-500">Nema završenih časova</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {completedSessions.map((session) => (
                    <SessionCard
                      key={session.id}
                      session={session}
                      orgSlug={orgSlug}
                      userRole="moderator"
                    />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}
