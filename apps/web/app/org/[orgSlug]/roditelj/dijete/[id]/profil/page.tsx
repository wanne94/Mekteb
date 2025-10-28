"use client"

import { use } from "react"
import { redirect } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { getCurrentSession, canViewStudentProfile } from "@/lib/auth/mockAuth"
import { Header } from "@/components/layout/Header"
import { ViewStudentProfile } from "@/components/profile-views/ViewStudentProfile"
import { getStudentById } from '@mekteb/shared'

export default function ParentViewChildProfilePage({
  params
}: {
  params: Promise<{ orgSlug: string; id: string }>
}) {
  const { orgSlug, id } = use(params)
  const session = getCurrentSession()

  // Provjeri autentifikaciju
  if (!session) {
    redirect(`/org/${orgSlug}/login`)
  }

  // Provjeri da li je korisnik roditelj
  if (session.role !== "parent") {
    redirect(`/org/${orgSlug}/${session.role}`)
  }

  const studentId = parseInt(id)

  // Provjeri dozvolu - roditelj može vidjeti samo svoju djecu
  if (!canViewStudentProfile(studentId)) {
    return (
      <>
        <Header
          role="parent"
          userName={`${session.firstName} ${session.lastName}`}
          userEmail={session.email}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-red-600">Nemate dozvolu da vidite ovaj profil. Možete vidjeti samo profile svoje djece.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    )
  }

  // Dohvati dijete
  const student = getStudentById(studentId)

  if (!student) {
    return (
      <>
        <Header
          role="parent"
          userName={`${session.firstName} ${session.lastName}`}
          userEmail={session.email}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-red-600">Dijete nije pronađeno.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Header
        role="parent"
        userName={`${session.firstName} ${session.lastName}`}
        userEmail={session.email}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <ViewStudentProfile
          student={student}
          orgSlug={orgSlug}
          showBackButton={true}
          backUrl={`/org/${orgSlug}/roditelj`}
          viewerRole="parent"
        />
      </div>
    </>
  )
}
