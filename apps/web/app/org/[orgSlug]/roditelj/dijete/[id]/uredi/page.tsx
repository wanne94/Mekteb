"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EditChildProfileForm, type ChildProfileData } from "@/components/forms/profile/EditChildProfileForm"
import { EditProfileImageForm } from "@/components/forms/profile/EditProfileImageForm"
import { useAuth } from "@/hooks/useAuth"
import { useStudents, Student } from "@/hooks/useStudents"
import { useParents } from "@/hooks/useParents"
import { Header } from "@/components/layout/Header"
import { useState, useEffect, use } from "react"

export default function EditChildProfilePage({ params }: { params: Promise<{ orgSlug: string; id: string }> }) {
  const router = useRouter()
  const { orgSlug, id } = use(params)

  const { session, isLoading: authLoading, getOrganizationIdBySlug } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);
  const [child, setChild] = useState<Student | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentParentId, setCurrentParentId] = useState<string | null>(null);

  const { getStudentById, updateStudent, loading: studentLoading } = useStudents({ autoFetch: false });
  const { getParentByUserId } = useParents({ autoFetch: false });

  // Fetch current parent's ID
  useEffect(() => {
    async function fetchCurrentParent() {
      const userId = session?.user?.id;
      if (userId && organizationId) {
        try {
          const parent = await getParentByUserId(userId, organizationId);
          setCurrentParentId(parent?.id || null);
        } catch (error) {
          console.error('Error fetching parent:', error);
        }
      }
    }
    fetchCurrentParent();
  }, [session?.user?.id, organizationId, getParentByUserId]);

  // Fetch child data
  useEffect(() => {
    async function fetchChild() {
      if (id && organizationId) {
        try {
          const data = await getStudentById(id, organizationId || '');
          setChild(data);
        } catch (error) {
          console.error('Error fetching child:', error);
        }
      }
    }
    fetchChild();
  }, [id, organizationId, getStudentById]);

  const isLoading = authLoading || studentLoading;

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

  if (!child) {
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
                <p className="text-red-600">Dijete nije pronađeno.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    )
  }

  // Security: Roditelj može mijenjati samo podatke svoje djece
  if (child.parentId !== currentParentId) {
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
                <p className="text-red-600">Nemate dozvolu da mijenjate podatke ovog djeteta.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    )
  }

  const handleProfileDataSubmit = async (data: ChildProfileData) => {
    try {
      await updateStudent(id, data);
      setShowSuccess(true);
      setTimeout(() => {
        router.push(`/org/${orgSlug}/roditelj/dijete/${id}`);
      }, 1500);
    } catch {
      alert("Greška pri čuvanju podataka. Pokušajte ponovo.");
    }
  }

  const handleProfileImageSubmit = async (imageUrl: string) => {
    try {
      await updateStudent(id, { profileImage: imageUrl });
      setShowSuccess(true);
      setTimeout(() => {
        router.push(`/org/${orgSlug}/roditelj/dijete/${id}`);
      }, 1500);
    } catch {
      alert("Greška pri čuvanju slike. Pokušajte ponovo.");
    }
  }

  const handleCancel = () => {
    router.push(`/org/${orgSlug}/roditelj/dijete/${id}`)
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
                  parentName: child.parentName || '',
                  dateOfBirth: child.dateOfBirth || '',
                  city: child.city || '',
                  phone: child.phone || '',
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
