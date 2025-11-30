"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { useAuth } from "@/hooks/useAuth"
import { Header } from "@/components/layout/Header"
import { ViewStudentProfile } from "@/components/profile-views/ViewStudentProfile"
import { useStudents, Student } from "@/hooks/useStudents"

export default function ModeratorViewStudentPage({
  params
}: {
  params: Promise<{ orgSlug: string; id: string }>
}) {
  const { orgSlug, id } = use(params)
  const router = useRouter()
  const { user, isLoading: authLoading, isAuthenticated, getOrganizationIdBySlug, getRoleInOrganization } = useAuth()

  const organizationId = getOrganizationIdBySlug(orgSlug)
  const userRole = getRoleInOrganization(orgSlug)

  const { getStudentById, loading: studentLoading } = useStudents({ autoFetch: false })
  const [student, setStudent] = useState<Student | null>(null)
  const [studentError, setStudentError] = useState(false)
  const [dataLoading, setDataLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [authLoading, isAuthenticated, router])

  useEffect(() => {
    if (!authLoading && isAuthenticated && userRole && userRole !== "MODERATOR") {
      const roleMap: Record<string, string> = {
        'MUALIM': 'mualim',
        'PARENT': 'roditelj',
        'STUDENT': 'dijete',
      }
      router.push(`/org/${orgSlug}/${roleMap[userRole] || userRole.toLowerCase()}`)
    }
  }, [authLoading, isAuthenticated, userRole, orgSlug, router])

  // Fetch student data
  useEffect(() => {
    if (isAuthenticated && userRole === "MODERATOR" && id && organizationId) {
      setDataLoading(true)
      getStudentById(id, organizationId)
        .then(data => {
          setStudent(data)
          setDataLoading(false)
        })
        .catch(() => {
          setStudentError(true)
          setDataLoading(false)
        })
    }
  }, [isAuthenticated, userRole, id, organizationId, getStudentById])

  // Loading state
  if (authLoading || dataLoading) {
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
  if (userRole !== "MODERATOR") {
    return null
  }

  const userName = user.name || user.email || ""
  const userEmail = user.email || ""

  // Student not found
  if (studentError || !student) {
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
                <p className="text-red-600">Učenik nije pronađen.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    )
  }

  // Transform student data to match ViewStudentProfile expectations
  const studentForView = {
    id: parseInt(student.id) || 0,
    firstName: student.firstName,
    lastName: student.lastName,
    parentName: student.parentName || "",
    dateOfBirth: student.dateOfBirth || "",
    city: student.city || "",
    phone: student.phone || "",
    profileImage: student.profileImage || "",
    stepen: student.stepen,
    mualimId: student.mualimId ? parseInt(student.mualimId) : undefined,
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
        <ViewStudentProfile
          student={studentForView}
          orgSlug={orgSlug}
          showBackButton={true}
          backUrl={`/org/${orgSlug}/moderator`}
          viewerRole="moderator"
        />
      </div>
    </>
  )
}
