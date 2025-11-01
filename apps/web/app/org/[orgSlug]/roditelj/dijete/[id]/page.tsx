"use client"

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { use } from "react";
import { ProgressByStepen } from "@/components/shared/ProgressByStepen";
import {
  getStudentById,
  getMualimById,
  getClassByStudentId,
  stepenNames,
  calculateProgressPercentage,
  subjects,
} from '@mekteb/shared';

export default function DijeteDetaljPage({ params }: { params: Promise<{ orgSlug: string; id: string }> }) {
  const { orgSlug, id } = use(params);
  const childId = parseInt(id);
  const child = getStudentById(childId);

  if (!child) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-4">Dijete nije pronađeno</h1>
            <Button asChild>
              <Link href={`/org/${orgSlug}/roditelj`}>← Nazad na početnu</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const mualim = getMualimById(child.mualimId);
  const avgProgress = Math.round(
    calculateProgressPercentage(child.stepen, child.progress)
  );


  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {child.firstName} {child.lastName}
            </h1>
            <p className="text-slate-600">
              {stepenNames[child.stepen as keyof typeof stepenNames]}
            </p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline">
              <Link href={`/roditelj/dijete/${childId}/uredi`}>
                ✏️ Uredi
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={`/org/${orgSlug}/roditelj`}>← Nazad</Link>
            </Button>
          </div>
        </div>

        {/* SEKCIJA 1: OSNOVNE INFORMACIJE */}
        <div className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Osnovne informacije</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Mualim:</span>
                <span className="font-medium">
                  {mualim ? `${mualim.firstName} ${mualim.lastName}` : "N/A"}
                </span>
              </div>

              <div>
                <div className="flex justify-between text-sm text-slate-600 mb-1">
                  <span>Ukupan napredak</span>
                  <span className="font-semibold text-blue-600">{avgProgress}%</span>
                </div>
                <Progress value={avgProgress} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* SEKCIJA 2: DETALJAN NAPREDAK */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Detaljan napredak</h2>
          <ProgressByStepen
            stepen={child.stepen as 1 | 2 | 3 | 4}
            progress={child.progress as never}
            isEditable={false}
            studentName={`${child.firstName} ${child.lastName}`}
          />
        </div>


      </div>
    </div>
  );
}
