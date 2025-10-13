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
  students,
} from "@/temp/mockData";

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

  // Leaderboard - sortiramo sve učenike po poenima
  const leaderboard = [...students]
    .filter((s) => s.stepen === student.stepen) // Samo učenici iz istog stepena
    .sort((a, b) => b.points - a.points)
    .slice(0, 5);

  const myRankInLeaderboard = leaderboard.findIndex((s) => s.id === student.id) + 1;

  // Motivacione poruke
  const motivationalMessages = [
    "Svaki učač Kur'ana je poput putnika na putu do Dženneta. Nastavi dalje! 💪",
    "Znanје је lампа kојом sе оsvјеtlјаvа put u Džеnnеt. Nаstаvi dа učiš! ✨",
    "Tvoj trud danas je investicija za tvoj ahiret sutra! 🌟",
    "Ko ide putem traženja znanja, Allah mu olakšava put u Džennet! 📚",
    "Najbolji među vama su oni koji uče Kur'an i podučavaju druge! 🎯",
  ];

  const dailyMessage = motivationalMessages[new Date().getDate() % motivationalMessages.length];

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
          <div className="grid md:grid-cols-4 gap-6">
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
            <Card>
              <CardHeader>
                <CardTitle>Osvojeni poeni</CardTitle>
                <CardDescription>Ukupno</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-amber-600">⭐ {student.points}</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* SEKCIJA 3: MOTIVACIONA PORUKA */}
        <div className="mb-12">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-900">Poruka dana 🌟</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-blue-800 text-lg">{dailyMessage}</p>
            </CardContent>
          </Card>
        </div>

        {/* SEKCIJA 4: MOJI PREDMETI */}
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

        {/* SEKCIJA 5: GAMIFIKACIJA 🎮 */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">🎮 Moj napredak i postignuća</h2>

          {/* Level sistem */}
          <Card className="mb-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
            <CardHeader>
              <CardTitle>Level {student.level} - Marljivi Učenik 📚</CardTitle>
              <CardDescription>Nastavi ovako da dosegneš sljedeći level!</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Do Level {student.level + 1}</span>
                  <span className="font-semibold">
                    {student.points % 200} / 200 poena
                  </span>
                </div>
                <Progress value={(student.points % 200) / 2} className="h-3" />
              </div>
            </CardContent>
          </Card>

          {/* Osvojeni bedževi */}
          <Card className="mb-6">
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

          {/* Leaderboard */}
          <Card>
            <CardHeader>
              <CardTitle>🏆 Top 5 učenika u mom stepenu</CardTitle>
              <CardDescription>
                {myRankInLeaderboard > 0
                  ? `Ti si na ${myRankInLeaderboard}. mjestu!`
                  : "Nastavi sa učenjem da se popneš na leaderboard!"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leaderboard.map((s, index) => (
                  <div
                    key={s.id}
                    className={`flex items-center justify-between p-3 rounded-lg border ${
                      s.id === student.id ? "border-blue-300 bg-blue-50" : "border-slate-200"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">
                        {index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `${index + 1}.`}
                      </span>
                      <div>
                        <p className="font-semibold">
                          {s.firstName} {s.lastName}
                          {s.id === student.id && <span className="text-blue-600 ml-2">(TI!)</span>}
                        </p>
                        <p className="text-sm text-slate-500">Level {s.level}</p>
                      </div>
                    </div>
                    <Badge variant="default">⭐ {s.points} poena</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* SEKCIJA 6: MOJE PRISUSTVO */}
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

        {/* SEKCIJA 7: MOJI ZADACI */}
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
