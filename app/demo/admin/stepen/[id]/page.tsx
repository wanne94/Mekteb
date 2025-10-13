import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { getAllStudentsByStepen, stepenNames } from "@/temp/mockStudents";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function StepenPage({ params }: PageProps) {
  const { id } = await params;
  const stepenId = parseInt(id) as 1 | 2 | 3 | 4 | 5;

  // Validacija stepena
  if (stepenId < 1 || stepenId > 5 || isNaN(stepenId)) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-slate-600">Nevažeći stepen</p>
              <div className="mt-4 text-center">
                <Button asChild>
                  <Link href="/demo/admin">← Nazad na Admin Panel</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const students = getAllStudentsByStepen(stepenId);
  const stepenName = stepenNames[stepenId];

  return (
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
            <Link href="/demo/admin">← Nazad</Link>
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
                {Math.round(students.reduce((sum, s) => sum + s.napredak, 0) / students.length)}%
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
                {students.filter(s => s.napredak === 100).length}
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
                {students.map((student, index) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium text-slate-500">{index + 1}</TableCell>
                    <TableCell className="font-semibold text-slate-900">
                      {student.ime} {student.prezime}
                    </TableCell>
                    <TableCell className="text-slate-600">sin {student.imeOca}</TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant={student.napredak === 100 ? "default" : "secondary"}
                        className={student.napredak === 100 ? "bg-green-600" : ""}
                      >
                        {student.napredak}%
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Progress value={student.napredak} className="h-2" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
