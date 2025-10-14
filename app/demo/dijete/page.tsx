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
  getBadgesByStudent,
  getAssignmentsByStudentId,
} from "@/lib/mockData";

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

  // Prisustvo ovaj mjesec
  const recentAttendance = student.attendance.slice(0, 20);
  const presentCount = recentAttendance.filter((a) => a.present).length;
  const attendancePercentage = Math.round((presentCount / recentAttendance.length) * 100);

  // Bedževi
  const myBadges = getBadgesByStudent(student);

  // Zadaci
  const myAssignments = getAssignmentsByStudentId(student.id);
  const activeAssignments = myAssignments.filter((a) => a.status === "pending");
  const completedAssignments = myAssignments.filter((a) => a.status === "completed");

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
              <Link href="/demo">← Nazad</Link>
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
                <CardTitle>Prisustvo ovaj mjesec</CardTitle>
                <CardDescription>Zadnjih 20 časova</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-green-600">{attendancePercentage}%</p>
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

        {/* SEKCIJA 4: POSTIGNUĆA */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Moja postignuća</h2>

          {/* Osvojeni bedževi */}
          <Card>
            <CardHeader>
              <CardTitle>Osvojeni bedževi</CardTitle>
              <CardDescription>Tvoja postignuća i nagrade</CardDescription>
            </CardHeader>
            <CardContent>
              {myBadges.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-4">
                  {myBadges.map((badge) => (
                    <div
                      key={badge.id}
                      className="flex items-start space-x-3 p-3 rounded-lg border border-amber-200 bg-amber-50"
                    >
                      <span className="text-3xl">{badge.icon}</span>
                      <div>
                        <p className="font-semibold text-amber-900">{badge.name}</p>
                        <p className="text-sm text-amber-700">{badge.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  Još nemaš osvojenih bedževa. Nastavi sa učenjem da osvojiš svoje prve nagrade!
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* SEKCIJA 5: MOJE PRISUSTVO */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Moje prisustvo</h2>
          <Card>
            <CardHeader>
              <CardTitle>Posljednjih 10 časova</CardTitle>
              <CardDescription>
                Prisutan/a: {recentAttendance.slice(0, 10).filter((a) => a.present).length}/10 časova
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
                  {recentAttendance.slice(0, 10).map((record, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{record.date}</TableCell>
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

        {/* SEKCIJA 6: MOJI ZADACI */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Moji zadaci</h2>

          {/* Aktivni zadaci */}
          {activeAssignments.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Aktivni zadaci</h3>
              <div className="space-y-4">
                {activeAssignments.map((assignment) => {
                  const subject = subjects.find((s) => s.id === assignment.subjectId);
                  return (
                    <Card key={assignment.id} className="border-blue-200">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{assignment.title}</CardTitle>
                          <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                            ⏳ U toku
                          </Badge>
                        </div>
                        <CardDescription>
                          {subject?.icon} {subject?.name} • Rok: {assignment.dueDate}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-slate-600 mb-4">{assignment.description}</p>
                        <Button size="sm">Predaj zadatak</Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* Završeni zadaci */}
          {completedAssignments.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Završeni zadaci</h3>
              <div className="space-y-4">
                {completedAssignments.map((assignment) => {
                  const subject = subjects.find((s) => s.id === assignment.subjectId);
                  return (
                    <Card key={assignment.id} className="border-green-200 bg-green-50">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{assignment.title}</CardTitle>
                          <Badge className="bg-green-100 text-green-800 border-green-200">
                            ✅ Završeno
                          </Badge>
                        </div>
                        <CardDescription>
                          {subject?.icon} {subject?.name}
                        </CardDescription>
                      </CardHeader>
                      {assignment.grade && (
                        <CardContent>
                          <p className="text-sm text-green-800">
                            Ocjena: {assignment.grade} &quot;Odlično!&quot;
                          </p>
                        </CardContent>
                      )}
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {activeAssignments.length === 0 && completedAssignments.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-slate-500">Trenutno nemaš zadataka</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
