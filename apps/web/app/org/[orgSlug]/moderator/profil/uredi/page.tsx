"use client"

import React from "react";

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EditAdminProfileForm, type AdminProfileData } from "@/components/forms/profile/EditAdminProfileForm"
import { EditProfileImageForm } from "@/components/forms/profile/EditProfileImageForm"
import { useAuth } from "@/hooks/useAuth"
import { Header } from "@/components/layout/Header"
import { getAdminById, updateAdmin, updateAdminProfileImage } from '@mekteb/shared'
import { useState } from "react"

export default function EditAdminProfilePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const router = useRouter()
  const { session, isLoading } = useAuth();

  // Admin može mijenjati samo svoj profil (na ovoj stranici)
  const adminId = session?.userId ? parseInt(session.userId.replace('user_', ''), 10) : 1;
  const admin = getAdminById(adminId)

  const [showSuccess, setShowSuccess] = useState(false)

  if (isLoading) {
    return (
      <>
        <Header role="moderator" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Učitavanje...</p>
          </div>
        </div>
      </>
    );
  }

  if (!admin) {
    return (
      <>
        <Header
          role="moderator"
          userName={session ? `${session.firstName} ${session.lastName}` : undefined}
          userEmail={session?.email}
        
        orgSlug={orgSlug}
      />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-red-600">Admin nije pronađen.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    )
  }

  const handleProfileDataSubmit = (data: AdminProfileData) => {
    // Security: Admin može mijenjati samo svoj profil (na ovoj stranici)
    const success = updateAdmin(adminId, data)

    if (success) {
      setShowSuccess(true)
      // Redirect to admin dashboard after 1.5 seconds
      setTimeout(() => {
        router.push("/admin")
      }, 1500)
    } else {
      alert("Greška pri čuvanju podataka. Pokušajte ponovo.")
    }
  }

  const handleProfileImageSubmit = (imageUrl: string) => {
    const success = updateAdminProfileImage(adminId, imageUrl)

    if (success) {
      setShowSuccess(true)
      setTimeout(() => {
        router.push("/admin")
      }, 1500)
    } else {
      alert("Greška pri čuvanju slike. Pokušajte ponovo.")
    }
  }

  const handleCancel = () => {
    router.push("/admin")
  }

  return (
    <>
      <Header
        role="moderator"
        userName={session ? `${session.firstName} ${session.lastName}` : undefined}
        userEmail={session?.email}
      
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Uredi profil
            </h1>
            <p className="text-slate-600">Ažurirajte svoje lične podatke</p>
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
                currentImageUrl={admin.profileImage}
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
              <EditAdminProfileForm
                initialData={{
                  firstName: admin.firstName,
                  lastName: admin.lastName,
                  email: admin.email,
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
