"use client"

import React from "react";

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EditMualimProfileForm, type MualimProfileData } from "@/components/forms/profile/EditMualimProfileForm"
import { EditProfileImageForm } from "@/components/forms/profile/EditProfileImageForm"
import { useAuth } from "@/hooks/useAuth"
import { Header } from "@/components/layout/Header"
import { getMualimById, updateMualim, updateMualimProfileImage } from '@mekteb/shared'
import { useState } from "react"

export default function EditMualimProfilePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const router = useRouter()
  const { session, isLoading } = useAuth();

  // Mualim može mijenjati samo svoj profil
  const mualimId = session?.userId ? parseInt(session.userId.replace('user_', ''), 10) : 1;
  const mualim = getMualimById(mualimId)

  const [showSuccess, setShowSuccess] = useState(false)

  if (isLoading) {
    return (
      <>
        <Header role="mualim" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Učitavanje...</p>
          </div>
        </div>
      </>
    );
  }

  if (!mualim) {
    return (
      <>
        <Header
          role="mualim"
          userName={session ? `${session.firstName} ${session.lastName}` : undefined}
          userEmail={session?.email}
        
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

  const handleProfileDataSubmit = (data: MualimProfileData) => {
    // Security: Mualim može mijenjati samo svoj profil
    const success = updateMualim(mualimId, data)

    if (success) {
      setShowSuccess(true)
      // Redirect to mualim dashboard after 1.5 seconds
      setTimeout(() => {
        router.push("/mualim")
      }, 1500)
    } else {
      alert("Greška pri čuvanju podataka. Pokušajte ponovo.")
    }
  }

  const handleProfileImageSubmit = (imageUrl: string) => {
    const success = updateMualimProfileImage(mualimId, imageUrl)

    if (success) {
      setShowSuccess(true)
      setTimeout(() => {
        router.push("/mualim")
      }, 1500)
    } else {
      alert("Greška pri čuvanju slike. Pokušajte ponovo.")
    }
  }

  const handleCancel = () => {
    router.push("/mualim")
  }

  return (
    <>
      <Header
        role="mualim"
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
                currentImageUrl={mualim.profileImage}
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
              <EditMualimProfileForm
                initialData={{
                  firstName: mualim.firstName,
                  lastName: mualim.lastName,
                  email: mualim.email,
                  phone: mualim.phone,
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
