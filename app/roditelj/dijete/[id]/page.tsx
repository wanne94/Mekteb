import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  getStudentById,
  getMualimById,
  stepenNames,
  subjects,
  getCompletedSubjectsByStudent,
  getClassById,
} from "@/lib/mockData";

export default function DijeteDetaljPage({ params }: { params: { id: string } }) {
  const childId = parseInt(params.id);
  const child = getStudentById(childId);

  if (!child) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-4">Dijete nije pronađeno</h1>
            <Button asChild>
              <Link href="/roditelj">← Nazad na početnu</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const mualim = getMualimById(child.mualimId);
  const avgProgress = Math.round(
    (child.progress.akida +
      child.progress.fikh +
      child.progress.ahlak +
      child.progress.sira +
      child.progress.kuran) /
      5
  );

  // Prisustvo ovaj mjesec (zadnjih 20 dana)
  const recentAttendance = child.attendance.slice(0, 20);
  const presentCount = recentAttendance.filter((a) => a.present).length;
  const attendancePercentage = Math.round(
    (presentCount / recentAttendance.length) * 100
  );

  // Zadnjih 10 časova za detaljan prikaz
  const last10 = child.attendance.slice(0, 10);
  const presentIn10 = last10.filter((a) => a.present).length;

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
          <Button asChild variant="outline">
            <Link href="/roditelj">← Nazad</Link>
          </Button>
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
                  <span>Prisustvo ovaj mjesec</span>
                  <span className="font-semibold text-green-600">
                    {attendancePercentage}%
                  </span>
                </div>
                <Progress value={attendancePercentage} className="h-2" />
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

        {/* SEKCIJA 2: NAPREDAK PO PREDMETIMA */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Napredak po predmetima</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {subjects.map((subject) => {
                  const progressKey = subject.name.toLowerCase() as keyof typeof child.progress;
                  const progress = child.progress[progressKey] || 0;

                  return (
                    <div key={subject.id} className="flex items-center space-x-4">
                      <span className="text-2xl">{subject.icon}</span>
                      <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium">{subject.name}</span>
                          <span className="text-slate-600">{progress}%</span>
                        </div>
                        <Progress value={progress} className="h-2" />
                      </div>
                      <Badge
                        variant={
                          progress === 100
                            ? "default"
                            : progress > 0
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {progress === 100 ? "✅" : progress > 0 ? "⏳" : "📋"}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* SEKCIJA 3: POLOŽENI PREDMETI */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">🎓 Položeni predmeti</h2>
          {(() => {
            const completedSubjects = getCompletedSubjectsByStudent(childId);

            if (completedSubjects.length === 0) {
              return (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-slate-500 text-lg mb-2">
                      Još nema položenih predmeta
                    </p>
                    <p className="text-slate-400 text-sm">
                      Vaše dijete još nije položilo nijedan predmet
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
                    const mualimForSubject = getMualimById(completion.mualimId);

                    if (!subject) return null;

                    return (
                      <Card
                        key={completion.id}
                        className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50"
                      >
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <span className="text-3xl">{subject.icon}</span>
                              <div>
                                <CardTitle className="text-lg">{subject.name}</CardTitle>
                                <CardDescription className="mt-1">
                                  Položeno:{" "}
                                  {new Date(completion.completedAt).toLocaleDateString("bs-BA")}
                                </CardDescription>
                              </div>
                            </div>
                            {completion.certificateIssued && (
                              <Badge className="bg-green-600">✓ Sertifikat</Badge>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {/* Ocjena */}
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-slate-600">Ocjena:</span>
                            <Badge
                              className={
                                completion.grade === "odlican"
                                  ? "bg-green-600 px-3 py-1"
                                  : completion.grade === "vrlo-dobar"
                                  ? "bg-blue-600 px-3 py-1"
                                  : completion.grade === "dobar"
                                  ? "bg-yellow-600 px-3 py-1"
                                  : "bg-orange-600 px-3 py-1"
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
                            <span className="text-xl font-bold text-green-600">
                              {completion.finalScore}%
                            </span>
                          </div>

                          {/* Mualim */}
                          {mualimForSubject && (
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-slate-600">Odobrio:</span>
                              <span className="text-sm font-medium">
                                {mualimForSubject.firstName} {mualimForSubject.lastName}
                              </span>
                            </div>
                          )}

                          {/* Oblast i razred */}
                          {(completion.oblastNaziv || completion.classId) && (
                            <div className="pt-2 border-t space-y-2">
                              {completion.oblastNaziv && (
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-slate-600">Oblast:</span>
                                  <Badge
                                    variant="secondary"
                                    className="bg-blue-50 text-blue-700 border-blue-200"
                                  >
                                    {completion.oblastNaziv}
                                  </Badge>
                                </div>
                              )}
                              {completion.classId && (() => {
                                const razred = getClassById(completion.classId);
                                return razred ? (
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-600">Razred:</span>
                                    <span className="text-sm font-medium">{razred.naziv}</span>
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
                        </CardContent>
                      </Card>
                    );
                  })}
              </div>
            );
          })()}
        </div>

        {/* SEKCIJA 4: PRISUSTVO - POSLJEDNJIH 10 ČASOVA */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Prisustvo - posljednjih 10 časova
          </h2>
          <Card>
            <CardHeader>
              <CardDescription>
                Prisutan/a: {presentIn10}/10 časova ({Math.round((presentIn10 / 10) * 100)}%)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {last10.map((record, index) => {
                  const formattedDate = new Date(record.date).toLocaleDateString("bs-BA", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  });

                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 rounded border border-slate-200"
                    >
                      <span className="text-sm">{formattedDate}</span>
                      <span className="text-2xl">
                        {record.present ? (
                          <span className="text-green-600">✓</span>
                        ) : (
                          <span className="text-red-600">–</span>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
