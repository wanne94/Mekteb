'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  ArrowLeft,
  Users,
  Mail,
  Phone,
  Building2,
  Shield,
  Search,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { useUsers } from '@/hooks/useUsers';
import { useOrganizations } from '@/hooks/useOrganizations';

export default function UsersPage() {
  const { users: userAccounts, loading: usersLoading } = useUsers();
  const { organizations: allOrgs, loading: orgsLoading } = useOrganizations();

  // Map users sa organizacijama - placeholder za prave membership podatke
  const users = userAccounts.map(user => ({
    ...user,
    first_name: user.firstName || '',
    last_name: user.lastName || '',
    memberships: [],
    organizations: [] as { org: typeof allOrgs[0] | undefined; role: string; status: string }[]
  }));

  if (usersLoading || orgsLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Učitavanje korisnika...</p>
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
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
            <XCircle className="w-3 h-3 mr-1" />
            Suspendovan
          </Badge>
        );
      default:
        return null;
    }
  };

  const getRoleBadge = (role: string) => {
    const roleColors: Record<string, string> = {
      moderator: 'bg-emerald-100 text-emerald-800',
      mualim: 'bg-amber-100 text-amber-800',
      parent: 'bg-blue-100 text-blue-800',
      dijete: 'bg-purple-100 text-purple-800',
    };

    const roleNames: Record<string, string> = {
      moderator: 'Moderator',
      mualim: 'Mualim',
      parent: 'Roditelj',
      dijete: 'Učenik',
    };

    return (
      <Badge className={`${roleColors[role] || 'bg-slate-100 text-slate-800'} hover:${roleColors[role]}`}>
        {roleNames[role] || role}
      </Badge>
    );
  };

  const getGlobalRoleBadge = (role: string) => {
    if (role === 'super_admin') {
      return (
        <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">
          <Shield className="w-3 h-3 mr-1" />
          Super Admin
        </Badge>
      );
    }
    return null;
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
              <h1 className="text-3xl font-bold text-slate-900">Korisnici</h1>
              <p className="text-slate-600 mt-1">Pregled svih korisnika u sistemu</p>
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Ukupno korisnika
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{userAccounts.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-emerald-600">
                Aktivni
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-900">
                {userAccounts.filter(u => u.status === 'active').length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-red-600">
                Suspendovani
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-900">
                {userAccounts.filter(u => u.status === 'suspended').length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-purple-600">
                Super Admini
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-900">
                {userAccounts.filter(u => u.global_role === 'super_admin').length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Pretraži korisnike po imenu, email-u..."
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Users List */}
        <div className="grid grid-cols-1 gap-4">
          {users.map((user) => (
            <Card key={user.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-bold text-slate-900">
                          {user.first_name} {user.last_name}
                        </h3>
                        {getStatusBadge(user.status)}
                        {getGlobalRoleBadge(user.global_role)}
                      </div>
                      <p className="text-sm text-slate-500">ID: {user.id}</p>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center text-slate-600">
                      <Mail className="w-4 h-4 mr-2 text-slate-400" />
                      {user.email}
                    </div>
                    {user.phone && (
                      <div className="flex items-center text-slate-600">
                        <Phone className="w-4 h-4 mr-2 text-slate-400" />
                        {user.phone}
                      </div>
                    )}
                  </div>

                  {/* Organizations & Roles */}
                  {user.organizations.length > 0 && (
                    <div className="pt-3 border-t">
                      <div className="flex items-center space-x-2 mb-3">
                        <Building2 className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-medium text-slate-700">
                          Organizacije ({user.organizations.length})
                        </span>
                      </div>
                      <div className="space-y-2">
                        {user.organizations.map((orgMembership, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                          >
                            <div className="flex items-center space-x-3">
                              {orgMembership.org?.logo && (
                                <Image
                                  src={orgMembership.org.logo}
                                  alt={orgMembership.org.name}
                                  width={32}
                                  height={32}
                                  className="w-8 h-8 rounded object-cover"
                                />
                              )}
                              <div>
                                <p className="text-sm font-medium text-slate-900">
                                  {orgMembership.org?.name}
                                </p>
                                <p className="text-xs text-slate-500">
                                  {orgMembership.org?.city}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              {getRoleBadge(orgMembership.role)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {user.organizations.length === 0 && (
                    <div className="pt-3 border-t text-sm text-slate-500 italic">
                      Nije član niti jedne organizacije
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {users.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Users className="w-16 h-16 text-slate-300 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Nema korisnika
              </h3>
              <p className="text-slate-600">
                Trenutno nema registrovanih korisnika u sistemu.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
