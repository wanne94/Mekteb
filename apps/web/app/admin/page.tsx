"use client"

import * as React from "react"
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EnrollStudentForm, StudentFormData } from "@/components/EnrollStudentForm";
import { convertDateToISO } from "@/lib/dateUtils";
import {
  students,
  mualims,
  getTotalStats,
  getStudentsByStepen,
  stepenNames,
  addNewStudent,
  getAllRazredi,
  subjects,
  type NewStudentData,
  type NewParentData,
} from '@mekteb/shared';

export default function AdminPage() {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const stats = getTotalStats();
  const razredi = getAllRazredi();

  const handleEnrollStudent = (data: StudentFormData) => {
    // Konvertuj datum iz dd.mm.yyyy u ISO format
    const isoDateOfBirth = convertDateToISO(data.dateOfBirth)

    // Pripremi podatke za novog učenika
    const newStudentData: NewStudentData = {
      firstName: data.firstName,
      lastName: data.lastName,
      parentName: data.parentName, // Ime roditelja
      dateOfBirth: isoDateOfBirth,
      city: data.city, // Grad
      phone: data.parentPhone, // Telefon roditelja kao kontakt
      parentId: 0, // Placeholder - biće popunjen u addNewStudent funkciji
      address: data.address,
      notes: data.notes,
    }

    // Pripremi podatke za roditelja
    const parentData: NewParentData = {
      firstName: data.parentFirstName,
      lastName: data.parentLastName,
      email: data.parentEmail,
      phone: data.parentPhone,
    }

    try {
      // Dodaj novog učenika (funkcija će kreirati roditelja ako ne postoji)
      const newStudent = addNewStudent(newStudentData, parentData)

      console.log("Novi učenik uspješno dodat:", newStudent)

      // Zatvorit će se dialog
      setIsDialogOpen(false)

      // Obavijesti korisnika
      alert(`Dijete ${data.firstName} ${data.lastName} je uspješno upisano u mekteb!\n\nID: ${newStudent.id}\nRoditelj: ${data.parentFirstName} ${data.parentLastName}`)
    } catch (error) {
      console.error("Greška prilikom upisa djeteta:", error)
      alert("Došlo je do greške prilikom upisa djeteta. Molimo pokušajte ponovo.")
    }
  }

  // Danas prisutni/odsutni učenici (uzimamo prvih 8)
  const today = new Date().toISOString().split("T")[0];
  const presentStudents = students
    .filter((s) => {
      const todayRecord = s.attendance.find((a) => a.date === today);
      return todayRecord?.present === true;
    })
    .slice(0, 8);

  const absentStudents = students
    .filter((s) => {
      const todayRecord = s.attendance.find((a) => a.date === today);
      return todayRecord?.present === false;
    })
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Admin Panel
            </h1>
            <p className="text-slate-600">Pregled svih učenika i statističkih podataka</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => setIsDialogOpen(true)} variant="default">
              ➕ Upiši novo dijete
            </Button>
            <Button asChild variant="outline">
              <Link href="/">← Nazad</Link>
            </Button>
          </div>
        </div>

        {/* SEKCIJA 1: STATISTIKA */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Statistika</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Ukupno učenika</CardTitle>
                <CardDescription>Trenutno aktivnih</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-slate-900">{stats.totalStudents}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Ukupno mualima</CardTitle>
                <CardDescription>Aktivnih predavača</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-slate-900">{stats.totalMualims}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Prisustvo danas</CardTitle>
                <CardDescription>Prisutnih učenika</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-green-600">
                  {stats.presentToday}/{stats.totalToday}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  {Math.round((stats.presentToday / stats.totalToday) * 100)}%
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Prosječan napredak</CardTitle>
                <CardDescription>Svi nivoi</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-blue-600">{stats.avgProgress}%</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* SEKCIJA: BRZI LINKOVI - ADMIN FUNKCIONALNOSTI */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Administratorske funkcije</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Upravljanje predmetima */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-blue-100">
              <Link href="/admin/predmeti">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-3xl">📚</span>
                      Upravljaj predmetima
                    </CardTitle>
                  </div>
                  <CardDescription>Dodavanje, uređivanje i brisanje predmeta</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Ukupno predmeta:</span>
                      <Badge variant="secondary">{subjects.length}</Badge>
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      Otvori →
                    </Button>
                  </div>
                </CardContent>
              </Link>
            </Card>

            {/* Svi razredi */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-green-100">
              <Link href="/admin/razredi">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-3xl">🏫</span>
                      Svi razredi
                    </CardTitle>
                  </div>
                  <CardDescription>Upravljanje svim razredima u mektebu</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Ukupno razreda:</span>
                      <Badge variant="secondary">{razredi.length}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Ukupno učenika:</span>
                      <Badge variant="secondary">
                        {razredi.reduce((sum, r) => sum + r.studentIds.length, 0)}
                      </Badge>
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      Otvori →
                    </Button>
                  </div>
                </CardContent>
              </Link>
            </Card>

            {/* Upiši novo dijete */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-purple-100">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-3xl">➕</span>
                    Upiši novo dijete
                  </CardTitle>
                </div>
                <CardDescription>Dodavanje novog učenika u mekteb</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm text-slate-600">
                    Upisivanje novog djeteta u mekteb sa podacima roditelja
                  </p>
                  <Button variant="outline" className="w-full mt-4" onClick={() => setIsDialogOpen(true)}>
                    Upiši dijete →
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* SEKCIJA 2: UČENICI PO STEPENIMA */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Učenici po stepenima</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5].map((stepen) => {
              const stepenStudents = getStudentsByStepen(stepen as 1 | 2 | 3 | 4 | 5);
              return (
                <Card key={stepen}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{stepenNames[stepen as keyof typeof stepenNames]}</CardTitle>
                      <Badge variant="secondary">{stepenStudents.length} učenika</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="outline" className="w-full">
                      <Link href={`/admin/stepen/${stepen}`}>
                        Vidi sve učenike →
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* SEKCIJA 3: MUALIMI */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Mualimi</h2>
            <Button variant="default" size="sm">
              ➕ Dodaj mualima
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mualims.map((mualim) => (
              <Card key={mualim.id}>
                <CardHeader>
                  <CardTitle>
                    {mualim.firstName} {mualim.lastName}
                  </CardTitle>
                  <CardDescription>
                    {mualim.studentIds.length} učenika
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="text-sm">
                    <p className="text-slate-500">Email:</p>
                    <p className="font-medium">{mualim.email}</p>
                  </div>
                  <div className="text-sm">
                    <p className="text-slate-500">Telefon:</p>
                    <p className="font-medium">{mualim.phone}</p>
                  </div>
                  <div className="text-sm">
                    <p className="text-slate-500">Stepeni:</p>
                    <div className="flex gap-2 mt-1">
                      {mualim.stepenIds.map((stepenId) => (
                        <Badge key={stepenId} variant="outline">
                          {["I", "II", "III", "IV", "V"][stepenId - 1]}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-4">
                    Vidi detalje
                  </Button>
                </CardContent>
              </Card>
            ))}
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
                <CardDescription>{presentStudents.length} učenika prisutno</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {presentStudents.map((student) => (
                    <li key={student.id} className="flex items-center justify-between">
                      <span className="text-sm">
                        {student.firstName} {student.lastName}
                      </span>
                      <Badge variant="outline">{stepenNames[student.stepen as keyof typeof stepenNames]}</Badge>
                    </li>
                  ))}
                </ul>
                {presentStudents.length === 0 && (
                  <p className="text-sm text-slate-500">Nema podataka za danas</p>
                )}
              </CardContent>
            </Card>

            {/* Odsutni */}
            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">Odsutni učenici</CardTitle>
                <CardDescription>{absentStudents.length} učenika odsutno</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {absentStudents.map((student) => (
                    <li key={student.id} className="flex items-center justify-between">
                      <span className="text-sm">
                        {student.firstName} {student.lastName}
                      </span>
                      <Badge variant="outline">{stepenNames[student.stepen as keyof typeof stepenNames]}</Badge>
                    </li>
                  ))}
                </ul>
                {absentStudents.length === 0 && (
                  <p className="text-sm text-green-600 font-medium">
                    Svi učenici prisutni! 🎉
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

      </div>

      {/* Dialog za upis novog djeteta */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Upiši novo dijete u mekteb</DialogTitle>
            <DialogDescription>
              Popunite formu sa osnovnim podacima o djetetu i kontakt informacijama roditelja.
            </DialogDescription>
          </DialogHeader>
          <EnrollStudentForm
            onSubmit={handleEnrollStudent}
            onCancel={() => setIsDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
