"use client";

import React, { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/layout/Header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  getStudentsByMualimId,
  getClassesByMualimId,
} from '@mekteb/shared';
import { ClassesTab } from "@/components/dashboard/mualim/ClassesTab";
import { MessagesTab } from "@/components/dashboard/mualim/MessagesTab";

export default function MualimPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { session, isLoading } = useAuth();
  const mualimId = session?.userId ? parseInt(session.userId.replace('user_', ''), 10) : 1;

  // State za refresh komponenti nakon promjena
  const [refreshKey, setRefreshKey] = useState(0);

  // Učitaj podatke
  const myStudents = getStudentsByMualimId(mualimId);
  const myClasses = getClassesByMualimId(mualimId);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  // Loading state
  if (isLoading) {
    return (
      <>
        <Header
          role="mualim"
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Učitavanje...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        role="mualim"
        userName={session ? `${session.firstName} ${session.lastName}` : undefined}
        userEmail={session?.email}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Mualim Dashboard
            </h1>
            <p className="text-slate-600">
              {session?.firstName} {session?.lastName}
            </p>
          </div>

          {/* Tabs navigacija */}
          <Tabs defaultValue="classes" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="classes">🏫 Razredi</TabsTrigger>
              <TabsTrigger value="messages">💬 Poruke</TabsTrigger>
            </TabsList>

            {/* TAB 1: RAZREDI */}
            <TabsContent value="classes" className="space-y-6">
              <ClassesTab
                key={`classes-${refreshKey}`}
                classes={myClasses}
                students={myStudents}
                mualimId={mualimId}
                orgSlug={orgSlug}
                onClassCreated={handleRefresh}
                onClassUpdated={handleRefresh}
              />
            </TabsContent>

            {/* TAB 2: PORUKE */}
            <TabsContent value="messages" className="space-y-6">
              <MessagesTab
                key={`messages-${refreshKey}`}
                mualimId={mualimId}
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}
