"use client"

import React from "react";

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { getCurrentSession } from "@/lib/auth/mockAuth"
import { Header } from "@/components/layout/Header"

export default function AdminPostavkePage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const session = getCurrentSession()

  // Mock settings state
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleSaveSettings = () => {
    // U pravoj aplikaciji ovdje bi se slale postavke na server
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  return (
    <>
      <Header
        role="moderator"
        userName={session ? `${session.firstName} ${session.lastName}` : undefined}
        userEmail={session?.email}
      
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Postavke
            </h1>
            <p className="text-slate-600">Upravljajte svojim postavkama i preferencijama</p>
          </div>

          {/* Success Message */}
          {showSuccess && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 font-medium">
                ✓ Postavke su uspješno sačuvane!
              </p>
            </div>
          )}

          {/* Notifications Settings */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Notifikacije</CardTitle>
              <CardDescription>
                Upravljajte svojim notifikacijama
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Email Notifications */}
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="email-notifications" className="text-base font-medium">
                    Email notifikacije
                  </Label>
                  <p className="text-sm text-slate-600">
                    Primajte obavještenja putem emaila
                  </p>
                </div>
                <Switch
                  id="email-notifications"
                  checked={emailNotifications}
                  onCheckedChange={setEmailNotifications}
                />
              </div>

              {/* Push Notifications */}
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="push-notifications" className="text-base font-medium">
                    Push notifikacije
                  </Label>
                  <p className="text-sm text-slate-600">
                    Primajte push notifikacije u pretraživaču
                  </p>
                </div>
                <Switch
                  id="push-notifications"
                  checked={pushNotifications}
                  onCheckedChange={setPushNotifications}
                />
              </div>
            </CardContent>
          </Card>

          {/* Language Settings */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Jezik</CardTitle>
              <CardDescription>
                Odaberite preferirani jezik
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="language">Jezik aplikacije</Label>
                <select
                  id="language"
                  className="w-full p-3 bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  defaultValue="bs"
                >
                  <option value="bs">Bosanski</option>
                  <option value="en">English</option>
                  <option value="de">Deutsch</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Privacy Settings */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Privatnost</CardTitle>
              <CardDescription>
                Upravljajte svojim podacima
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-slate-600">
                  Za brisanje računa ili izvoz vaših podataka, molimo kontaktirajte administratora.
                </p>
                <Button variant="outline" className="w-full">
                  Zahtjev za izvoz podataka
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button onClick={handleSaveSettings} size="lg">
              Sačuvaj postavke
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
