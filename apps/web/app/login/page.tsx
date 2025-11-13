"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { BookOpen } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { OrganizationCard } from "@/components/shared/OrganizationCard";
import { organizations, type Organization } from "@mekteb/shared";

export default function LoginPage() {
  const router = useRouter();
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Samo Džemat Kosovskih Bošnjaka je enabled
  const enabledOrgSlug = "dzemat-kosovskih-bosnjaka";

  const handleOrgSelect = (org: Organization) => {
    // Samo dozvoljavamo odabir Džemat Kosovskih Bošnjaka
    if (org.slug === enabledOrgSlug) {
      setSelectedOrg(org);
      setError("");
    }
  };

  const handleBack = () => {
    setSelectedOrg(null);
    setEmail("");
    setPassword("");
    setError("");
  };

  const getRoleUrl = (role: string): string => {
    // Mapiranje role na URL segment
    const roleMap: Record<string, string> = {
      'parent': 'roditelj',
      'moderator': 'moderator',
      'mualim': 'mualim',
      'dijete': 'dijete',
    };
    return roleMap[role] || role;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!selectedOrg) {
      setError("Molimo odaberite organizaciju");
      setIsLoading(false);
      return;
    }

    // Validacija
    if (!email || !password) {
      setError("Molimo unesite email i lozinku");
      setIsLoading(false);
      return;
    }

    try {
      // Pozovi API za autentifikaciju
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          organizationId: selectedOrg.id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Greška prilikom prijave');
        setIsLoading(false);
        return;
      }

      // Postavi cookie za middleware
      const sessionData = {
        userId: data.user.id,
        organizationId: data.membership.organizationId,
        organizationSlug: data.membership.organizationSlug,
        role: data.membership.role.toLowerCase(),
      };

      document.cookie = `mekteb_auth_session=${JSON.stringify(sessionData)}; path=/; max-age=86400`;

      // Redirect na organization dashboard sa mappingom role
      const roleUrl = getRoleUrl(data.membership.role.toLowerCase());
      router.push(`/org/${data.membership.organizationSlug}/${roleUrl}`);
    } catch (err) {
      console.error('Login error:', err);
      setError('Greška prilikom povezivanja sa serverom');
      setIsLoading(false);
    }
  };

  const handleQuickLogin = (userEmail: string, userPassword: string) => {
    setEmail(userEmail);
    setPassword(userPassword);

    // Simuliraj klik na submit button
    setTimeout(() => {
      const form = document.querySelector('form');
      if (form) {
        form.requestSubmit();
      }
    }, 100);
  };

  // Prikaz odabira organizacije
  if (!selectedOrg) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="w-full max-w-5xl">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="bg-blue-500 p-3 rounded-lg shadow-lg">
                <BookOpen className="w-10 h-10 text-white" strokeWidth={2.5} />
              </div>
              <h1 className="text-4xl font-bold text-gray-900">
                Mekteb Portal
              </h1>
            </div>
            <p className="text-lg text-gray-600">
              Odaberite vašu organizaciju za pristup
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {organizations.map((org) => (
              <OrganizationCard
                key={org.id}
                organization={org}
                isEnabled={org.slug === enabledOrgSlug}
                onSelect={() => handleOrgSelect(org)}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Prikaz login forme za odabranu organizaciju
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-between mb-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBack}
              className="text-gray-600"
            >
              ← Nazad
            </Button>
          </div>
          <div className="flex justify-center mb-4">
            <Image
              src="/dzemat-logo.jpg"
              alt="Džemat Kosovskih Bošnjaka Logo"
              width={100}
              height={100}
              className="rounded-full shadow-lg"
              priority
            />
          </div>
          <CardTitle className="text-3xl font-bold text-center">
            {selectedOrg.name}
          </CardTitle>
          <CardDescription className="text-center">
            Prijavite se na vaš nalog
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="ime.prezime@email.ba"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Lozinka</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                required
              />
            </div>

            {error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded p-3">
                {error}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Prijavljivanje..." : "Prijavi se"}
            </Button>
          </form>

          {/* Quick Login (samo za development) */}
          <div className="mt-6 pt-6 border-t">
            <p className="text-xs text-gray-500 text-center mb-3">
              Brza prijava za testiranje:
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleQuickLogin("moderator.dzemat@mekteb.app", "moderator123")}
                disabled={isLoading}
                className="text-xs"
              >
                Moderator
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleQuickLogin("ahmed.mualim@mekteb.app", "mualim123")}
                disabled={isLoading}
                className="text-xs"
              >
                Mualim
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleQuickLogin("mustafa.parent@mekteb.app", "roditelj123")}
                disabled={isLoading}
                className="text-xs"
              >
                Roditelj
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleQuickLogin("amir.student@mekteb.app", "student123")}
                disabled={isLoading}
                className="text-xs"
              >
                Učenik
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
