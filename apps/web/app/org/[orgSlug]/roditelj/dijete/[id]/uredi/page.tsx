"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EditChildProfileForm, type ChildProfileData } from "@/components/forms/profile/EditChildProfileForm"
import { EditProfileImageForm } from "@/components/forms/profile/EditProfileImageForm"
import { getCurrentSession, getLegacyUserId } from "@/lib/auth/session"
import { Header } from "@/components/layout/Header"
import { getStudentById, updateStudent, updateStudentProfileImage } from '@mekteb/shared'
import { useState } from "react"
import { use } from "react"

export default function EditChildProfilePage({ params }: { params: Promise<{ orgSlug: string; id: string }> }) {
  const router = useRouter()
  const { orgSlug, id } = use(params)
  const childId = parseInt(id)

  const session = getCurrentSession()
  const parentId = getLegacyUserId() || 1

  const child = getStudentById(childId)
  const [showSuccess, setShowSuccess] = useState(false)

  if (!child) {
    return (
      <>
        <Header
          role="parent"
          userName={session ? `${session.firstName} ${session.lastName}` : undefined}
          userEmail={session?.email}
        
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

  // Security: Roditelj može mijenjati samo podatke svoje djece
  if (child.parentId !== parentId) {
    return (
      <>
        <Header
          role="parent"
          userName={session ? `${session.firstName} ${session.lastName}` : undefined}
          userEmail={session?.email}
        
        orgSlug={orgSlug}
      />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-red-600">Nemate dozvolu da mijenjate podatke ovog djeteta.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    )
  }

  const handleProfileDataSubmit = (data: ChildProfileData) => {
    const success = updateStudent(childId, data)

    if (success) {
      setShowSuccess(true)
      setTimeout(() => {
        router.push(`/roditelj/dijete/${childId}`)
      }, 1500)
    } else {
      alert("Greška pri čuvanju podataka. Pokušajte ponovo.")
    }
  }

  const handleProfileImageSubmit = (imageUrl: string) => {
    const success = updateStudentProfileImage(childId, imageUrl)

    if (success) {
      setShowSuccess(true)
      setTimeout(() => {
        router.push(`/roditelj/dijete/${childId}`)
      }, 1500)
    } else {
      alert("Greška pri čuvanju slike. Pokušajte ponovo.")
    }
  }

  const handleCancel = () => {
    router.push(`/roditelj/dijete/${childId}`)
  }

  return (
    <>
      <Header
        role="parent"
        userName={session ? `${session.firstName} ${session.lastName}` : undefined}
        userEmail={session?.email}
      
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Uredi profil djeteta
            </h1>
            <p className="text-slate-600">
              {child.firstName} {child.lastName}
            </p>
          </div>

          {/* Success Message */}
          {showSuccess && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 font-medium">
                ✓ Profil je uspješno ažuriran!
              </p>
            </div>
          )}

          {/* Profile Image Card */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Profilna slika</CardTitle>
            </CardHeader>
            <CardContent>
              <EditProfileImageForm
                currentImageUrl={child.profileImage}
                onSubmit={handleProfileImageSubmit}
                onCancel={handleCancel}
              />
            </CardContent>
          </Card>

          {/* Profile Data Card */}
          <Card>
            <CardHeader>
              <CardTitle>Lični podaci</CardTitle>
            </CardHeader>
            <CardContent>
              <EditChildProfileForm
                initialData={{
                  firstName: child.firstName,
                  lastName: child.lastName,
                  parentName: child.parentName,
                  dateOfBirth: child.dateOfBirth,
                  city: child.city,
                  phone: child.phone,
                }}
                onSubmit={handleProfileDataSubmit}
                onCancel={handleCancel}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
