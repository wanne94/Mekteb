"use client"

import React, { useState, useEffect } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/useAuth"
import { useParents, Parent } from "@/hooks/useParents"
import { Header } from "@/components/layout/Header"

export default function ParentProfilePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { user, isLoading: authLoading, getOrganizationIdBySlug } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);
  const [parent, setParent] = useState<Parent | null>(null);

  const { getParentByUserId, loading: parentLoading } = useParents({ autoFetch: false });

  // Fetch parent data by user ID
  useEffect(() => {
    async function fetchParent() {
      if (user?.id && organizationId) {
        try {
          const data = await getParentByUserId(user.id, organizationId);
          setParent(data);
        } catch (error) {
          console.error('Error fetching parent:', error);
        }
      }
    }
    fetchParent();
  }, [user?.id, organizationId, getParentByUserId]);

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
          userName={user?.name || ''}
          userEmail={user?.email || ''}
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

  return (
    <>
      <Header
        role="parent"
        userName={user?.name || ''}
        userEmail={user?.email || ''}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Moj profil
            </h1>
            <p className="text-slate-600">Pregled tvojih ličnih podataka</p>
          </div>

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
        </div>
      </div>
    </>
  )
}
