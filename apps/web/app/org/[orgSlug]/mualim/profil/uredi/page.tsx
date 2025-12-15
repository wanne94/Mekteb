"use client"

import React, { useState, useEffect } from "react";

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EditMualimProfileForm, type MualimProfileData } from "@/components/forms/profile/EditMualimProfileForm"
import { EditProfileImageForm } from "@/components/forms/profile/EditProfileImageForm"
import { useAuth } from "@/hooks/useAuth"
import { useMualims, Mualim } from "@/hooks/useMualims"
import { Header } from "@/components/layout/Header"

export default function EditMualimProfilePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const router = useRouter()
  const { user, isLoading: authLoading, getOrganizationIdBySlug } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);
  const [mualim, setMualim] = useState<Mualim | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // TODO: mualimId treba dohvatiti iz memberships ili API-ja
  const mualimId = (user as { mualimId?: string } | null)?.mualimId || '';

  const { getMualimById, updateMualim, loading: mualimLoading } = useMualims({ autoFetch: false });

  // Fetch mualim data
  useEffect(() => {
    async function fetchMualim() {
      if (mualimId && organizationId) {
        try {
          const data = await getMualimById(mualimId, organizationId);
          setMualim(data);
        } catch (error) {
          console.error('Error fetching mualim:', error);
        }
      }
    }
    fetchMualim();
  }, [mualimId, organizationId, getMualimById]);

  const isLoading = authLoading || mualimLoading;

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
          userName={user?.name || user?.email}
          userEmail={user?.email}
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

  const handleProfileDataSubmit = async (data: MualimProfileData) => {
    if (!mualimId || !organizationId) return;

    try {
      await updateMualim(mualimId, data, organizationId);
      setShowSuccess(true);
      setTimeout(() => {
        router.push(`/org/${orgSlug}/mualim`);
      }, 1500);
    } catch {
      alert("Greška pri čuvanju podataka. Pokušajte ponovo.");
    }
  }

  const handleProfileImageSubmit = async (imageUrl: string) => {
    if (!mualimId || !organizationId) return;

    try {
      await updateMualim(mualimId, { profileImage: imageUrl }, organizationId);
      setShowSuccess(true);
      setTimeout(() => {
        router.push(`/org/${orgSlug}/mualim`);
      }, 1500);
    } catch {
      alert("Greška pri čuvanju slike. Pokušajte ponovo.");
    }
  }

  const handleCancel = () => {
    router.push(`/org/${orgSlug}/mualim`)
  }

  return (
    <>
      <Header
        role="mualim"
        userName={user?.name || user?.email}
        userEmail={user?.email}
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
                  phone: mualim.phone ?? '',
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
