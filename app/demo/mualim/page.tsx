"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import {
  getMualimStats,
  getStudentsByMualimId,
  notifications,
  stepenNames,
} from "@/temp/mockData";

export default function MualimPage() {
  // Mock: pretpostavljamo da je mualim ID = 1
  const mualimId = 1;
  const stats = getMualimStats(mualimId);
  const myStudents = getStudentsByMualimId(mualimId);

  // State za brzo označavanje prisustva
  const [attendance, setAttendance] = useState<Record<number, boolean>>(
    myStudents.reduce((acc, student) => ({ ...acc, [student.id]: true }), {})
  );

  const handleToggleAttendance = (studentId: number) => {
    setAttendance((prev) => ({ ...prev, [studentId]: !prev[studentId] }));
  };

  const handleMarkAllPresent = () => {
    const allPresent = myStudents.reduce((acc, student) => ({ ...acc, [student.id]: true }), {});
    setAttendance(allPresent);
  };

  const handleSubmitAttendance = () => {
    const presentCount = Object.values(attendance).filter(Boolean).length;
    alert(`Prisustvo sačuvano!\n\nPrisutni: ${presentCount}/${myStudents.length}`);
  };

  // Danas prisutni/odsutni (mock data)
  const today = new Date().toISOString().split("T")[0];
  const presentToday = myStudents.filter((s) => {
    const todayRecord = s.attendance.find((a) => a.date === today);
    return todayRecord?.present === true;
  });

  const absentToday = myStudents.filter((s) => {
    const todayRecord = s.attendance.find((a) => a.date === today);
    return todayRecord?.present === false;
  });

  // Moje poruke (mock - filtriramo notifikacije za mualima)
  const myNotifications = notifications.filter((n) => n.userType === "mualim").slice(0, 5);

  // Grupisanje učenika po stepenima
  const studentsByStepen: Record<number, typeof myStudents> = {
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
  };

  myStudents.forEach((student) => {
    studentsByStepen[student.stepen].push(student);
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Mualim Panel
            </h1>
            <p className="text-slate-600">Praćenje učenika, prisustva i napretka</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/demo">← Nazad</Link>
          </Button>
        </div>

        {/* SEKCIJA 1: MOJA STATISTIKA */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Moja statistika</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Moji učenici</CardTitle>
                <CardDescription>Ukupno dodijeljenih</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-slate-900">{stats.totalStudents}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Prisustvo danas</CardTitle>
                <CardDescription>Prisutnih učenika</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-green-600">
                  {stats.presentToday}/{stats.totalStudents}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  {Math.round((stats.presentToday / stats.totalStudents) * 100)}%
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Prosječan napredak</CardTitle>
                <CardDescription>Mojih učenika</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-blue-600">{stats.avgProgress}%</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Časovi danas</CardTitle>
                <CardDescription>Zakazano</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-slate-900">{stats.classesToday}</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* SEKCIJA 2: BRZO OZNAČAVANJE PRISUSTVA - KEY FEATURE! */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            🎯 Brzo označavanje prisustva
          </h2>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Označi prisustvo za danas</CardTitle>
                  <CardDescription>
                    Datum: {new Date().toLocaleDateString("bs-BA")}
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={handleMarkAllPresent}>
                  Označi sve
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Lista učenika sa checkboxima */}
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {myStudents.map((student) => (
                  <div
                    key={student.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:bg-slate-50"
                  >
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`attendance-${student.id}`}
                        checked={attendance[student.id]}
                        onCheckedChange={() => handleToggleAttendance(student.id)}
                      />
                      <label
                        htmlFor={`attendance-${student.id}`}
                        className="text-sm font-medium cursor-pointer"
                      >
                        {student.firstName} {student.lastName}
                      </label>
                    </div>
                    <Badge variant="outline">
                      {stepenNames[student.stepen as keyof typeof stepenNames]}
                    </Badge>
                  </div>
                ))}
              </div>

              {/* Submit dugme */}
              <div className="pt-4 border-t">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-slate-600">
                    Prisutni:{" "}
                    <span className="font-bold text-green-600">
                      {Object.values(attendance).filter(Boolean).length}
                    </span>{" "}
                    / {myStudents.length}
                  </p>
                </div>
                <Button onClick={handleSubmitAttendance} className="w-full" size="lg">
                  Sačuvaj prisustvo
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* SEKCIJA 3: MOJI UČENICI PO STEPENIMA */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Moji učenici po stepenima</h2>
          <div className="space-y-8">
            {Object.entries(studentsByStepen).map(([stepen, students]) => {
              if (students.length === 0) return null;

              return (
                <div key={stepen}>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">
                    {stepenNames[parseInt(stepen) as keyof typeof stepenNames]} ({students.length}{" "}
                    učenika)
                  </h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {students.map((student) => {
                      const avgProgress = Math.round(
                        (student.progress.akida +
                          student.progress.fikh +
                          student.progress.ahlak +
                          student.progress.sira +
                          student.progress.kuran) /
                          5
                      );

                      return (
                        <Card key={student.id}>
                          <CardHeader>
                            <CardTitle className="text-lg">
                              {student.firstName} {student.lastName}
                            </CardTitle>
                            <CardDescription>Level {student.level} • {student.points} poena</CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div>
                              <div className="flex justify-between text-sm text-slate-600 mb-1">
                                <span>Napredak</span>
                                <span className="font-semibold">{avgProgress}%</span>
                              </div>
                              <Progress value={avgProgress} className="h-2" />
                            </div>
                            <Button asChild variant="outline" size="sm" className="w-full">
                              <Link href={`/demo/mualim/ucenik/${student.id}`}>
                                Vidi detalje →
                              </Link>
                            </Button>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SEKCIJA 4: PRISUSTVO PREGLED */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Prisustvo danas</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Prisutni */}
            <Card>
              <CardHeader>
                <CardTitle className="text-green-600">Prisutni učenici</CardTitle>
                <CardDescription>{presentToday.length} učenika prisutno</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {presentToday.slice(0, 8).map((student) => (
                    <li key={student.id} className="flex items-center justify-between">
                      <span className="text-sm">
                        {student.firstName} {student.lastName}
                      </span>
                      <Badge variant="outline">
                        {stepenNames[student.stepen as keyof typeof stepenNames]}
                      </Badge>
                    </li>
                  ))}
                </ul>
                {presentToday.length === 0 && (
                  <p className="text-sm text-slate-500">Nema podataka za danas</p>
                )}
              </CardContent>
            </Card>

            {/* Odsutni */}
            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">Odsutni učenici</CardTitle>
                <CardDescription>{absentToday.length} učenika odsutno</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {absentToday.map((student) => (
                    <li key={student.id} className="flex items-center justify-between">
                      <span className="text-sm">
                        {student.firstName} {student.lastName}
                      </span>
                      <Badge variant="outline">
                        {stepenNames[student.stepen as keyof typeof stepenNames]}
                      </Badge>
                    </li>
                  ))}
                </ul>
                {absentToday.length === 0 && (
                  <p className="text-sm text-green-600 font-medium">
                    Svi učenici prisutni! 🎉
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* SEKCIJA 5: PORUKE I NOTIFIKACIJE */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Poruke i notifikacije</h2>
          <Card>
            <CardContent className="pt-6">
              <ul className="space-y-4">
                {myNotifications.map((notification) => (
                  <li
                    key={notification.id}
                    className="flex items-start space-x-3 border-b border-slate-200 pb-4 last:border-0 last:pb-0"
                  >
                    <div
                      className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${
                        notification.read ? "bg-slate-300" : "bg-blue-600"
                      }`}
                    ></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900">{notification.title}</p>
                      <p className="text-sm text-slate-600 mt-1">{notification.message}</p>
                      <p className="text-xs text-slate-500 mt-1">
                        {new Date(notification.createdAt).toLocaleDateString("bs-BA")}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              {myNotifications.length === 0 && (
                <p className="text-sm text-slate-500 text-center py-4">
                  Nema novih poruka
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
