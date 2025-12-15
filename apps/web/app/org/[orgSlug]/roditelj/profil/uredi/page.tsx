"use client"

import React, { useState, useEffect } from "react";

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EditParentProfileForm } from "@/components/forms/profile/EditParentProfileForm"
import type { ParentProfileData } from "@/components/forms/profile/EditParentProfileForm"
import { EditProfileImageForm } from "@/components/forms/profile/EditProfileImageForm"
import { useAuth } from "@/hooks/useAuth"
import { useParents, Parent } from "@/hooks/useParents"
import { Header } from "@/components/layout/Header"

export default function EditParentProfilePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const router = useRouter()
  const { session, isLoading: authLoading, getOrganizationIdBySlug } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);
  const [parent, setParent] = useState<Parent | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const { getParentByUserId, updateParent, loading: parentLoading } = useParents({ autoFetch: false });

  // Fetch parent data
  useEffect(() => {
    async function fetchParent() {
      // TODO: Koristimo user.id umjesto parentId jer parentId ne postoji u session
      const userId = session?.user?.id;
      if (userId && organizationId) {
        try {
          const data = await getParentByUserId(userId, organizationId);
          setParent(data);
        } catch (error) {
          console.error('Error fetching parent:', error);
        }
      }
    }
    fetchParent();
  }, [session?.user?.id, organizationId, getParentByUserId]);

  const isLoading = authLoading || parentLoading;

  if (isLoading) {
    return (
      <>
        <Header role="parent" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Učitavanje...</p>
          </div>
        </div>
      </>
    );
  }

  if (!parent) {
    return (
      <>
        <Header
          role="parent"
          userName={session?.user?.name}
          userEmail={session?.user?.email}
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

  const handleProfileDataSubmit = async (data: ParentProfileData) => {
    if (!parent?.id || !organizationId) return;

    try {
      await updateParent(parent.id, data, organizationId);
      setShowSuccess(true);
      setTimeout(() => {
        router.push(`/org/${orgSlug}/roditelj`);
      }, 1500);
    } catch {
      alert("Greška pri čuvanju podataka. Pokušajte ponovo.");
    }
  }

  const handleProfileImageSubmit = async (imageUrl: string) => {
    if (!parent?.id || !organizationId) return;

    try {
      await updateParent(parent.id, { profileImage: imageUrl }, organizationId);
      setShowSuccess(true);
      setTimeout(() => {
        router.push(`/org/${orgSlug}/roditelj`);
      }, 1500);
    } catch {
      alert("Greška pri čuvanju slike. Pokušajte ponovo.");
    }
  }

  const handleCancel = () => {
    router.push(`/org/${orgSlug}/roditelj`);
  }

  return (
    <>
      <Header
        role="parent"
        userName={session?.user?.name}
        userEmail={session?.user?.email}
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
                currentImageUrl={parent.profileImage}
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
              <EditParentProfileForm
                initialData={{
                  firstName: parent.firstName,
                  lastName: parent.lastName,
                  email: parent.email,
                  phone: parent.phone || '',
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
