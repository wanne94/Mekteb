"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { SessionsList } from "@/components/raspored/SessionsList";
import {
  getSessionsByMualimId,
  getTodaysSessionsByMualimId,
  getUpcomingSessions,
} from "@mekteb/shared";

export default function MualimRasporedPage({
  params,
}: {
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = React.use(params);
  const { session, isLoading } = useAuth();

  if (isLoading) {
    return (
      <>
        <Header role="mualim" orgSlug={orgSlug} />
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

  // Parse mualim ID from user ID
  const mualimId = parseInt(session.userId.replace("user_", ""), 10);

  const allMySessions = getSessionsByMualimId(mualimId);
  const todaysSessions = getTodaysSessionsByMualimId(mualimId);
  const upcomingSessions = getUpcomingSessions(session.organizationId).filter(
    (s) => s.mualimId === mualimId
  );
  const completedSessions = allMySessions.filter(
    (s) => s.status === "completed"
  );

  return (
    <>
      <Header
        role="mualim"
        userName={`${session.firstName} ${session.lastName}`}
        orgSlug={orgSlug}
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Moji časovi</h1>
            <p className="text-slate-600 mt-2">
              Pregledajte raspored i upravljajte svojim časovima
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">
                  Današnji časovi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {todaysSessions.length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">
                  Nadolazeći časovi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  {upcomingSessions.length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">
                  Završeni časovi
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
          <Tabs defaultValue="danas" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="danas">
                Danas ({todaysSessions.length})
              </TabsTrigger>
              <TabsTrigger value="nadolazeci">
                Nadolazeći ({upcomingSessions.length})
              </TabsTrigger>
              <TabsTrigger value="zavrseni">
                Završeni ({completedSessions.length})
              </TabsTrigger>
            </TabsList>

            {/* Današnji časovi */}
            <TabsContent value="danas">
              <SessionsList sessions={todaysSessions} orgSlug={orgSlug} />
            </TabsContent>

            {/* Nadolazeći časovi */}
            <TabsContent value="nadolazeci">
              <SessionsList sessions={upcomingSessions} orgSlug={orgSlug} />
            </TabsContent>

            {/* Završeni časovi */}
            <TabsContent value="zavrseni">
              <SessionsList sessions={completedSessions} orgSlug={orgSlug} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}
