"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Header } from "@/components/Header";
import { getCurrentSession } from "@/lib/auth/mockAuth";
import { getStudentsByStepen, stepenNames, calculateProgressPercentage } from '@mekteb/shared';
import { Search } from "lucide-react";

export default function StepenPage({ params: paramsPromise }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(paramsPromise);
  const params = useParams();
  const stepenId = parseInt(params.id as string) as 1 | 2 | 3 | 4 | 5;
  const session = getCurrentSession();
  const [searchQuery, setSearchQuery] = useState("");

  // Validacija stepena
  if (stepenId < 1 || stepenId > 5 || isNaN(stepenId)) {
    return (
      <>
        <Header
          role="moderator"
          userName={session ? `${session.firstName} ${session.lastName}` : undefined}
          userEmail={session?.email}
        
        orgSlug={orgSlug}
      />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-center text-slate-600">Nevažeći stepen</p>
                <div className="mt-4 text-center">
                  <Button asChild>
                    <Link href={`/org/${orgSlug}/moderator`}>← Nazad na Admin Panel</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    );
  }

  const allStudents = getStudentsByStepen(stepenId);
  const stepenName = stepenNames[stepenId];

  // Filter students based on search query
  const students = allStudents.filter((student) => {
    const query = searchQuery.toLowerCase();
    return (
      student.firstName.toLowerCase().includes(query) ||
      student.lastName.toLowerCase().includes(query) ||
      student.parentName.toLowerCase().includes(query) ||
      `${student.firstName} ${student.lastName}`.toLowerCase().includes(query)
    );
  });

  return (
    <>
      <Header
        role="moderator"
        userName={session ? `${session.firstName} ${session.lastName}` : undefined}
        userEmail={session?.email}
      
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {stepenName}
            </h1>
            <p className="text-slate-600">Lista svih učenika na ovom stepenu</p>
          </div>
          <Button asChild variant="outline">
            <Link href={`/org/${orgSlug}/moderator`}>← Nazad</Link>
          </Button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Pretraži učenike po imenu, prezimenu ili imenu roditelja..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          {searchQuery && (
            <p className="text-sm text-slate-600 mt-2">
              Pronađeno {students.length} od {allStudents.length} učenika
            </p>
          )}
        </div>

        {/* Statistike */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Ukupno učenika</CardTitle>
              <CardDescription>Na ovom stepenu</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-slate-900">{allStudents.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Prosječan napredak</CardTitle>
              <CardDescription>Svi učenici</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-blue-600">
                {allStudents.length > 0
                  ? Math.round(
                      allStudents.reduce((sum, s) => {
                        return sum + calculateProgressPercentage(s.stepen, s.progress);
                      }, 0) / allStudents.length
                    )
                  : 0}%
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Završeno</CardTitle>
              <CardDescription>Učenici sa 100% napretka</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-green-600">
                {allStudents.filter(s => {
                  return calculateProgressPercentage(s.stepen, s.progress) === 100;
                }).length}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabela učenika */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Lista učenika</CardTitle>
                <CardDescription>Svi učenici na {stepenName}</CardDescription>
              </div>
              <Badge variant="secondary">{students.length} učenika</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[60px]">#</TableHead>
                  <TableHead>Ime i prezime</TableHead>
                  <TableHead>Ime roditelja</TableHead>
                  <TableHead className="text-right">Napredak</TableHead>
                  <TableHead className="w-[200px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                      <p className="text-slate-500">
                        {searchQuery
                          ? "Nije pronađen nijedan učenik sa upitom \"" + searchQuery + "\""
                          : "Nema učenika na ovom stepenu"}
                      </p>
                    </TableCell>
                  </TableRow>
                ) : (
                  students.map((student, index) => {
                  const avgProgress = calculateProgressPercentage(student.stepen, student.progress);

                  return (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium text-slate-500">{index + 1}</TableCell>
                      <TableCell className="font-semibold text-slate-900">
                        {student.firstName} {student.lastName}
                      </TableCell>
                      <TableCell className="text-slate-600">dijete {student.parentName}</TableCell>
                      <TableCell className="text-right">
                        <Badge
                          variant={avgProgress === 100 ? "default" : "secondary"}
                          className={avgProgress === 100 ? "bg-green-600" : ""}
                        >
                          {avgProgress}%
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Progress value={avgProgress} className="h-2" />
                      </TableCell>
                    </TableRow>
                  );
                })
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
    </>
  );
}
