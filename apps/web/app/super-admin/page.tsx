'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Building2,
  Users,
  GraduationCap,
  UserCog,
  BookOpen,
  Settings
} from 'lucide-react';

interface OrgStats {
  id: string;
  name: string;
  slug: string;
  city: string | null;
  country: string | null;
  logo: string | null;
  stats: {
    students: number;
    mualimi: number;
    parents: number;
    total_members: number;
  };
}

interface SuperAdminStats {
  totalUsers: number;
  totalStudents: number;
  totalMualims: number;
  totalParents: number;
  totalModerators: number;
  activeOrganizations: number;
  organizationStats: OrgStats[];
}

export default function SuperAdminDashboard() {
  const [stats, setStats] = useState<SuperAdminStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch stats from API
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/super-admin/stats');
        if (!response.ok) {
          throw new Error('Failed to fetch stats');
        }
        const data = await response.json();
        setStats(data);
      } catch (err) {
        console.error('Error fetching super admin stats:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  // Extract values from stats
  const totalOrganizations = stats?.activeOrganizations || 0;
  const totalUsers = stats?.totalUsers || 0;
  const moderatorCount = stats?.totalModerators || 0;
  const mualimiCount = stats?.totalMualims || 0;
  const parentsCount = stats?.totalParents || 0;
  const studentsCount = stats?.totalStudents || 0;
  const orgStats = stats?.organizationStats || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Učitavanje...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Super Admin Dashboard</h1>
            <p className="text-slate-600 mt-1">Pregled i upravljanje cijelim Mekteb sistemom</p>
          </div>
          <Link href="/super-admin/settings">
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Postavke
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Organizacije
              </CardTitle>
              <Building2 className="w-4 h-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{totalOrganizations}</div>
              <p className="text-xs text-slate-500 mt-1">Aktivnih mekteba</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Korisnici
              </CardTitle>
              <Users className="w-4 h-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{totalUsers}</div>
              <p className="text-xs text-slate-500 mt-1">Ukupno korisnika</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Učenici
              </CardTitle>
              <GraduationCap className="w-4 h-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{studentsCount}</div>
              <p className="text-xs text-slate-500 mt-1">Ukupno učenika</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Mualimi
              </CardTitle>
              <BookOpen className="w-4 h-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{mualimiCount}</div>
              <p className="text-xs text-slate-500 mt-1">Ukupno mualima</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link href="/super-admin/organizations">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-emerald-100 rounded-lg">
                    <Building2 className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <CardTitle>Organizacije</CardTitle>
                    <CardDescription>Upravljanje mektebima</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">
                  Pregledaj, dodaj ili uredi organizacije u sistemu
                </p>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link href="/super-admin/users">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle>Korisnici</CardTitle>
                    <CardDescription>Upravljanje korisnicima</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">
                  Pregledaj sve korisnike i njihova prava pristupa
                </p>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link href="/super-admin/settings">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-slate-100 rounded-lg">
                    <Settings className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <CardTitle>Postavke</CardTitle>
                    <CardDescription>Sistemske postavke</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">
                  Globalne postavke i konfiguracija sistema
                </p>
              </CardContent>
            </Link>
          </Card>
        </div>

        {/* Organizations Overview */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Pregled Organizacija</CardTitle>
                <CardDescription>Statistika po mektebima</CardDescription>
              </div>
              <Link href="/super-admin/organizations/new">
                <Button>
                  <Building2 className="w-4 h-4 mr-2" />
                  Nova organizacija
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {orgStats.map((org) => (
                <Link
                  key={org.id}
                  href={`/super-admin/organizations/${org.id}`}
                  className="block"
                >
                  <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      {org.logo && (
                        <Image
                          src={org.logo}
                          alt={org.name}
                          width={48}
                          height={48}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      )}
                      <div>
                        <h3 className="font-semibold text-slate-900">{org.name}</h3>
                        <p className="text-sm text-slate-500">
                          {org.city}, {org.country}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <div className="font-semibold text-slate-900">{org.stats.students}</div>
                        <div className="text-slate-500">Učenika</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-slate-900">{org.stats.mualimi}</div>
                        <div className="text-slate-500">Mualima</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-slate-900">{org.stats.parents}</div>
                        <div className="text-slate-500">Roditelja</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-slate-900">{org.stats.total_members}</div>
                        <div className="text-slate-500">Ukupno</div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Role Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Distribucija Uloga</CardTitle>
            <CardDescription>Ukupan broj korisnika po ulogama</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-emerald-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <UserCog className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm font-medium text-emerald-900">Moderatori</span>
                </div>
                <div className="text-2xl font-bold text-emerald-900">{moderatorCount}</div>
              </div>
              <div className="p-4 bg-amber-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <BookOpen className="w-4 h-4 text-amber-600" />
                  <span className="text-sm font-medium text-amber-900">Mualimi</span>
                </div>
                <div className="text-2xl font-bold text-amber-900">{mualimiCount}</div>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-900">Roditelji</span>
                </div>
                <div className="text-2xl font-bold text-blue-900">{parentsCount}</div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <GraduationCap className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium text-purple-900">Učenici</span>
                </div>
                <div className="text-2xl font-bold text-purple-900">{studentsCount}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
