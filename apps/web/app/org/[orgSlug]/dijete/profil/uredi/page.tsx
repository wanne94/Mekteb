"use client"

import React, { useState, useEffect } from "react";

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EditProfileImageForm } from "@/components/forms/profile/EditProfileImageForm"
import { useAuth } from "@/hooks/useAuth"
import { useStudents, Student } from "@/hooks/useStudents"
import { Header } from "@/components/layout/Header"

export default function EditStudentProfileImagePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const router = useRouter()
  const { user, isLoading: authLoading, getOrganizationIdBySlug } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);
  const [student, setStudent] = useState<Student | null>(null);

  // TODO: studentId treba dohvatiti iz memberships ili API-ja
  const studentId = (user as { studentId?: string } | null)?.studentId || '';

  const { getStudentById, updateStudent, loading: studentLoading } = useStudents({ autoFetch: false });

  // Fetch student data
  useEffect(() => {
    async function fetchStudent() {
      if (studentId && organizationId) {
        try {
          const data = await getStudentById(studentId, organizationId);
          setStudent(data);
        } catch (error) {
          console.error('Error fetching student:', error);
        }
      }
    }
    fetchStudent();
  }, [studentId, organizationId, getStudentById]);

  const isLoading = authLoading || studentLoading;

  const [showSuccess, setShowSuccess] = useState(false)

  if (isLoading) {
    return (
      <>
        <Header role="dijete" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Učitavanje...</p>
          </div>
        </div>
      </>
    );
  }

  if (!student) {
    return (
      <>
        <Header
          role="dijete"
          userName={user?.name || user?.email}
          userEmail={user?.email}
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

  const handleSubmit = async (imageUrl: string) => {
    if (!studentId) return;

    try {
      await updateStudent(studentId, { profileImage: imageUrl });
      setShowSuccess(true);
      // Redirect to student dashboard after 1.5 seconds
      setTimeout(() => {
        router.push(`/org/${orgSlug}/dijete`);
      }, 1500);
    } catch {
      alert("Greška pri čuvanju slike. Pokušajte ponovo.");
    }
  }

  const handleCancel = () => {
    router.push(`/org/${orgSlug}/dijete`)
  }

  return (
    <>
      <Header
        role="dijete"
        userName={user?.name || user?.email}
        userEmail={user?.email}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Uredi profilnu sliku
            </h1>
            <p className="text-slate-600">Promijeni svoju profilnu sliku</p>
          </div>

          {/* Success Message */}
          {showSuccess && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 font-medium">
                ✓ Profilna slika je uspješno ažurirana!
              </p>
            </div>
          )}

          {/* Form Card */}
          <Card>
            <CardHeader>
              <CardTitle>Profilna slika</CardTitle>
            </CardHeader>
            <CardContent>
              <EditProfileImageForm
                currentImageUrl={student.profileImage}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
