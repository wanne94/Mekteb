"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Student, getMualimById } from '@mekteb/shared'

interface ViewStudentProfileProps {
  student: Student
  orgSlug: string
  showBackButton?: boolean
  backUrl?: string
  viewerRole?: string
}

export function ViewStudentProfile({ student, orgSlug, showBackButton, backUrl, viewerRole }: ViewStudentProfileProps) {
  // Dohvati mualima
  const mualim = getMualimById(student.mualimId)

  // Izračunaj prosječan progress
  const progressValues = Object.values(student.progress || {}).filter(val => typeof val === 'number') as number[]
  const averageProgress = progressValues.length > 0
    ? Math.round(progressValues.reduce((sum, val) => sum + val, 0) / progressValues.length)
    : 0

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
          Profil učenika
        </h1>
        <p className="text-slate-600">Pregled informacija o učeniku</p>
      </div>

      {/* Profile Image Card */}
      <Card>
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
              <p className="text-lg font-semibold text-slate-900">
                {student.firstName} {student.lastName}
              </p>
              <p className="text-sm text-slate-600">Učenik - {student.stepen}. stepen</p>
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
                  <p className="text-slate-900">
                    {new Date(student.dateOfBirth).toLocaleDateString('bs-BA', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Grad */}
              {student.city && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Grad
                  </label>
                  <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                    <p className="text-slate-900">{student.city}</p>
                  </div>
                </div>
              )}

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
                Trenutni stepen
              </label>
              <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                <p className="text-slate-900 font-semibold">{student.stepen}. stepen</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Mualim Card */}
      {mualim && (
        <Card>
          <CardHeader>
            <CardTitle>Mualim</CardTitle>
          </CardHeader>
          <CardContent>
            <Link
              href={`/org/${orgSlug}/${viewerRole || 'moderator'}/korisnik/mualim/${mualim.id}`}
              className="block p-4 bg-slate-50 rounded-md border border-slate-200 hover:bg-slate-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                {mualim.profileImage ? (
                  <Image
                    src={mualim.profileImage}
                    alt={`${mualim.firstName} ${mualim.lastName}`}
                    width={48}
                    height={48}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-slate-300 flex items-center justify-center">
                    <span className="text-sm font-bold text-slate-600">
                      {mualim.firstName.charAt(0)}
                      {mualim.lastName.charAt(0)}
                    </span>
                  </div>
                )}
                <div className="flex-1">
                  <p className="font-medium text-slate-900">
                    {mualim.firstName} {mualim.lastName}
                  </p>
                  <p className="text-sm text-slate-600">{mualim.email}</p>
                </div>
              </div>
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Progress Card */}
      {student.progress && (
        <Card>
          <CardHeader>
            <CardTitle>Napredak u predmetima</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Average Progress */}
              <div className="p-4 bg-blue-50 rounded-md border border-blue-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">Prosječan napredak</span>
                  <span className="text-lg font-bold text-blue-600">{averageProgress}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div
                    className="bg-blue-600 h-3 rounded-full transition-all"
                    style={{ width: `${averageProgress}%` }}
                  />
                </div>
              </div>

              {/* Individual subjects */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {Object.entries(student.progress).map(([subject, value]) => {
                  if (typeof value !== 'number') return null
                  const progress = value as number

                  return (
                    <div key={subject} className="p-3 bg-slate-50 rounded-md border border-slate-200">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-slate-700 capitalize">
                          {subject}
                        </span>
                        <span className="text-sm font-semibold text-slate-900">{progress}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Badges Card */}
      {student.badges && student.badges.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Značke</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {student.badges.map((badge, index) => (
                <Badge key={index} variant="secondary" className="text-sm py-1 px-3">
                  {badge}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Notes Card */}
      {student.notes && (
        <Card>
          <CardHeader>
            <CardTitle>Napomene</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
              <p className="text-slate-900 whitespace-pre-wrap">{student.notes}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
