"use client"

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getCurrentSession } from "@/lib/auth/mockAuth";
import { Header } from "@/components/Header";
import {
  getStudentById,
  stepenNames,
  getMualimById,
  getClassById,
  subjects,
} from '@mekteb/shared';

export default function DijetePage() {
  const session = getCurrentSession()
  // Mock: pretpostavljamo da je učenik ID = 1 (Ahmed Mahmutović)
  const studentId = session?.userId || 1;
  const student = getStudentById(studentId);

  if (!student) {
    return <div className="p-8 text-center">Učenik nije pronađen</div>;
  }

  // Prosječan napredak
  const avgProgress = Math.round(
    (student.progress.akida +
      student.progress.fikh +
      student.progress.ahlak +
      student.progress.sira +
      student.progress.kuran) /
      5
  );


  return (
    <>
      <Header
        role="student"
        userName={session ? `${session.firstName} ${session.lastName}` : undefined}
        userEmail={session?.email}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* SEKCIJA 1: DOBRODOŠLICA */}
          <div className="mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                Selam alejkum, {student.firstName}!
              </h1>
              <p className="text-slate-600">
                {new Date().toLocaleDateString("bs-BA", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/">← Nazad</Link>
            </Button>
          </div>
        </div>

        {/* SEKCIJA 2: MOJA STATISTIKA */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Moja statistika</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Moj nivo</CardTitle>
                <CardDescription>Trenutno učim</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-slate-900">
                  {stepenNames[student.stepen as keyof typeof stepenNames]}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Moj ukupan napredak</CardTitle>
                <CardDescription>Svi predmeti</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-blue-600">{avgProgress}%</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* SEKCIJA 3: MOJI PREDMETI */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Moji predmeti</h2>
          <div className="space-y-6">
            {subjects.map((subject) => {
              const progressKey = subject.name.toLowerCase() as keyof typeof student.progress;
              const progress = student.progress[progressKey] || 0;

              return (
                <Card
                  key={subject.id}
                  className={
                    progress === 100
                      ? "border-green-200"
                      : progress > 0
                      ? "border-blue-200"
                      : "border-slate-200"
                  }
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{subject.icon}</span>
                        <div>
                          <CardTitle>{subject.name}</CardTitle>
                          <CardDescription>{subject.description}</CardDescription>
                        </div>
                      </div>
                      <Badge
                        className={
                          progress === 100
                            ? "bg-green-100 text-green-800 border-green-200"
                            : progress > 0
                            ? "bg-blue-100 text-blue-800 border-blue-200"
                            : "bg-slate-100 text-slate-600 border-slate-200"
                        }
                      >
                        {progress === 100 ? "✅ Završeno" : progress > 0 ? "⏳ U toku" : "📋 U planu"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      {subject.lessons.map((lesson) => (
                        <div key={lesson.id} className="flex items-center space-x-2">
                          <Checkbox id={`${subject.id}-${lesson.id}`} checked={lesson.completed} disabled />
                          <label
                            htmlFor={`${subject.id}-${lesson.id}`}
                            className={`text-sm font-medium ${lesson.completed ? "" : "text-slate-500"}`}
                          >
                            {lesson.title}
                          </label>
                        </div>
                      ))}
                    </div>
                    <div className="pt-2">
                      <div className="flex justify-between text-sm text-slate-600 mb-2">
                        <span>Napredak</span>
                        <span className="font-semibold">{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
