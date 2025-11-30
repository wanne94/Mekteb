"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Child {
  id: string;
  firstName: string;
  lastName: string;
  stepen: number;
  dateOfBirth?: string;
  profileImage?: string | null;
}

interface Parent {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  profileImage?: string | null;
}

interface ViewParentProfileProps {
  parent: Parent
  children?: Child[]
  orgSlug: string
  showBackButton?: boolean
  backUrl?: string
}

export function ViewParentProfile({ parent, children = [], orgSlug, showBackButton, backUrl }: ViewParentProfileProps) {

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
          Profil roditelja
        </h1>
        <p className="text-slate-600">Pregled informacija o roditelju</p>
      </div>

      {/* Profile Image Card */}
      <Card>
        <CardHeader>
          <CardTitle>Profilna slika</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            {parent.profileImage ? (
              <Image
                src={parent.profileImage}
                alt="Profilna slika"
                width={80}
                height={80}
                className="rounded-full object-cover"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center">
                <span className="text-2xl font-bold text-slate-600">
                  {parent.firstName.charAt(0)}
                  {parent.lastName.charAt(0)}
                </span>
              </div>
            )}
            <div className="flex-1">
              <p className="text-lg font-semibold text-slate-900">
                {parent.firstName} {parent.lastName}
              </p>
              <p className="text-sm text-slate-600">Roditelj</p>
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
                  <p className="text-slate-900">{parent.firstName}</p>
                </div>
              </div>

              {/* Prezime */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Prezime
                </label>
                <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                  <p className="text-slate-900">{parent.lastName}</p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email
              </label>
              <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                <p className="text-slate-900">{parent.email}</p>
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Telefon
              </label>
              <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                <p className="text-slate-900">{parent.phone || "Nije navedeno"}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Family Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>Informacije o porodici</CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Broj djece
            </label>
            <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
              <p className="text-slate-900 font-semibold">{children.length} {children.length === 1 ? 'dijete' : 'djece'}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Children List Card */}
      {children.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Djeca</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {children.map((child) => (
                <Link
                  key={child?.id}
                  href={`/org/${orgSlug}/moderator/korisnik/ucenik/${child?.id}`}
                  className="block p-4 bg-slate-50 rounded-md border border-slate-200 hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {child?.profileImage ? (
                      <Image
                        src={child.profileImage}
                        alt={`${child.firstName} ${child.lastName}`}
                        width={48}
                        height={48}
                        className="rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-slate-300 flex items-center justify-center">
                        <span className="text-sm font-bold text-slate-600">
                          {child?.firstName.charAt(0)}
                          {child?.lastName.charAt(0)}
                        </span>
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">
                        {child?.firstName} {child?.lastName}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-xs">
                          Stepen {child?.stepen}
                        </Badge>
                        {child?.dateOfBirth && (
                          <span className="text-xs text-slate-600">
                            {new Date(child.dateOfBirth).toLocaleDateString('bs-BA', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </span>
                        )}
                      </div>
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
