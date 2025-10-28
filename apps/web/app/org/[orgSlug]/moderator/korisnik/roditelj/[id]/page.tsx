"use client"

import { use } from "react"
import { redirect } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { getCurrentSession, canViewParentProfile } from "@/lib/auth/mockAuth"
import { Header } from "@/components/layout/Header"
import { ViewParentProfile } from "@/components/profile-views/ViewParentProfile"
import { getParentById } from '@mekteb/shared'

export default function ModeratorViewParentPage({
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

  // Provjeri da li je korisnik moderator
  if (session.role !== "moderator") {
    redirect(`/org/${orgSlug}/${session.role}`)
  }

  const parentId = parseInt(id)

  // Provjeri dozvolu
  if (!canViewParentProfile(parentId)) {
    return (
      <>
        <Header
          role="moderator"
          userName={`${session.firstName} ${session.lastName}`}
          userEmail={session.email}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-red-600">Nemate dozvolu da vidite ovaj profil.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    )
  }

  // Dohvati roditelja
  const parent = getParentById(parentId)

  if (!parent) {
    return (
      <>
        <Header
          role="moderator"
          userName={`${session.firstName} ${session.lastName}`}
          userEmail={session.email}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-red-600">Roditelj nije pronađen.</p>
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
        role="moderator"
        userName={`${session.firstName} ${session.lastName}`}
        userEmail={session.email}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <ViewParentProfile
          parent={parent}
          orgSlug={orgSlug}
          showBackButton={true}
          backUrl={`/org/${orgSlug}/moderator`}
        />
      </div>
    </>
  )
}
