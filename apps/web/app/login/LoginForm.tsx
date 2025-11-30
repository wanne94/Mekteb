'use client';

import { useState, useEffect } from 'react';
import { signIn, signOut, getSession, useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Mail, Lock, Loader2, LogOut, User } from 'lucide-react';

// Mapiranje rola na URL putanje
const roleToPath: Record<string, string> = {
  MODERATOR: 'moderator',
  MUALIM: 'mualim',
  PARENT: 'roditelj',
  STUDENT: 'dijete',
};

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl');
  const { data: session, status } = useSession();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Funkcija za odjavu
  const handleLogout = async () => {
    setIsLoggingOut(true);
    await signOut({ redirect: false });
    setIsLoggingOut(false);
    router.refresh();
  };

  // Funkcija za dobijanje redirect URL-a na osnovu sesije
  const getRedirectUrl = async (): Promise<string> => {
    if (callbackUrl) return callbackUrl;

    const session = await getSession();
    if (session?.user?.memberships && session.user.memberships.length > 0) {
      const membership = session.user.memberships[0];
      const orgSlug = membership.organization?.slug || 'default';
      const rolePath = roleToPath[membership.role] || 'moderator';
      return `/org/${orgSlug}/${rolePath}`;
    }
    return '/';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError(result.error);
        setIsLoading(false);
        return;
      }

      if (result?.ok) {
        const redirectUrl = await getRedirectUrl();
        router.push(redirectUrl);
        router.refresh();
      }
    } catch (err) {
      setError('Došlo je do greške. Pokušajte ponovo.');
      setIsLoading(false);
    }
  };

  const handleQuickLogin = async (loginEmail: string, loginPassword: string) => {
    setEmail(loginEmail);
    setPassword(loginPassword);
    setError('');
    setIsLoading(true);

    try {
      const result = await signIn('credentials', {
        email: loginEmail,
        password: loginPassword,
        redirect: false,
      });

      if (result?.error) {
        setError(result.error);
        setIsLoading(false);
        return;
      }

      if (result?.ok) {
        const redirectUrl = await getRedirectUrl();
        router.push(redirectUrl);
        router.refresh();
      }
    } catch (err) {
      setError('Došlo je do greške. Pokušajte ponovo.');
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">
          Prijava
        </CardTitle>
        <CardDescription className="text-center">
          Unesite vaše podatke za pristup sistemu
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Prikaz trenutne sesije ako postoji */}
        {session?.user && (
          <Alert className="bg-blue-50 border-blue-200">
            <User className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-blue-800">
              <div className="flex items-center justify-between">
                <span>
                  Prijavljeni ste kao <strong>{session.user.name || session.user.email}</strong>
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="ml-2"
                >
                  {isLoggingOut ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <LogOut className="h-4 w-4 mr-1" />
                      Odjavi se
                    </>
                  )}
                </Button>
              </div>
            </AlertDescription>
          </Alert>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="email"
                type="email"
                placeholder="ime.prezime@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                required
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                required
                className="pl-10"
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Prijavljivanje...
              </>
            ) : (
              'Prijavi se'
            )}
          </Button>
        </form>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Brza prijava za testiranje
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleQuickLogin('moderator.dzemat@mekteb.app', 'moderator123')}
            disabled={isLoading}
            className="w-full"
          >
            Moderator
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleQuickLogin('haris.softic@mekteb.ba', 'password123')}
            disabled={isLoading}
            className="w-full"
          >
            Mualim
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleQuickLogin('mustafa.parent@mekteb.app', 'roditelj123')}
            disabled={isLoading}
            className="w-full"
          >
            Roditelj
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleQuickLogin('ahmed.mualim@mekteb.app', 'mualim123')}
            disabled={isLoading}
            className="w-full"
          >
            Dijete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
