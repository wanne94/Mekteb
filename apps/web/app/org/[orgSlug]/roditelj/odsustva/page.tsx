"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useOdsustva } from "@/hooks/useOdsustva";
import { Header } from "@/components/layout/Header";
import { formatDateStandard } from "@/lib/utils/dateUtils";
import { apiClient } from "@/lib/api/client";
import { NajaviOdsustvoDialog } from "@/components/shared/NajaviOdsustvoDialog";
import { CalendarOff, Trash2 } from "lucide-react";

interface Child {
  id: string;
  firstName: string;
  lastName: string;
}

interface ParentData {
  id: string;
  children: Child[];
}

export default function OdsustvaPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { user, isLoading, getOrganizationIdBySlug } = useAuth();

  const [parentData, setParentData] = useState<ParentData | null>(null);
  const [dataLoading, setDataLoading] = useState(true);
  const [odsustvoDialogOpen, setOdsustvoDialogOpen] = useState(false);
  const [odsustvoLoading, setOdsustvoLoading] = useState(false);

  const organizationId = getOrganizationIdBySlug(orgSlug);
  const userId = user?.id;

  useEffect(() => {
    async function fetchParentData() {
      if (!organizationId || !userId) return;

      try {
        setDataLoading(true);
        const data = await apiClient.get<ParentData>(
          `/parents?organizationId=${organizationId}&userId=${userId}`
        );
        setParentData(data);
      } catch (err) {
        console.error('Error fetching parent data:', err);
      } finally {
        setDataLoading(false);
      }
    }

    if (!isLoading && organizationId && userId) {
      fetchParentData();
    }
  }, [isLoading, organizationId, userId]);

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

  const myChildren = parentData?.children || [];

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

  const handleDeleteOdsustvo = async (odsustvoId: string) => {
    await deleteOdsustvo(odsustvoId);
  };

  const getChildName = (studentId: string) => {
    const child = myChildren.find(c => c.id === studentId);
    return child ? `${child.firstName} ${child.lastName}` : "Nepoznato";
  };

  if (isLoading || dataLoading) {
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
          <div className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                Najavljena odsustva
              </h1>
              <p className="text-slate-600">Upravljajte odsustima vaše djece</p>
            </div>
            <Button onClick={() => setOdsustvoDialogOpen(true)}>
              <CalendarOff className="h-4 w-4 mr-2" />
              Najavi odsustvo
            </Button>
          </div>

          <Card>
            <CardContent className="pt-6">
              {odsustvaLoading ? (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                </div>
              ) : odsustva.length === 0 ? (
                <div className="text-center py-8">
                  <CalendarOff className="h-12 w-12 mx-auto text-slate-300 mb-3" />
                  <p className="text-sm text-slate-500">Nemate najavljenih odsustva</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Kliknite "Najavi odsustvo" da najavite odsustvo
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
                            {formatDateStandard(odsustvo.datum)}
                          </p>
                          {odsustvo.razlog && (
                            <p className="text-xs text-slate-500 mt-1">
                              Razlog: {odsustvo.razlog}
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
                          {odsustvo.status === "NAJAVLJENO" ? "Najavljeno" : "Evidentirano"}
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

          <NajaviOdsustvoDialog
            open={odsustvoDialogOpen}
            onOpenChange={setOdsustvoDialogOpen}
            childrenList={myChildren.map(c => ({ id: c.id, firstName: c.firstName, lastName: c.lastName }))}
            onSubmit={handleCreateOdsustvo}
            isLoading={odsustvoLoading}
          />
        </div>
      </div>
    </>
  );
}
