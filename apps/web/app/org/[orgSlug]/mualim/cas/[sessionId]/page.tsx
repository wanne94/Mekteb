"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { SessionControls } from "@/components/cas/SessionControls";
import { AttendanceList } from "@/components/cas/AttendanceList";
import { LessonCheckList } from "@/components/cas/LessonCheckList";
import { getSessionById, getRazredById, getMualimById } from "@mekteb/shared";

export default function MualimCasPage({
  params,
}: {
  params: Promise<{ orgSlug: string; sessionId: string }>;
}) {
  const { orgSlug, sessionId } = React.use(params);
  const { session: authSession, isLoading } = useAuth();
  const [refreshKey, setRefreshKey] = React.useState(0);

  const classSession = getSessionById(sessionId);

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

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

  if (!authSession || !classSession) {
    return (
      <>
        <Header role="mualim" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-5xl mx-auto">
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-slate-500">Čas nije pronađen</p>
                <Link href={`/org/${orgSlug}/mualim/raspored`}>
                  <Button className="mt-4" variant="outline">
                    Nazad na raspored
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    );
  }

  const razred = getRazredById(classSession.razredId);
  const mualim = getMualimById(classSession.mualimId);

  const formattedDate = new Date(classSession.sessionDate).toLocaleDateString(
    "bs-BA",
    {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <>
      <Header
        role="mualim"
        userName={`${authSession.firstName} ${authSession.lastName}`}
        orgSlug={orgSlug}
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <Link href={`/org/${orgSlug}/mualim/raspored`}>
              <Button variant="ghost" size="sm" className="mb-4">
                ← Nazad na raspored
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                {razred?.naziv || "Nepoznat razred"}
              </h1>
              <p className="text-slate-600 mt-2">{formattedDate}</p>
            </div>
          </div>

          {/* Session Controls */}
          <div className="mb-6" key={refreshKey}>
            <SessionControls
              session={classSession}
              onSessionUpdated={handleRefresh}
            />
          </div>

          {/* Tabs for Attendance and Lessons */}
          <Tabs defaultValue="prisustvo" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="prisustvo">Prisustvo</TabsTrigger>
              <TabsTrigger value="lekcije">Polaganje lekcija</TabsTrigger>
            </TabsList>

            {/* Prisustvo Tab */}
            <TabsContent value="prisustvo" key={refreshKey}>
              <AttendanceList
                session={classSession}
                userId={authSession.userId}
                onAttendanceUpdated={handleRefresh}
              />
            </TabsContent>

            {/* Lekcije Tab */}
            <TabsContent value="lekcije" key={refreshKey}>
              <LessonCheckList
                session={classSession}
                userId={authSession.userId}
                onLessonUpdated={handleRefresh}
              />
            </TabsContent>
          </Tabs>

          {/* Additional Info Card */}
          <Card className="mt-6">
            <CardContent className="p-4">
              <div className="flex items-center justify-between text-sm">
                <div>
                  <p className="text-slate-600">Mualim</p>
                  <p className="font-medium">
                    {mualim
                      ? `${mualim.firstName} ${mualim.lastName}`
                      : "Nepoznat"}
                  </p>
                </div>
                <div>
                  <p className="text-slate-600">Broj učenika</p>
                  <p className="font-medium">
                    {classSession.expectedStudentIds.length}
                  </p>
                </div>
                <div>
                  <p className="text-slate-600">ID časa</p>
                  <p className="font-medium font-mono text-xs">
                    {classSession.id}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
