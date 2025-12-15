"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { useAuth } from "@/hooks/useAuth"
import { Header } from "@/components/layout/Header"
import { ViewParentProfile } from "@/components/profile-views/ViewParentProfile"
import { useParents, Parent } from "@/hooks/useParents"

export default function ModeratorViewParentPage({
  params
}: {
  params: Promise<{ orgSlug: string; id: string }>
}) {
  const { orgSlug, id } = use(params)
  const router = useRouter()
  const { user, isLoading: authLoading, isAuthenticated, getRoleInOrganization } = useAuth()
  const userRole = getRoleInOrganization(orgSlug)
  const { getParentById, loading: parentLoading } = useParents({ autoFetch: false })
  const [parent, setParent] = useState<Parent | null>(null)
  const [parentError, setParentError] = useState(false)

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [authLoading, isAuthenticated, router])

  useEffect(() => {
    if (!authLoading && isAuthenticated && userRole && userRole !== "moderator") {
      router.push(`/org/${orgSlug}/${userRole}`)
    }
  }, [authLoading, isAuthenticated, userRole, orgSlug, router])

  // Fetch parent data
  useEffect(() => {
    if (isAuthenticated && userRole === "moderator" && id) {
      getParentById(id)
        .then(data => setParent(data))
        .catch(() => setParentError(true))
    }
  }, [isAuthenticated, userRole, id, getParentById])

  // Loading state
  if (authLoading || parentLoading) {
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

  // Parent not found
  if (parentError || !parent) {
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
                <p className="text-red-600">Roditelj nije pronađen.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    )
  }

  // Transform parent data to match ViewParentProfile expectations
  const parentForView = {
    id: parent.id,
    firstName: parent.firstName,
    lastName: parent.lastName,
    email: parent.email,
    phone: parent.phone || "",
    profileImage: parent.profileImage || "",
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
        <ViewParentProfile
          parent={parentForView}
          orgSlug={orgSlug}
          showBackButton={true}
          backUrl={`/org/${orgSlug}/moderator`}
        />
      </div>
    </>
  )
}
