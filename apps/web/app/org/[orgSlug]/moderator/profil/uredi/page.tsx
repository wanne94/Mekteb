"use client"

import React from "react";

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EditAdminProfileForm, type AdminProfileData } from "@/components/forms/profile/EditAdminProfileForm"
import { EditProfileImageForm } from "@/components/forms/profile/EditProfileImageForm"
import { useAuth } from "@/hooks/useAuth"
import { Header } from "@/components/layout/Header"
import { useState } from "react"

export default function EditAdminProfilePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const router = useRouter()
  const { user, isLoading } = useAuth();

  // Kreiraj admin objekat iz session podataka
  const admin = user ? {
    firstName: user.name?.split(' ')[0] || '',
    lastName: user.name?.split(' ').slice(1).join(' ') || '',
    email: user.email || '',
    profileImage: user.image || null,
  } : null;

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
          userName={user?.name}
          userEmail={user?.email}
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

  const handleProfileDataSubmit = async (data: AdminProfileData) => {
    if (!user?.id) {
      console.error("User ID not found");
      return;
    }

    try {
      const response = await fetch(`/api/users/${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
        }),
      });

      if (!response.ok) {
        throw new Error('Greška pri ažuriranju profila');
      }

      setShowSuccess(true);
      // Redirect to moderator dashboard after 1.5 seconds
      setTimeout(() => {
        router.push(`/org/${orgSlug}/moderator`);
      }, 1500);
    } catch (error) {
      console.error("Greška pri ažuriranju profila:", error);
      alert("Došlo je do greške pri ažuriranju profila");
    }
  }

  const handleProfileImageSubmit = async (imageUrl: string) => {
    if (!user?.id) {
      console.error("User ID not found");
      return;
    }

    try {
      const response = await fetch(`/api/users/${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          avatarUrl: imageUrl,
        }),
      });

      if (!response.ok) {
        throw new Error('Greška pri ažuriranju profilne slike');
      }

      setShowSuccess(true);
      setTimeout(() => {
        router.push(`/org/${orgSlug}/moderator`);
      }, 1500);
    } catch (error) {
      console.error("Greška pri ažuriranju profilne slike:", error);
      alert("Došlo je do greške pri ažuriranju profilne slike");
    }
  }

  const handleCancel = () => {
    router.push(`/org/${orgSlug}/moderator`);
  }

  return (
    <>
      <Header
        role="moderator"
        userName={`${admin.firstName} ${admin.lastName}`}
        userEmail={admin.email}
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
