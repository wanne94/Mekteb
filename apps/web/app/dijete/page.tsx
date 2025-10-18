import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  getStudentById,
  subjects,
  stepenNames,
  getCompletedSubjectsByStudent,
  getMualimById,
  getClassById,
} from '@mekteb/shared';

export default function DijetePage() {
  // Mock: pretpostavljamo da je učenik ID = 1 (Ahmed Mahmutović)
  const studentId = 1;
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

  // Ukupno prisustvo
  const totalAttendance = student.attendance.length;
  const presentCount = student.attendance.filter((a) => a.present).length;
  const attendancePercentage = totalAttendance > 0
    ? Math.round((presentCount / totalAttendance) * 100)
    : 0;

  // Zadnjih 10 časova za tabelu
  const recentAttendance = student.attendance.slice(0, 10);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* SEKCIJA 1: DOBRODOŠLICA */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                Selam alejkum, {student.firstName}! 👋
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
                <CardTitle>Ukupno prisustvo</CardTitle>
                <CardDescription>Svi časovi</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-green-600">
                  {attendancePercentage}% ({presentCount}/{totalAttendance})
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

        {/* SEKCIJA 4: POLOŽENI PREDMETI */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">🎓 Moji položeni predmeti</h2>
          {(() => {
            const completedSubjects = getCompletedSubjectsByStudent(studentId);

            if (completedSubjects.length === 0) {
              return (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-slate-500 text-lg mb-2">
                      Još nemaš položenih predmeta
                    </p>
                    <p className="text-slate-400 text-sm">
                      Nastavi sa učenjem i uskoro ćeš dobiti prvi sertifikat! 💪
                    </p>
                  </CardContent>
                </Card>
              );
            }

            return (
              <div className="grid md:grid-cols-2 gap-6">
                {completedSubjects
                  .sort(
                    (a, b) =>
                      new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
                  )
                  .map((completion) => {
                    const subject = subjects.find((s) => s.id === completion.subjectId);
                    const mualim = getMualimById(completion.mualimId);

                    if (!subject) return null;

                    return (
                      <Card
                        key={completion.id}
                        className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50"
                      >
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <span className="text-4xl">{subject.icon}</span>
                              <div>
                                <CardTitle className="text-xl">{subject.name}</CardTitle>
                                <CardDescription className="mt-1">
                                  Položeno:{" "}
                                  {new Date(completion.completedAt).toLocaleDateString("bs-BA")}
                                </CardDescription>
                              </div>
                            </div>
                            {completion.certificateIssued && (
                              <Badge className="bg-green-600">
                                ✓ Sertifikat
                              </Badge>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {/* Ocjena */}
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-slate-600">Ocjena:</span>
                            <Badge
                              className={
                                completion.grade === "odlican"
                                  ? "bg-green-600 text-lg px-4 py-1"
                                  : completion.grade === "vrlo-dobar"
                                  ? "bg-blue-600 text-lg px-4 py-1"
                                  : completion.grade === "dobar"
                                  ? "bg-yellow-600 text-lg px-4 py-1"
                                  : "bg-orange-600 text-lg px-4 py-1"
                              }
                            >
                              {completion.grade === "odlican"
                                ? "🥇 Odličan"
                                : completion.grade === "vrlo-dobar"
                                ? "🥈 Vrlo dobar"
                                : completion.grade === "dobar"
                                ? "🥉 Dobar"
                                : "Dovoljan"}
                            </Badge>
                          </div>

                          {/* Rezultat */}
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-slate-600">Konačan rezultat:</span>
                            <span className="text-2xl font-bold text-green-600">
                              {completion.finalScore}%
                            </span>
                          </div>

                          {/* Mualim */}
                          {mualim && (
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-slate-600">Odobrio:</span>
                              <span className="text-sm font-medium">
                                {mualim.firstName} {mualim.lastName}
                              </span>
                            </div>
                          )}

                          {/* Stepen */}
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-slate-600">Stepen:</span>
                            <Badge variant="outline">
                              {stepenNames[completion.stepen as keyof typeof stepenNames]}
                            </Badge>
                          </div>

                          {/* Oblast i razred */}
                          {(completion.oblastNaziv || completion.classId) && (
                            <div className="pt-2 border-t space-y-2">
                              {completion.oblastNaziv && (
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-slate-600">Oblast:</span>
                                  <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200">
                                    {completion.oblastNaziv}
                                  </Badge>
                                </div>
                              )}
                              {completion.classId && (() => {
                                const razred = getClassById(completion.classId);
                                return razred ? (
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-600">Razred:</span>
                                    <span className="text-sm font-medium">
                                      {razred.naziv}
                                    </span>
                                  </div>
                                ) : null;
                              })()}
                            </div>
                          )}

                          {/* Napomene */}
                          {completion.notes && (
                            <div className="pt-2 border-t">
                              <p className="text-xs text-slate-500 italic">
                                &ldquo;{completion.notes}&rdquo;
                              </p>
                            </div>
                          )}

                          {/* Dugme za sertifikat */}
                          {completion.certificateIssued && (
                            <Button
                              variant="outline"
                              className="w-full border-green-600 text-green-700 hover:bg-green-50"
                              disabled
                            >
                              📄 Preuzmi sertifikat (uskoro)
                            </Button>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
              </div>
            );
          })()}
        </div>

        {/* SEKCIJA 5: MOJE PRISUSTVO */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Moje prisustvo</h2>
          <Card>
            <CardHeader>
              <CardTitle>Posljednjih 10 časova</CardTitle>
              <CardDescription>
                Prisutan/a: {recentAttendance.filter((a) => a.present).length}/{recentAttendance.length} časova
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Datum</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentAttendance.map((record, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">
                        {new Date(record.date).toLocaleDateString("bs-BA", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </TableCell>
                      <TableCell className="text-center text-2xl">
                        {record.present ? (
                          <span className="text-green-600">✓</span>
                        ) : (
                          <span className="text-red-600">–</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
