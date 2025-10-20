"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { mockLogin, getDefaultRedirectPath } from "@/lib/auth/mockAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Validacija
    if (!email || !password) {
      setError("Molimo unesite email i lozinku");
      setIsLoading(false);
      return;
    }

    // Pokušaj login
    const session = mockLogin(email, password);

    if (session) {
      // Postavi cookie za middleware (client-side cookie)
      document.cookie = `mekteb_auth_session=${JSON.stringify(session)}; path=/; max-age=86400`;

      // Uspješan login - redirectuj na odgovarajući dashboard
      const redirectPath = getDefaultRedirectPath(session.role);
      router.push(redirectPath);
    } else {
      // Neuspješan login
      setError("Pogrešan email ili lozinka");
      setIsLoading(false);
    }
  };

  const handleQuickLogin = (email: string, password: string) => {
    setError("");
    setIsLoading(true);

    // Pokušaj login
    const session = mockLogin(email, password);

    if (session) {
      // Postavi cookie za middleware (client-side cookie)
      document.cookie = `mekteb_auth_session=${JSON.stringify(session)}; path=/; max-age=86400`;

      // Uspješan login - redirectuj na odgovarajući dashboard
      const redirectPath = getDefaultRedirectPath(session.role);
      router.push(redirectPath);
    } else {
      // Neuspješan login
      setError("Pogrešan email ili lozinka");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-3xl font-bold text-center">
            Mekteb Portal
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
                onClick={() => handleQuickLogin("admin@mekteb.ba", "admin123")}
                disabled={isLoading}
                className="text-xs"
              >
                Prijavi se kao Admin
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleQuickLogin("haris.softic@mekteb.ba", "mualim123")}
                disabled={isLoading}
                className="text-xs"
              >
                Prijavi se kao Mualim
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleQuickLogin("mustafa.mahmutovic@email.ba", "roditelj123")}
                disabled={isLoading}
                className="text-xs"
              >
                Prijavi se kao Roditelj
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleQuickLogin("ahmed.mahmutovic@mekteb.ba", "dijete123")}
                disabled={isLoading}
                className="text-xs"
              >
                Prijavi se kao Dijete
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
