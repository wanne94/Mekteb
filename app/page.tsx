"use client"

import * as React from "react"
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
  addNewStudent,
  type NewStudentData,
  type NewParentData,
} from "@/temp/mockData";

export default function Home() {
  const [isEnrollDialogOpen, setIsEnrollDialogOpen] = React.useState(false)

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
      phone: data.parentPhone,
      parentId: 0,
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
      // Dodaj novog učenika
      const newStudent = addNewStudent(newStudentData, parentData)

      console.log("Novi učenik uspješno upisano:", newStudent)

      // Zatvori dialog
      setIsEnrollDialogOpen(false)

      // Obavijesti roditelja
      alert(`Uspješno ste upisali dijete ${data.firstName} ${data.lastName} u mekteb!\n\nBićete kontaktirani u najkraćem roku radi dodjele stepena i mualima.\n\nID prijave: ${newStudent.id}`)
    } catch (error) {
      console.error("Greška prilikom upisa djeteta:", error)
      alert("Došlo je do greške prilikom upisa. Molimo pokušajte ponovo.")
    }
  }
  const roles = [
    {
      title: "Admin",
      description: "Pregled svih učenika i statističkih podataka",
      href: "/demo/admin",
      icon: "👨‍💼",
    },
    {
      title: "Mualim",
      description: "Praćenje učenika, prisustva i napretka",
      href: "/demo/mualim",
      icon: "👨‍🏫",
    },
    {
      title: "Roditelj",
      description: "Uvid u napredak i prisustvo svog djeteta",
      href: "/demo/roditelj",
      icon: "👨‍👩‍👧",
    },
    {
      title: "Dijete",
      description: "Pregled vlastitog napretka i zadataka",
      href: "/demo/dijete",
      icon: "👦",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero sekcija sa video pozadinom */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video pozadina */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-video.mov" type="video/mp4" />
        </video>

        {/* Overlay za tamnjenje videa */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Sadržaj hero sekcije */}
        <div className="relative z-10 text-center px-4 space-y-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
            Mekteb
          </h1>
          <p className="text-xl md:text-3xl text-white/90 max-w-3xl mx-auto">
            Moderna aplikacija za praćenje napretka učenika u mektebu
          </p>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Sistem omogućava pregled podataka, prisustva i napretka kroz različite nivoe učenja
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/70 animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>

      {/* Sekcija za upis djeteta */}
      <div className="bg-gradient-to-b from-blue-50 to-slate-50 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Upiši dijete u mekteb
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
              Popunite formu i prijavite svoje dijete za upis u mekteb. Kontaktiraćemo vas u najkraćem roku.
            </p>
          </div>

          <Card className="shadow-2xl">
            <CardHeader className="text-center bg-gradient-to-r from-blue-500 to-blue-600 text-white">
              <div className="text-5xl mb-3">📝</div>
              <CardTitle className="text-2xl">Prijava za upis</CardTitle>
              <CardDescription className="text-blue-50">
                Započnite proces upisa vašeg djeteta u mekteb
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <Button
                onClick={() => setIsEnrollDialogOpen(true)}
                className="w-full text-lg py-6 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
              >
                Popuni formu za upis →
              </Button>
              <p className="text-sm text-slate-500 text-center mt-4">
                * Sva obavezna polja moraju biti popunjena
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Sekcija za prijavu */}
      <div className="bg-gradient-to-b from-slate-50 to-slate-100 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Naslov sekcije */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Prijavi se
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Odaberite svoju ulogu i pristupite svom dashboard-u
            </p>
          </div>

          {/* Kartice sa ulogama */}
          <div className="grid md:grid-cols-2 gap-6">
            {roles.map((role) => (
              <Card key={role.title} className="hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardHeader>
                  <div className="text-5xl mb-3">{role.icon}</div>
                  <CardTitle className="text-2xl">{role.title}</CardTitle>
                  <CardDescription className="text-base">{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full text-lg py-6">
                    <Link href={role.href}>Prijavi se kao {role.title}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Features sekcija */}
      <div className="bg-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Funkcionalnosti
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="font-semibold text-xl text-slate-900 mb-2">Profili učenika</h3>
              <p className="text-slate-600">
                Praćenje osnovnih podataka i kontakt informacija za svakog učenika
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="font-semibold text-xl text-slate-900 mb-2">Nivoi učenja</h3>
              <p className="text-slate-600">
                Sistematsko praćenje napretka kroz I, II i V stepen
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="font-semibold text-xl text-slate-900 mb-2">Prisustvo</h3>
              <p className="text-slate-600">
                Evidencija i pregled prisustva učenika na časovima
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-300">Mekteb © {new Date().getFullYear()}</p>
        </div>
      </footer>

      {/* Dialog za upis djeteta */}
      <Dialog open={isEnrollDialogOpen} onOpenChange={setIsEnrollDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Upiši dijete u mekteb</DialogTitle>
            <DialogDescription>
              Popunite formu sa osnovnim podacima o djetetu i kontakt informacijama.
              Format datuma rođenja:npr. 15.03.2010
            </DialogDescription>
          </DialogHeader>
          <EnrollStudentForm
            onSubmit={handleEnrollStudent}
            onCancel={() => setIsEnrollDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
