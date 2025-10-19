"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Header } from "@/components/Header";
import { getCurrentSession } from "@/lib/auth/mockAuth";
import {
  getAllRazredi,
  getStudentById,
  getMualimById,
  stepenNames,
} from '@mekteb/shared';

export default function AdminRazrediPage() {
  const razredi = getAllRazredi();
  const session = getCurrentSession();

  return (
    <>
      <Header
        role="admin"
        userName={session ? `${session.firstName} ${session.lastName}` : undefined}
        userEmail={session?.email}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Svi Razredi
            </h1>
            <p className="text-slate-600">Pregled i upravljanje svim razredima u mektebu</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/admin">← Nazad</Link>
          </Button>
        </div>

        {/* Statistika */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Ukupno razreda</CardTitle>
              <CardDescription>U mektebu</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-slate-900">{razredi.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Ukupno učenika</CardTitle>
              <CardDescription>Svi razredi</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-blue-600">
                {razredi.reduce((sum, r) => sum + r.studentIds.length, 0)}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Ukupno oblasti</CardTitle>
              <CardDescription>Sve oblasti</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-green-600">
                {razredi.reduce((sum, r) => {
                  const uniqueOblasti = Array.from(
                    new Set(r.oblastiPredmeti.map((op) => op.oblastNaziv))
                  );
                  return sum + uniqueOblasti.length;
                }, 0)}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Prosječno učenika</CardTitle>
              <CardDescription>Po razredu</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-purple-600">
                {razredi.length > 0
                  ? Math.round(
                      razredi.reduce((sum, r) => sum + r.studentIds.length, 0) /
                        razredi.length
                    )
                  : 0}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Grid razreda */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Svi razredi</h2>

          {razredi.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-slate-500 text-lg mb-4">Nema razreda u sistemu</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {razredi.map((razred) => {
                const mualim = getMualimById(razred.mualimId);
                const students = razred.studentIds
                  .map((id) => getStudentById(id))
                  .filter((s) => s !== undefined);

                // Kalkuliši prosječan napredak
                const avgProgress =
                  students.length > 0
                    ? Math.round(
                        students.reduce((sum, s) => {
                          if (!s) return sum;
                          return (
                            sum +
                            (s.progress.akida +
                              s.progress.fikh +
                              s.progress.ahlak +
                              s.progress.sira +
                              s.progress.kuran) /
                              5
                          );
                        }, 0) / students.length
                      )
                    : 0;

                // Broj oblasti
                const brojOblasti = Array.from(
                  new Set(razred.oblastiPredmeti.map((op) => op.oblastNaziv))
                ).length;

                return (
                  <Card
                    key={razred.id}
                    className="hover:shadow-lg transition-shadow border-2 border-slate-100"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg mb-1">{razred.naziv}</CardTitle>
                          <CardDescription className="text-xs">
                            {stepenNames[razred.stepen as keyof typeof stepenNames]}
                          </CardDescription>
                        </div>
                        <Badge variant="outline">ID: {razred.id}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Mualim */}
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Mualim:</span>
                        <span className="font-semibold">
                          {mualim
                            ? `${mualim.firstName} ${mualim.lastName}`
                            : "Nedostupan"}
                        </span>
                      </div>

                      {/* Broj učenika */}
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Učenika:</span>
                        <Badge variant="secondary">{students.length}</Badge>
                      </div>

                      {/* Broj oblasti */}
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Oblasti:</span>
                        <Badge variant="secondary">{brojOblasti}</Badge>
                      </div>

                      {/* Prosječan napredak */}
                      <div>
                        <div className="flex justify-between text-xs text-slate-600 mb-2">
                          <span>Prosječan napredak</span>
                          <span className="font-semibold">{avgProgress}%</span>
                        </div>
                        <Progress value={avgProgress} className="h-2" />
                      </div>

                      {/* Dugme */}
                      <Button asChild variant="outline" className="w-full">
                        <Link href={`/admin/razredi/${razred.id}`}>
                          Upravljaj razredom →
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
    </>
  );
}
