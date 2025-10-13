import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  getChildrenByParentId,
  getMualimById,
  notifications,
  stepenNames,
  subjects,
} from "@/temp/mockData";

export default function RoditeljPage() {
  // Mock: pretpostavljamo da je roditelj ID = 1 (Mustafa Mahmutović)
  const parentId = 1;
  const myChildren = getChildrenByParentId(parentId);

  // Poruke od mualima (filtriramo za roditelja)
  const myNotifications = notifications.filter((n) => n.userType === "parent").slice(0, 5);

  // Prisustvo danas za svu djecu
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Roditelj Panel
            </h1>
            <p className="text-slate-600">Uvid u napredak i prisustvo svoje djece</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/demo">← Nazad</Link>
          </Button>
        </div>

        {/* SEKCIJA 1: MOJA DJECA */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Moja djeca</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myChildren.map((child) => {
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

              return (
                <Card key={child.id} className="relative overflow-hidden">
                  {/* Status badge u gornjem desnom uglu */}
                  <div className="absolute top-4 right-4">
                    {avgProgress >= 80 && (
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        ⭐ Odličan učenik
                      </Badge>
                    )}
                  </div>

                  <CardHeader>
                    <CardTitle className="text-xl">
                      {child.firstName} {child.lastName}
                    </CardTitle>
                    <CardDescription>
                      {stepenNames[child.stepen as keyof typeof stepenNames]}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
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

                    <div className="pt-2 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Level:</span>
                        <Badge variant="secondary">Level {child.level}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Poeni:</span>
                        <Badge variant="default">⭐ {child.points}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Mualim:</span>
                        <span className="font-medium">
                          {mualim ? `${mualim.firstName} ${mualim.lastName}` : "N/A"}
                        </span>
                      </div>
                    </div>

                    <Button asChild variant="outline" className="w-full mt-4">
                      <Link href={`/demo/roditelj/dijete/${child.id}`}>
                        Vidi detalje →
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* SEKCIJA 2: BRZE INFORMACIJE */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Brze informacije</h2>
          <div className="space-y-4">
            {myChildren.map((child) => {
              const todayRecord = child.attendance.find((a) => a.date === today);
              const wasPresent = todayRecord?.present;

              return (
                <div key={child.id}>
                  {wasPresent === false && (
                    <Alert className="border-red-200 bg-red-50">
                      <AlertDescription className="text-red-800">
                        🔔 <strong>{child.firstName}</strong> je danas bio/la odsutan/a sa časa
                      </AlertDescription>
                    </Alert>
                  )}
                  {wasPresent === true && (
                    <Alert className="border-green-200 bg-green-50">
                      <AlertDescription className="text-green-800">
                        ✅ <strong>{child.firstName}</strong> je danas prisustvovao/la času
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              );
            })}

            {/* Dodatne informacije */}
            {myNotifications.length > 0 && (
              <Alert className="border-blue-200 bg-blue-50">
                <AlertDescription className="text-blue-800">
                  📧 Imate {myNotifications.filter((n) => !n.read).length} novih poruka od
                  mualima
                </AlertDescription>
              </Alert>
            )}
          </div>
        </div>

        {/* SEKCIJA 3: NAPREDAK DJECE PO PREDMETIMA */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Napredak djece po predmetima
          </h2>
          <div className="space-y-8">
            {myChildren.map((child) => (
              <Card key={child.id}>
                <CardHeader>
                  <CardTitle>
                    {child.firstName} {child.lastName}
                  </CardTitle>
                  <CardDescription>
                    {stepenNames[child.stepen as keyof typeof stepenNames]}
                  </CardDescription>
                </CardHeader>
                <CardContent>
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
            ))}
          </div>
        </div>

        {/* SEKCIJA 4: PRISUSTVO PREGLED */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Prisustvo - posljednjih 10 časova</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {myChildren.map((child) => {
              const last10 = child.attendance.slice(0, 10);
              const presentIn10 = last10.filter((a) => a.present).length;

              return (
                <Card key={child.id}>
                  <CardHeader>
                    <CardTitle>
                      {child.firstName} {child.lastName}
                    </CardTitle>
                    <CardDescription>
                      Prisutan/a: {presentIn10}/10 časova ({Math.round((presentIn10 / 10) * 100)}
                      %)
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {last10.map((record, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-2 rounded border border-slate-200"
                        >
                          <span className="text-sm">{record.date}</span>
                          <span className="text-2xl">
                            {record.present ? (
                              <span className="text-green-600">✓</span>
                            ) : (
                              <span className="text-red-600">–</span>
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* SEKCIJA 5: PORUKE OD MUALIMA */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Poruke od mualima</h2>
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
                <p className="text-sm text-slate-500 text-center py-4">Nema novih poruka</p>
              )}
              <Button variant="outline" className="w-full mt-6">
                📧 Pošalji poruku mualimom
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
