"use client"

import { use } from "react"
import { redirect } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { getCurrentSession, getLegacyUserId } from "@/lib/auth/session"
import { Header } from "@/components/layout/Header"
import { ViewMualimProfile } from "@/components/profile-views/ViewMualimProfile"
import { getMualimById, getStudentById } from '@mekteb/shared'

export default function StudentViewMualimPage({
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

  // Provjeri da li je korisnik učenik
  if (session.role !== "dijete") {
    redirect(`/org/${orgSlug}/${session.role}`)
  }

  const mualimId = parseInt(id)

  // Dohvati učenika (koristimo getLegacyUserId za kompatibilnost sa number ID-ovima)
  const studentId = getLegacyUserId();
  const student = getStudentById(studentId)

  // Provjeri da li je ovo zaista mualim ovog učenika
  if (!student || student.mualimId !== mualimId) {
    return (
      <>
        <Header
          role="dijete"
          userName={`${session.firstName} ${session.lastName}`}
          userEmail={session.email}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-red-600">Nemate dozvolu da vidite ovaj profil. Možete vidjeti samo profil vašeg mualima.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    )
  }

  // Dohvati mualima
  const mualim = getMualimById(mualimId)

  if (!mualim) {
    return (
      <>
        <Header
          role="dijete"
          userName={`${session.firstName} ${session.lastName}`}
          userEmail={session.email}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-red-600">Mualim nije pronađen.</p>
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
        role="dijete"
        userName={`${session.firstName} ${session.lastName}`}
        userEmail={session.email}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <ViewMualimProfile
          mualim={mualim}
          orgSlug={orgSlug}
          showBackButton={true}
          backUrl={`/org/${orgSlug}/dijete`}
        />
      </div>
    </>
  )
}
