import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Settings, Database, Shield, Bell, Palette } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-4">
          <Link href="/super-admin">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Nazad
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Postavke</h1>
            <p className="text-slate-600 mt-1">Globalne sistemske postavke</p>
          </div>
        </div>

        {/* Settings Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Database className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <CardTitle>Baza podataka</CardTitle>
                  <CardDescription>Backup i restore opcije</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4">
                Upravljanje bazom podataka, backup scheduliranje i restore opcije.
              </p>
              <Button variant="outline" size="sm" disabled>
                Konfiguriši
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <CardTitle>Sigurnost</CardTitle>
                  <CardDescription>Autentifikacija i dozvole</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4">
                Postavke autentifikacije, dozvola pristupa i security policies.
              </p>
              <Button variant="outline" size="sm" disabled>
                Konfiguriši
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <Bell className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <CardTitle>Notifikacije</CardTitle>
                  <CardDescription>Email i push notifikacije</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4">
                Konfigurisanje email servisa, templates i push notifikacija.
              </p>
              <Button variant="outline" size="sm" disabled>
                Konfiguriši
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <Palette className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <CardTitle>Branding</CardTitle>
                  <CardDescription>Logo, boje i tema</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4">
                Prilagodi izgled aplikacije, upload logo i postavi boje.
              </p>
              <Button variant="outline" size="sm" disabled>
                Konfiguriši
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Info Card */}
        <Card>
          <CardHeader>
            <CardTitle>Status sistema</CardTitle>
            <CardDescription>Informacije o trenutnom stanju sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-slate-500 mb-1">Verzija</p>
                <p className="font-semibold">1.0.0</p>
              </div>
              <div>
                <p className="text-slate-500 mb-1">Environment</p>
                <p className="font-semibold">Development</p>
              </div>
              <div>
                <p className="text-slate-500 mb-1">Database</p>
                <p className="font-semibold">Mock Data</p>
              </div>
              <div>
                <p className="text-slate-500 mb-1">Storage</p>
                <p className="font-semibold">Local</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
