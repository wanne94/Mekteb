"use client"

import * as React from "react"
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EnrollStudentForm, StudentFormData } from "@/components/forms/EnrollStudentForm";
import { convertDateToISO } from "@/lib/utils/dateUtils";
import {
  addNewStudent,
  type NewStudentData,
  type NewParentData,
} from '@mekteb/shared';

// Import komponenti
import { HomeHeader } from "@/components/layout/HomeHeader";
import { LanguageProvider, useLanguage } from "@/lib/contexts/LanguageContext";
import { messages } from "@/messages";

function HomeContent() {
  const { t } = useLanguage();
  const [isEnrollDialogOpen, setIsEnrollDialogOpen] = React.useState(false)

  const handleEnrollStudent = (data: StudentFormData) => {
    // Konvertuj datum iz dd.mm.yyyy u ISO format
    const isoDateOfBirth = convertDateToISO(data.dateOfBirth)

    try {
      if (data.userType === "parent") {
        // Roditelj upisuje dijete
        const newStudentData: NewStudentData = {
          firstName: data.firstName,
          lastName: data.lastName,
          parentName: data.parentName,
          dateOfBirth: isoDateOfBirth,
          city: data.city,
          phone: data.parentPhone,
          parentId: 0,
          address: data.address,
          notes: data.notes,
        }

        const parentData: NewParentData = {
          firstName: data.parentFirstName,
          lastName: data.parentLastName,
          email: data.parentEmail,
          phone: data.parentPhone,
        }

        const newStudent = addNewStudent(newStudentData, parentData)

        console.log("Novi učenik uspješno upisan:", newStudent)
        console.log("Organizacija:", data.organizationId)

        setIsEnrollDialogOpen(false)

        alert(`Uspješno ste upisali dijete ${data.firstName} ${data.lastName} u mekteb!\n\nBićete kontaktirani u najkraćem roku radi dodjele stepena i mualima.\n\nID prijave: ${newStudent.id}`)
      } else {
        // Učenik se sam upisuje
        const newStudentData: NewStudentData = {
          firstName: data.firstName,
          lastName: data.lastName,
          parentName: data.parentName || "",
          dateOfBirth: isoDateOfBirth,
          city: data.city,
          phone: data.parentPhone,
          parentId: 0,
          address: data.address,
          notes: data.notes,
        }

        // Kreiraj parent data sa podacima učenika (kao kontakt)
        const parentData: NewParentData = {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.parentEmail,
          phone: data.parentPhone,
        }

        const newStudent = addNewStudent(newStudentData, parentData)

        console.log("Novi učenik uspješno upisan:", newStudent)
        console.log("Organizacija:", data.organizationId)

        setIsEnrollDialogOpen(false)

        alert(`Uspješno ste se upisali u mekteb!\n\nBićete kontaktirani u najkraćem roku radi dodjele stepena i mualima.\n\nID prijave: ${newStudent.id}`)
      }
    } catch (error) {
      console.error("Greška prilikom upisa:", error)
      alert("Došlo je do greške prilikom upisa. Molimo pokušajte ponovo.")
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <HomeHeader />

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
      <div id="upis" className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 py-24 px-4 scroll-mt-16 overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Naslov sekcije */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-4">
              {t("enrollment.sectionTitle")}
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              {t("enrollment.sectionSubtitle")}
            </p>
          </div>

          {/* Split Layout: Benefits + CTA */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Lijeva strana: Benefits */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-slate-900 mb-8">
                Zašto upisati dijete u mekteb?
              </h3>

              {/* Benefit 1 */}
              <div className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300">
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-3xl shadow-lg shadow-green-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  👨‍🏫
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-slate-900 mb-1">Stručni Mualimi</h4>
                  <p className="text-slate-600">Iskusni i edukovani mualimi koji su posvećeni razvoju svakog djeteta.</p>
                </div>
              </div>

              {/* Benefit 2 */}
              <div className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300">
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-3xl shadow-lg shadow-blue-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  📊
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-slate-900 mb-1">Individualno Praćenje</h4>
                  <p className="text-slate-600">Detaljan uvid u napredak vašeg djeteta kroz sve predmete i nivoe učenja.</p>
                </div>
              </div>

              {/* Benefit 3 */}
              <div className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300">
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-3xl shadow-lg shadow-purple-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  🕐
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-slate-900 mb-1">Fleksibilni Termini</h4>
                  <p className="text-slate-600">Prilagođeni termini nastave koji odgovaraju rasporedu vaše porodice.</p>
                </div>
              </div>

              {/* Benefit 4 */}
              <div className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300">
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-3xl shadow-lg shadow-pink-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  💻
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-slate-900 mb-1">Online Pristup</h4>
                  <p className="text-slate-600">24/7 pristup platformi za praćenje napretka i komunikaciju sa mualimima.</p>
                </div>
              </div>
            </div>

            {/* Desna strana: CTA Kartica */}
            <div className="relative">
              {/* Decorative glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-600 rounded-3xl blur-2xl opacity-20"></div>

              <Card className="relative shadow-2xl border-2 border-white/50 backdrop-blur-sm bg-white/90 hover:shadow-[0_20px_60px_-15px_rgba(79,70,229,0.3)] hover:scale-[1.02] transition-all duration-500">
                <CardHeader className="text-center bg-gradient-to-r from-blue-500 via-purple-500 to-blue-600 text-white rounded-t-xl">
                  <div className="text-6xl mb-4 animate-bounce">📝</div>
                  <CardTitle className="text-3xl font-bold">{t("enrollment.cardTitle")}</CardTitle>
                  <CardDescription className="text-blue-50 text-lg mt-2">
                    {t("enrollment.cardDescription")}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-8 pb-8 px-8">
                  <Button
                    onClick={() => setIsEnrollDialogOpen(true)}
                    className="w-full text-xl py-8 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-600 hover:from-blue-600 hover:via-purple-600 hover:to-blue-700 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 font-semibold"
                  >
                    {t("enrollment.buttonText")} ✨
                  </Button>
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <p className="text-sm text-slate-600 text-center flex items-center justify-center gap-2">
                      <span className="text-lg">ℹ️</span>
                      {t("enrollment.note")}
                    </p>
                  </div>

                  {/* Trust indicators */}
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <div className="flex items-center justify-center gap-6 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <span className="text-green-500">✓</span>
                        <span>Besplatno</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Kontakt Info */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">{t("footer.contact")}</h3>
              <div className="space-y-3 text-slate-300">
                <p className="flex items-center gap-2">
                  <span>📧</span>
                  <a href="mailto:info@mekteb.ba" className="hover:text-blue-400 transition-colors">
                    info@mekteb.ba
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <span>📱</span>
                  <a href="tel:+38733123456" className="hover:text-blue-400 transition-colors">
                    +387 33 123 456
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <span>📍</span>
                  <span>{t("footer.location")}</span>
                </p>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">{t("footer.quickLinks")}</h3>
              <div className="space-y-2 text-slate-300">
                <a href="/o-nama" className="block hover:text-blue-400 transition-colors">
                  {t("footer.aboutUs")}
                </a>
                <a href="/predmeti" className="block hover:text-blue-400 transition-colors">
                  {t("footer.subjects")}
                </a>
                <a href="/nivoi" className="block hover:text-blue-400 transition-colors">
                  {t("footer.levels")}
                </a>
                <a href="/login" className="block hover:text-blue-400 transition-colors">
                  {t("footer.login")}
                </a>
              </div>
            </div>

            {/* O Mektebu */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">{t("footer.mekteb")}</h3>
              <p className="text-slate-300 leading-relaxed">
                {t("footer.description")}
              </p>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-slate-700 pt-6 text-center">
            <p className="text-slate-400">
              © {new Date().getFullYear()} {t("footer.copyright")}
            </p>
          </div>
        </div>
      </footer>

      {/* Dialog za upis djeteta */}
      <Dialog open={isEnrollDialogOpen} onOpenChange={setIsEnrollDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t("enrollment.dialogTitle")}</DialogTitle>
            <DialogDescription>
              {t("enrollment.dialogDescription")}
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

export default function Home() {
  return (
    <LanguageProvider messages={messages}>
      <HomeContent />
    </LanguageProvider>
  );
}
