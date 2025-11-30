"use client"

import { use, useEffect, useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { useAuth } from "@/hooks/useAuth"
import { Header } from "@/components/layout/Header"
import { ViewMualimProfile } from "@/components/profile-views/ViewMualimProfile"
import { useMualims, Mualim } from "@/hooks/useMualims"

export default function ModeratorViewMualimPage({
  params
}: {
  params: Promise<{ orgSlug: string; id: string }>
}) {
  const { orgSlug, id } = use(params)
  const router = useRouter()
  const { user, isLoading: authLoading, isAuthenticated, getOrganizationIdBySlug, getRoleInOrganization } = useAuth()
  const organizationId = getOrganizationIdBySlug(orgSlug)
  const userRole = getRoleInOrganization(orgSlug)?.toLowerCase()
  const { getMualimById } = useMualims({ autoFetch: false })
  const [mualim, setMualim] = useState<Mualim | null>(null)
  const [mualimError, setMualimError] = useState(false)
  const [mualimLoading, setMualimLoading] = useState(false)
  const hasFetchedRef = useRef(false)

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [authLoading, isAuthenticated, router])

  useEffect(() => {
    if (!authLoading && isAuthenticated && userRole && userRole !== "moderator") {
      router.push(`/org/${orgSlug}/${userRole.toLowerCase()}`)
    }
  }, [authLoading, isAuthenticated, userRole, orgSlug, router])

  // Fetch mualim data
  useEffect(() => {
    if (isAuthenticated && userRole === "moderator" && id && organizationId && !hasFetchedRef.current) {
      hasFetchedRef.current = true
      setMualimLoading(true)
      getMualimById(id, organizationId)
        .then(data => setMualim(data))
        .catch(() => setMualimError(true))
        .finally(() => setMualimLoading(false))
    }
  }, [isAuthenticated, userRole, id, organizationId, getMualimById])

  // Loading state - wait for auth, organizationId, and mualim data
  const isLoading = authLoading ||
    (isAuthenticated && userRole === "moderator" && (!organizationId || mualimLoading))

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Učitavanje...</p>
        </div>
      </div>
    )
  }

  // Not authenticated
  if (!isAuthenticated || !user) {
    return null
  }

  // Wrong role
  if (userRole !== "moderator") {
    return null
  }

  const userName = user.name || user.email || ""
  const userEmail = user.email || ""

  // Mualim not found
  if (mualimError || !mualim) {
    return (
      <>
        <Header
          role="moderator"
          userName={userName}
          userEmail={userEmail}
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

  // Transform mualim data to match ViewMualimProfile expectations
  const mualimForView = {
    id: mualim.id,
    firstName: mualim.firstName,
    lastName: mualim.lastName,
    email: mualim.email,
    phone: mualim.phone || "",
    profileImage: mualim.profileImage || "",
    students: mualim.students,
  }

  return (
    <>
      <Header
        role="moderator"
        userName={userName}
        userEmail={userEmail}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <ViewMualimProfile
          mualim={mualimForView}
          orgSlug={orgSlug}
          showBackButton={true}
          backUrl={`/org/${orgSlug}/moderator`}
        />
      </div>
    </>
  )
}
