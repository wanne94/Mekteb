"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";
import { useMessages } from "@/hooks/useMessages";
import { useOdsustva } from "@/hooks/useOdsustva";
import { Header } from "@/components/layout/Header";
import { formatDateTime } from "@/lib/utils/dateUtils";
import { apiClient } from "@/lib/api/client";
import { NajaviOdsustvoDialog } from "@/components/shared/NajaviOdsustvoDialog";
import { CalendarOff, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { bs, de } from "date-fns/locale";
import { useLanguage } from "@/lib/contexts/LanguageContext";

// Tipovi
interface Mualim {
  id: string;
  firstName: string;
  lastName: string;
}

interface Child {
  id: string;
  firstName: string;
  lastName: string;
  stepen: number;
  progress: Record<string, unknown>;
  mualim?: Mualim | null;
}

interface ParentData {
  id: string;
  firstName: string;
  lastName: string;
  children: Child[];
}

// Helper za nazive stepena - bit će lokaliziran u komponenti

// Helper za izračun napretka
function calculateProgressPercentage(stepen: number, progress: Record<string, unknown>): number {
  if (!progress || typeof progress !== 'object') return 0;

  const progressObj = progress as Record<string, { completed?: boolean; percentage?: number }>;
  const values = Object.values(progressObj);

  if (values.length === 0) return 0;

  let totalPercent = 0;
  for (const val of values) {
    if (val?.completed) {
      totalPercent += 100;
    } else if (typeof val?.percentage === 'number') {
      totalPercent += val.percentage;
    }
  }

  return Math.round(totalPercent / values.length);
}

export default function RoditeljPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { t, locale } = useLanguage();
  const { user, session, isLoading, getOrganizationIdBySlug } = useAuth();

  // Lokalizirani nazivi stepena
  const stepenNames: Record<number, string> = {
    1: String(t("roditeljDashboard.stepenNames.1")),
    2: String(t("roditeljDashboard.stepenNames.2")),
    3: String(t("roditeljDashboard.stepenNames.3")),
    4: String(t("roditeljDashboard.stepenNames.4")),
  };

  // Date locale za formatiranje
  const dateLocale = locale === "de" ? de : bs;

  const [parentData, setParentData] = useState<ParentData | null>(null);
  const [dataLoading, setDataLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [odsustvoDialogOpen, setOdsustvoDialogOpen] = useState(false);
  const [odsustvoLoading, setOdsustvoLoading] = useState(false);
  const [selectedChildForOdsustvo, setSelectedChildForOdsustvo] = useState<Child | null>(null);

  const organizationId = getOrganizationIdBySlug(orgSlug);
  const userId = user?.id;

  // Fetch parent data with children
  useEffect(() => {
    async function fetchParentData() {
      if (!organizationId || !userId) return;

      try {
        setDataLoading(true);
        setError(null);

        const data = await apiClient.get<ParentData>(
          `/parents?organizationId=${organizationId}&userId=${userId}`
        );

        setParentData(data);
      } catch (err) {
        console.error('Error fetching parent data:', err);
        setError(String(t("roditeljDashboard.loadError")));
      } finally {
        setDataLoading(false);
      }
    }

    if (!isLoading && organizationId && userId) {
      fetchParentData();
    }
  }, [isLoading, organizationId, userId]);

  // Fetch messages
  const { messages, loading: messagesLoading } = useMessages({
    organizationId: organizationId || '',
    toUserId: userId,
    autoFetch: !!organizationId && !!userId,
  });

  // Fetch odsustva
  const {
    odsustva,
    loading: odsustvaLoading,
    createOdsustvo,
    deleteOdsustvo,
  } = useOdsustva({
    organizationId: organizationId || '',
    parentId: parentData?.id,
    autoFetch: !!organizationId && !!parentData?.id,
  });

  const unreadCount = messages.filter(m => !m.read).length;
  const myChildren = parentData?.children || [];

  // Handler za kreiranje odsustva
  const handleCreateOdsustvo = async (data: {
    studentId: string;
    datum: Date;
    razlog?: string;
  }): Promise<boolean> => {
    if (!organizationId || !parentData?.id) return false;

    setOdsustvoLoading(true);
    try {
      const result = await createOdsustvo({
        organizationId,
        studentId: data.studentId,
        parentId: parentData.id,
        datum: data.datum.toISOString(),
        razlog: data.razlog,
      });
      return !!result;
    } finally {
      setOdsustvoLoading(false);
    }
  };

  // Handler za brisanje odsustva
  const handleDeleteOdsustvo = async (odsustvoId: string) => {
    await deleteOdsustvo(odsustvoId);
  };

  // Helper za pronalazak imena djeteta
  const getChildName = (studentId: string) => {
    const child = myChildren.find(c => c.id === studentId);
    return child ? `${child.firstName} ${child.lastName}` : String(t("roditeljDashboard.unknown"));
  };

  // Loading state
  if (isLoading || dataLoading) {
    return (
      <>
        <Header
          role="parent"
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">{t("roditeljDashboard.loading")}</p>
          </div>
        </div>
      </>
    );
  }

  // Error state
  if (error) {
    return (
      <>
        <Header role="parent" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        role="parent"
        userName={user ? `${user.name}` : undefined}
        userEmail={user?.email}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {t("roditeljDashboard.title")}
            </h1>
            <p className="text-slate-600">{t("roditeljDashboard.subtitle")}</p>
          </div>

          {/* SEKCIJA 1: MOJA DJECA */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">{t("roditeljDashboard.myChildren")}</h2>
            {myChildren.length === 0 ? (
              <Card>
                <CardContent className="py-8">
                  <p className="text-center text-slate-500">{t("roditeljDashboard.noChildren")}</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myChildren.map((child) => {
                  const avgProgress = calculateProgressPercentage(child.stepen, child.progress);

                  return (
                    <Card key={child.id} className="relative overflow-hidden">
                      {/* Status badge u gornjem desnom uglu */}
                      <div className="absolute top-4 right-4">
                        {avgProgress >= 80 && (
                          <Badge className="bg-green-100 text-green-800 border-green-200">
                            {t("roditeljDashboard.excellentStudent")}
                          </Badge>
                        )}
                      </div>

                      <CardHeader>
                        <CardTitle className="text-xl">
                          {child.firstName} {child.lastName}
                        </CardTitle>
                        <CardDescription>
                          {stepenNames[child.stepen] || `${child.stepen}. stepen`}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm text-slate-600 mb-1">
                            <span>{t("roditeljDashboard.totalProgress")}</span>
                            <span className="font-semibold text-blue-600">{avgProgress}%</span>
                          </div>
                          <Progress value={avgProgress} className="h-2" />
                        </div>

                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-500">{t("roditeljDashboard.mualim")}:</span>
                            <span className="font-medium">
                              {child.mualim
                                ? `${child.mualim.firstName} ${child.mualim.lastName}`
                                : t("roditeljDashboard.notAssigned")}
                            </span>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-4">
                          <Button asChild variant="outline" className="flex-1">
                            <Link href={`/org/${orgSlug}/roditelj/dijete/${child.id}`}>
                              {t("roditeljDashboard.viewDetails")}
                            </Link>
                          </Button>
                          <Button
                            variant="outline"
                            className="flex-1 text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
                            onClick={() => {
                              setSelectedChildForOdsustvo(child);
                              setOdsustvoDialogOpen(true);
                            }}
                          >
                            <CalendarOff className="h-4 w-4 mr-2" />
                            {t("roditeljDashboard.reportAbsence")}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>

          {/* SEKCIJA 2: NAJAVA ODSUSTVA */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">{t("roditeljDashboard.announcedAbsences")}</h2>
            <Card>
              <CardContent className="pt-6">
                {odsustvaLoading ? (
                  <div className="text-center py-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  </div>
                ) : odsustva.length === 0 ? (
                  <div className="text-center py-8">
                    <CalendarOff className="h-12 w-12 mx-auto text-slate-300 mb-3" />
                    <p className="text-sm text-slate-500">{t("roditeljDashboard.noAbsences")}</p>
                    <p className="text-xs text-slate-400 mt-1">
                      {t("roditeljDashboard.absenceHint")}
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {odsustva.map((odsustvo) => (
                      <li
                        key={odsustvo.id}
                        className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex-shrink-0 w-10 h-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
                            <CalendarOff className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">
                              {getChildName(odsustvo.studentId)}
                            </p>
                            <p className="text-sm text-slate-600">
                              {format(new Date(odsustvo.datum), "EEEE, d. MMMM yyyy.", { locale: dateLocale })}
                            </p>
                            {odsustvo.razlog && (
                              <p className="text-xs text-slate-500 mt-1">
                                {t("roditeljDashboard.reason")}: {odsustvo.razlog}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={
                              odsustvo.status === "NAJAVLJENO"
                                ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                                : "bg-green-50 text-green-700 border-green-200"
                            }
                          >
                            {odsustvo.status === "NAJAVLJENO" ? t("roditeljDashboard.announced") : t("roditeljDashboard.recorded")}
                          </Badge>
                          {odsustvo.status === "NAJAVLJENO" && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteOdsustvo(odsustvo.id)}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Dialog za najavu odsustva */}
          <NajaviOdsustvoDialog
            open={odsustvoDialogOpen}
            onOpenChange={(open) => {
              setOdsustvoDialogOpen(open);
              if (!open) setSelectedChildForOdsustvo(null);
            }}
            childrenList={myChildren.map(c => ({ id: c.id, firstName: c.firstName, lastName: c.lastName }))}
            onSubmit={handleCreateOdsustvo}
            isLoading={odsustvoLoading}
            preselectedChild={selectedChildForOdsustvo}
          />

          {/* SEKCIJA 3: PORUKE OD MUALIMA */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900">{t("roditeljDashboard.messagesFromMualim")}</h2>
              {unreadCount > 0 && (
                <Badge className="bg-blue-600 text-white">
                  {unreadCount} {unreadCount === 1 ? t("roditeljDashboard.newMessage") : t("roditeljDashboard.newMessages")}
                </Badge>
              )}
            </div>
            <Card>
              <CardContent className="pt-6">
                {messagesLoading ? (
                  <div className="text-center py-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  </div>
                ) : messages.length === 0 ? (
                  <p className="text-sm text-slate-500 text-center py-4">{t("roditeljDashboard.noMessages")}</p>
                ) : (
                  <ul className="space-y-4">
                    {messages.slice(0, 5).map((message) => (
                      <li
                        key={message.id}
                        className="flex items-start space-x-3 border-b border-slate-200 pb-4 last:border-0 last:pb-0"
                      >
                        <div
                          className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${
                            message.read ? "bg-slate-300" : "bg-blue-600"
                          }`}
                        ></div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-slate-900">
                                {message.title}
                              </p>
                            </div>
                            {!message.read && (
                              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 text-xs">
                                {t("roditeljDashboard.new")}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-slate-700 mt-2 line-clamp-2">
                            {message.content}
                          </p>
                          <p className="text-xs text-slate-500 mt-2">
                            {formatDateTime(message.createdAt.toString())}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                <Button variant="outline" className="w-full mt-6" asChild>
                  <Link href={`/org/${orgSlug}/roditelj/poruke`}>
                    {t("roditeljDashboard.allMessages")}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
