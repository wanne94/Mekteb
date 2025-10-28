"use client"

import { use } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getCurrentSession } from "@/lib/auth/mockAuth"
import { Header } from "@/components/layout/Header"
import { getStudentById } from '@mekteb/shared'

export default function StudentProfilePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = use(params);
  const session = getCurrentSession()
  const studentId = session?.userId || 1
  const student = getStudentById(studentId)

  if (!student) {
    return (
      <>
        <Header
          role="dijete"
          userName={session ? `${session.firstName} ${session.lastName}` : undefined}
          userEmail={session?.email}
        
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

  return (
    <>
      <Header
        role="dijete"
        userName={session ? `${session.firstName} ${session.lastName}` : undefined}
        userEmail={session?.email}
      
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Page Header */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                Moj profil
              </h1>
              <p className="text-slate-600">Pregled tvojih podataka</p>
            </div>
            <Link href={`/org/${orgSlug}/dijete/profil/uredi`}>
              <Button>Uredi sliku</Button>
            </Link>
          </div>

          {/* Profile Image Card */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Profilna slika</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                {student.profileImage ? (
                  <Image
                    src={student.profileImage}
                    alt="Profilna slika"
                    width={80}
                    height={80}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center">
                    <span className="text-2xl font-bold text-slate-600">
                      {student.firstName.charAt(0)}
                      {student.lastName.charAt(0)}
                    </span>
                  </div>
                )}
                <div className="flex-1">
                  <p className="text-sm text-slate-600">
                    {student.profileImage ? "Profilna slika postavljena" : "Nema profilne slike"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Profile Data Card */}
          <Card>
            <CardHeader>
              <CardTitle>Lični podaci</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Ime */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Ime
                    </label>
                    <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                      <p className="text-slate-900">{student.firstName}</p>
                    </div>
                  </div>

                  {/* Prezime */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Prezime
                    </label>
                    <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                      <p className="text-slate-900">{student.lastName}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Ime roditelja */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Ime roditelja
                    </label>
                    <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                      <p className="text-slate-900">{student.parentName}</p>
                    </div>
                  </div>

                  {/* Datum rođenja */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Datum rođenja
                    </label>
                    <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                      <p className="text-slate-900">{student.dateOfBirth}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Grad */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Grad
                    </label>
                    <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                      <p className="text-slate-900">{student.city || "Nije navedeno"}</p>
                    </div>
                  </div>

                  {/* Telefon */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Telefon
                    </label>
                    <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                      <p className="text-slate-900">{student.phone || "Nije navedeno"}</p>
                    </div>
                  </div>
                </div>

                {/* Stepen */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Stepen
                  </label>
                  <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                    <p className="text-slate-900">{student.stepen}. stepen</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
