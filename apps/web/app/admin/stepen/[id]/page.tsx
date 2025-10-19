import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/Header";
import { getCurrentSession } from "@/lib/auth/mockAuth";
import { getStudentsByStepen, stepenNames } from '@mekteb/shared';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function StepenPage({ params }: PageProps) {
  const { id } = await params;
  const stepenId = parseInt(id) as 1 | 2 | 3 | 4 | 5;
  const session = getCurrentSession();

  // Validacija stepena
  if (stepenId < 1 || stepenId > 5 || isNaN(stepenId)) {
    return (
      <>
        <Header
          role="admin"
          userName={session ? `${session.firstName} ${session.lastName}` : undefined}
          userEmail={session?.email}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-center text-slate-600">Nevažeći stepen</p>
                <div className="mt-4 text-center">
                  <Button asChild>
                    <Link href="/admin">← Nazad na Admin Panel</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    );
  }

  const students = getStudentsByStepen(stepenId);
  const stepenName = stepenNames[stepenId];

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
              {stepenName}
            </h1>
            <p className="text-slate-600">Lista svih učenika na ovom stepenu</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/admin">← Nazad</Link>
          </Button>
        </div>

        {/* Statistike */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Ukupno učenika</CardTitle>
              <CardDescription>Na ovom stepenu</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-slate-900">{students.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Prosječan napredak</CardTitle>
              <CardDescription>Svi učenici</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-blue-600">
                {students.length > 0
                  ? Math.round(
                      students.reduce((sum, s) => {
                        const avgProgress =
                          (s.progress.akida +
                            s.progress.fikh +
                            s.progress.ahlak +
                            s.progress.sira +
                            s.progress.kuran) /
                          5;
                        return sum + avgProgress;
                      }, 0) / students.length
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
                {students.filter(s => {
                  const avgProgress =
                    (s.progress.akida +
                      s.progress.fikh +
                      s.progress.ahlak +
                      s.progress.sira +
                      s.progress.kuran) /
                    5;
                  return avgProgress === 100;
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
                  <TableHead>Ime oca</TableHead>
                  <TableHead className="text-right">Napredak</TableHead>
                  <TableHead className="w-[200px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student, index) => {
                  const avgProgress = Math.round(
                    (student.progress.akida +
                      student.progress.fikh +
                      student.progress.ahlak +
                      student.progress.sira +
                      student.progress.kuran) /
                      5
                  );

                  return (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium text-slate-500">{index + 1}</TableCell>
                      <TableCell className="font-semibold text-slate-900">
                        {student.firstName} {student.lastName}
                      </TableCell>
                      <TableCell className="text-slate-600">sin {student.fatherName}</TableCell>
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
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
    </>
  );
}
