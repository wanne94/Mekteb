"use client"

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getCurrentSession } from "@/lib/auth/mockAuth";
import { Header } from "@/components/Header";
import { formatDateFull } from "@/lib/dateUtils";
import { ProgressByStepen } from "@/components/ProgressByStepen";
import {
  getStudentById,
  calculateProgressPercentage,
} from '@mekteb/shared';

export default function DijetePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const session = getCurrentSession()
  // Mock: pretpostavljamo da je učenik ID = 1 (Ahmed Mahmutović)
  const studentId = session?.userId || 1;
  const student = getStudentById(studentId);

  if (!student) {
    return <div className="p-8 text-center">Učenik nije pronađen</div>;
  }

  return (
    <>
      <Header
        role="student"
        userName={session ? `${session.firstName} ${session.lastName}` : undefined}
        userEmail={session?.email}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* SEKCIJA 1: DOBRODOŠLICA */}
          <div className="mb-8 flex justify-between items-start">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                Selam alejkum, {student.firstName}!
              </h1>
              <p className="text-slate-600">
                {formatDateFull(new Date().toISOString())}
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/">← Nazad</Link>
            </Button>
          </div>
        </div>

        {/* SEKCIJA: MOJ NAPREDAK */}
        <div className="mb-12 max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Moj napredak</h2>
          <ProgressByStepen
            stepen={student.stepen as 1 | 2 | 3 | 4}
            progress={student.progress as never}
            isEditable={false}
            studentName={`${student.firstName} ${student.lastName}`}
          />
        </div>
      </div>
    </>
  );
}
