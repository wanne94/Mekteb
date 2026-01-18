"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/layout/Header";
import { apiClient } from "@/lib/api/client";
import { CalendarOff } from "lucide-react";
import { useLanguage } from "@/lib/contexts/LanguageContext";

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

export default function DjecaPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { t } = useLanguage();
  const { user, isLoading, getOrganizationIdBySlug } = useAuth();

  const [parentData, setParentData] = useState<ParentData | null>(null);
  const [dataLoading, setDataLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const organizationId = getOrganizationIdBySlug(orgSlug);
  const userId = user?.id;

  const stepenNames: Record<number, string> = {
    1: "I stepen",
    2: "II stepen",
    3: "III stepen",
    4: "IV stepen",
  };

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
        setError("Greška pri učitavanju podataka");
      } finally {
        setDataLoading(false);
      }
    }

    if (!isLoading && organizationId && userId) {
      fetchParentData();
    }
  }, [isLoading, organizationId, userId]);

  const myChildren = parentData?.children || [];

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
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Moja djeca
            </h1>
            <p className="text-slate-600">Pregled svih vaših polaznika mekteba</p>
          </div>

          {myChildren.length === 0 ? (
            <Card>
              <CardContent className="py-8">
                <p className="text-center text-slate-500">Nemate registrovanu djecu</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myChildren.map((child) => {
                const avgProgress = calculateProgressPercentage(child.stepen, child.progress);

                return (
                  <Card key={child.id} className="relative overflow-hidden">
                    <div className="absolute top-4 right-4">
                      {avgProgress >= 80 && (
                        <Badge className="bg-green-100 text-green-800 border-green-200">
                          Odličan učenik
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
                          <span>Ukupan napredak</span>
                          <span className="font-semibold text-blue-600">{avgProgress}%</span>
                        </div>
                        <Progress value={avgProgress} className="h-2" />
                      </div>

                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Mualim:</span>
                          <span className="font-medium">
                            {child.mualim
                              ? `${child.mualim.firstName} ${child.mualim.lastName}`
                              : "Nije dodijeljen"}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button asChild variant="outline" className="flex-1">
                          <Link href={`/org/${orgSlug}/roditelj/dijete/${child.id}`}>
                            Detalji
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
