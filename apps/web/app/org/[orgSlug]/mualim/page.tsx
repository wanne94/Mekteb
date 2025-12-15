"use client";

import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRazredi } from "@/hooks/useRazredi";
import { useMualims } from "@/hooks/useMualims";
import { Header } from "@/components/layout/Header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ClassesTab } from "@/components/dashboard/mualim/ClassesTab";
import { MessagesTab } from "@/components/dashboard/mualim/MessagesTab";
import { NaredniTerminCard } from "@/components/shared/NaredniTerminCard";
import { useLanguage } from "@/lib/contexts/LanguageContext";

export default function MualimPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { t } = useLanguage();
  const { session, isLoading, getOrganizationIdBySlug } = useAuth();
  const { getMualimByUserId } = useMualims();
  const getMualimByUserIdRef = useRef(getMualimByUserId);
  getMualimByUserIdRef.current = getMualimByUserId;

  // Get current user's mualim ID and organization ID from session
  const userId = session?.user?.id;
  const [mualimId, setMualimId] = useState<string | null>(null);
  // Get organizationId from URL slug
  const organizationId = getOrganizationIdBySlug(orgSlug);

  useEffect(() => {
    async function fetchMualimId() {
      if (userId && organizationId) {
        // Fetch the actual mualim record for this user
        try {
          console.log('Fetching mualim for userId:', userId, 'organizationId:', organizationId);
          const mualim = await getMualimByUserIdRef.current(userId, organizationId);
          if (mualim) {
            console.log('Found mualim:', mualim.id);
            setMualimId(mualim.id);
          }
        } catch (error) {
          // Mualim not found - might be logged in with different user type
          console.log('Mualim not found for this user in this organization');
        }
      }
    }
    fetchMualimId();
  }, [userId, organizationId]);

  const { razredi: myClasses, loading: razrediLoading } = useRazredi({
    organizationId: organizationId || undefined,
    mualimId: mualimId || undefined,
    autoFetch: !!organizationId && !!mualimId,
  });

  // State za refresh komponenti nakon promjena
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  // Loading state
  const loading = isLoading || razrediLoading || !mualimId || !organizationId;

  if (loading) {
    return (
      <>
        <Header
          role="mualim"
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">{t("common.loading")}</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        role="mualim"
        userName={session?.user ? `${session.user.name}` : undefined}
        userEmail={session?.user?.email}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {t("mualimDashboard.title")}
            </h1>
            <p className="text-slate-600">
              {session?.user?.name}
            </p>
          </div>

          {/* Naredni termin - statistika odsustva */}
          <NaredniTerminCard
            organizationId={organizationId}
            mualimId={mualimId}
          />

          {/* Tabs navigacija */}
          <Tabs defaultValue="classes" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="classes">🏫 {t("mualimDashboard.tabs.classes")}</TabsTrigger>
              <TabsTrigger value="messages">💬 {t("mualimDashboard.tabs.messages")}</TabsTrigger>
            </TabsList>

            {/* TAB 1: RAZREDI */}
            <TabsContent value="classes" className="space-y-6">
              <ClassesTab
                key={`classes-${refreshKey}`}
                classes={myClasses}
                mualimId={mualimId}
                organizationId={organizationId}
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
                organizationId={organizationId}
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}
