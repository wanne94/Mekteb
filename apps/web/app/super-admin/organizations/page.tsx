'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Building2,
  Users,
  GraduationCap,
  MapPin,
  Mail,
  Phone,
  Globe,
  Plus,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { useOrganizations } from '@/hooks/useOrganizations';

export default function OrganizationsPage() {
  const { organizations, loading } = useOrganizations();

  // Placeholder stats dok se ne implementira API
  const orgStats = organizations.map(org => ({
    ...org,
    stats: {
      students: 0,
      mualimi: 0,
      parents: 0,
      total_members: 0
    }
  }));

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Učitavanje organizacija...</p>
        </div>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Aktivan
          </Badge>
        );
      case 'suspended':
        return (
          <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
            <AlertCircle className="w-3 h-3 mr-1" />
            Suspendovan
          </Badge>
        );
      case 'inactive':
        return (
          <Badge className="bg-slate-100 text-slate-800 hover:bg-slate-100">
            <XCircle className="w-3 h-3 mr-1" />
            Neaktivan
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/super-admin">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Nazad
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Organizacije</h1>
              <p className="text-slate-600 mt-1">Upravljanje svim mektebima u sistemu</p>
            </div>
          </div>
          <Link href="/super-admin/organizations/new">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Nova organizacija
            </Button>
          </Link>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Ukupno organizacija
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{organizations.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-emerald-600">
                Aktivne
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-900">
                {organizations.filter(o => o.status === 'active').length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-amber-600">
                Suspendovane
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-900">
                {organizations.filter(o => o.status === 'suspended').length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Neaktivne
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">
                {organizations.filter(o => o.status === 'inactive').length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Organizations List */}
        <div className="grid grid-cols-1 gap-4">
          {orgStats.map((org) => (
            <Card key={org.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    {/* Logo */}
                    {org.logo ? (
                      <Image
                        src={org.logo}
                        alt={org.name}
                        width={64}
                        height={64}
                        className="w-16 h-16 rounded-lg object-cover border-2 border-slate-200"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-lg bg-slate-200 flex items-center justify-center">
                        <Building2 className="w-8 h-8 text-slate-500" />
                      </div>
                    )}

                    {/* Info */}
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-slate-900">{org.name}</h3>
                          <p className="text-sm text-slate-500 mt-1">ID: {org.id} • Slug: {org.slug}</p>
                        </div>
                        {getStatusBadge(org.status)}
                      </div>

                      {/* Contact Info */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                        {org.city && org.country && (
                          <div className="flex items-center text-slate-600">
                            <MapPin className="w-4 h-4 mr-2 text-slate-400" />
                            {org.city}, {org.country}
                          </div>
                        )}
                        {org.email && (
                          <div className="flex items-center text-slate-600">
                            <Mail className="w-4 h-4 mr-2 text-slate-400" />
                            {org.email}
                          </div>
                        )}
                        {org.phone && (
                          <div className="flex items-center text-slate-600">
                            <Phone className="w-4 h-4 mr-2 text-slate-400" />
                            {org.phone}
                          </div>
                        )}
                        {org.website && (
                          <div className="flex items-center text-slate-600">
                            <Globe className="w-4 h-4 mr-2 text-slate-400" />
                            <a
                              href={org.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
                            >
                              {org.website}
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Stats */}
                      <div className="flex items-center space-x-6 pt-2 border-t">
                        <div className="flex items-center space-x-2">
                          <GraduationCap className="w-4 h-4 text-purple-600" />
                          <span className="text-sm font-medium text-slate-900">
                            {org.stats.students}
                          </span>
                          <span className="text-sm text-slate-500">učenika</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-blue-600" />
                          <span className="text-sm font-medium text-slate-900">
                            {org.stats.mualimi}
                          </span>
                          <span className="text-sm text-slate-500">mualima</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-emerald-600" />
                          <span className="text-sm font-medium text-slate-900">
                            {org.stats.parents}
                          </span>
                          <span className="text-sm text-slate-500">roditelja</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-slate-600" />
                          <span className="text-sm font-medium text-slate-900">
                            {org.stats.total_members}
                          </span>
                          <span className="text-sm text-slate-500">ukupno članova</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="ml-4">
                    <Link href={`/super-admin/organizations/${org.id}`}>
                      <Button variant="outline" size="sm">
                        Detalji
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {organizations.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Building2 className="w-16 h-16 text-slate-300 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Nema organizacija
              </h3>
              <p className="text-slate-600 mb-4">
                Trenutno nema registrovanih organizacija u sistemu.
              </p>
              <Link href="/super-admin/organizations/new">
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Dodaj prvu organizaciju
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
