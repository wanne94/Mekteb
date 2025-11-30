"use client"

import React from "react";

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/useAuth"
import { Header } from "@/components/layout/Header"

export default function AdminProfilePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { user, isLoading } = useAuth();

  // Kreiraj admin objekat iz session podataka
  const admin = user ? {
    firstName: user.firstName || user.name?.split(' ')[0] || '',
    lastName: user.lastName || user.name?.split(' ').slice(1).join(' ') || '',
    email: user.email || '',
    profileImage: user.image || null,
  } : null;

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
          userName={user ? `${admin?.firstName} ${admin?.lastName}` : undefined}
          userEmail={user?.email || undefined}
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
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                Moj profil
              </h1>
              <p className="text-slate-600">Pregled tvojih ličnih podataka</p>
            </div>
            <Link href={`/org/${orgSlug}/moderator/profil/uredi`}>
              <Button>Uredi profil</Button>
            </Link>
          </div>

          {/* Profile Image Card */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Profilna slika</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                {admin.profileImage ? (
                  <Image
                    src={admin.profileImage}
                    alt="Profilna slika"
                    width={80}
                    height={80}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center">
                    <span className="text-2xl font-bold text-slate-600">
                      {admin.firstName.charAt(0)}
                      {admin.lastName.charAt(0)}
                    </span>
                  </div>
                )}
                <div className="flex-1">
                  <p className="text-sm text-slate-600">
                    {admin.profileImage ? "Profilna slika postavljena" : "Nema profilne slike"}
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
                      <p className="text-slate-900">{admin.firstName}</p>
                    </div>
                  </div>

                  {/* Prezime */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Prezime
                    </label>
                    <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                      <p className="text-slate-900">{admin.lastName}</p>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Email
                  </label>
                  <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                    <p className="text-slate-900">{admin.email}</p>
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
