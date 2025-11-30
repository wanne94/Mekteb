"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface MualimStudent {
  id: string
  firstName: string
  lastName: string
  stepen: number
  profileImage?: string | null
}

interface MualimForView {
  id: number | string
  firstName: string
  lastName: string
  email: string
  phone: string
  profileImage: string
  students?: MualimStudent[]
}

interface ViewMualimProfileProps {
  mualim: MualimForView
  orgSlug: string
  showBackButton?: boolean
  backUrl?: string
}

export function ViewMualimProfile({ mualim, orgSlug, showBackButton, backUrl }: ViewMualimProfileProps) {
  // Koristi students direktno iz mualim objekta (dolazi iz API-ja)
  const students = mualim.students || []

  // Izvuci jedinstvene stepene iz učenika
  const uniqueStepeni = [...new Set(students.map(s => s.stepen))].sort()

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {showBackButton && backUrl && (
        <Link href={backUrl} className="inline-flex items-center text-blue-600 hover:text-blue-800">
          ← Nazad
        </Link>
      )}

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
          Profil mualima
        </h1>
        <p className="text-slate-600">Pregled informacija o mualimu</p>
      </div>

      {/* Profile Image Card */}
      <Card>
        <CardHeader>
          <CardTitle>Profilna slika</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            {mualim.profileImage ? (
              <Image
                src={mualim.profileImage}
                alt="Profilna slika"
                width={80}
                height={80}
                className="rounded-full object-cover"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center">
                <span className="text-2xl font-bold text-slate-600">
                  {mualim.firstName.charAt(0)}
                  {mualim.lastName.charAt(0)}
                </span>
              </div>
            )}
            <div className="flex-1">
              <p className="text-lg font-semibold text-slate-900">
                {mualim.firstName} {mualim.lastName}
              </p>
              <p className="text-sm text-slate-600">Mualim</p>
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
                  <p className="text-slate-900">{mualim.firstName}</p>
                </div>
              </div>

              {/* Prezime */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Prezime
                </label>
                <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                  <p className="text-slate-900">{mualim.lastName}</p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email
              </label>
              <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                <p className="text-slate-900">{mualim.email}</p>
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Telefon
              </label>
              <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                <p className="text-slate-900">{mualim.phone || "Nije navedeno"}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Teaching Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>Informacije o nastavi</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Stepeni */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Predaje stepene
              </label>
              <div className="flex flex-wrap gap-2">
                {uniqueStepeni.length > 0 ? (
                  uniqueStepeni.map((stepen) => (
                    <Badge key={stepen} variant="secondary">
                      {stepen}. stepen
                    </Badge>
                  ))
                ) : (
                  <p className="text-slate-500 text-sm">Nema dodijeljenih stepena</p>
                )}
              </div>
            </div>

            {/* Broj učenika */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Broj učenika
              </label>
              <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                <p className="text-slate-900 font-semibold">{students.length} učenika</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Students List Card */}
      {students.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Učenici</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {students.map((student) => (
                <Link
                  key={student?.id}
                  href={`/org/${orgSlug}/moderator/korisnik/ucenik/${student?.id}`}
                  className="block p-3 bg-slate-50 rounded-md border border-slate-200 hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {student?.profileImage ? (
                      <Image
                        src={student.profileImage}
                        alt={`${student.firstName} ${student.lastName}`}
                        width={40}
                        height={40}
                        className="rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-slate-300 flex items-center justify-center">
                        <span className="text-sm font-bold text-slate-600">
                          {student?.firstName.charAt(0)}
                          {student?.lastName.charAt(0)}
                        </span>
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">
                        {student?.firstName} {student?.lastName}
                      </p>
                      <p className="text-sm text-slate-600">Stepen {student?.stepen}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
