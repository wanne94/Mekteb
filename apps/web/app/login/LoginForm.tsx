'use client';

import { useState } from 'react';
import { signIn, signOut, getSession, useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Mail, Lock, Loader2, LogOut, User } from 'lucide-react';
import { useLanguage } from '@/lib/contexts/LanguageContext';

// Mapiranje rola na URL putanje
const roleToPath: Record<string, string> = {
  MODERATOR: 'moderator',
  MUALIM: 'mualim',
  PARENT: 'roditelj',
  RODITELJ: 'roditelj',
  STUDENT: 'dijete',
  DIJETE: 'dijete',
};

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams?.get('callbackUrl') ?? null;
  const { data: session } = useSession();
  const { t } = useLanguage();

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

    // Super Admin ima globalRole SUPER_ADMIN i preusmjerava se na /super-admin
    if (session?.user?.globalRole === 'SUPER_ADMIN') {
      return '/super-admin';
    }

    // Ostali korisnici se preusmjeravaju na osnovu organization memberships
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
    } catch {
      setError(t('login.error') as string);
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
    } catch {
      setError(t('login.error') as string);
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">
          {t('login.title')}
        </CardTitle>
        <CardDescription className="text-center">
          {t('login.subtitle')}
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
                  {t('login.loggedInAs')} <strong>{session.user.name || session.user.email}</strong>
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
                      {t('login.logout')}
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
            <Label htmlFor="email">{t('login.email')}</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="email"
                type="email"
                placeholder={t('login.emailPlaceholder') as string}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                required
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">{t('login.password')}</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="password"
                type="password"
                placeholder={t('login.passwordPlaceholder') as string}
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
                {t('login.submitting')}
              </>
            ) : (
              t('login.submit')
            )}
          </Button>
        </form>

        {/* Quick login section - only shown in demo mode */}
        {process.env.NEXT_PUBLIC_DEMO_MODE === 'true' && (
          <>
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  {t('login.quickLogin')}
                </span>
              </div>
            </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleQuickLogin(
                process.env.NEXT_PUBLIC_DEMO_MODERATOR_EMAIL || 'moderator.dzemat@mekteb.app',
                process.env.NEXT_PUBLIC_DEMO_MODERATOR_PASSWORD || 'moderator123'
              )}
              disabled={isLoading}
              className="w-full"
            >
              {t('login.moderator')}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleQuickLogin(
                process.env.NEXT_PUBLIC_DEMO_MUALIM_EMAIL || 'ahmed.mualim@mekteb.app',
                process.env.NEXT_PUBLIC_DEMO_MUALIM_PASSWORD || 'mualim123'
              )}
              disabled={isLoading}
              className="w-full"
            >
              {t('login.mualim')}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleQuickLogin(
                process.env.NEXT_PUBLIC_DEMO_PARENT_EMAIL || 'mustafa.parent@mekteb.app',
                process.env.NEXT_PUBLIC_DEMO_PARENT_PASSWORD || 'roditelj123'
              )}
              disabled={isLoading}
              className="w-full"
            >
              {t('login.parent')}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleQuickLogin(
                process.env.NEXT_PUBLIC_DEMO_STUDENT_EMAIL || 'amir.student@mekteb.app',
                process.env.NEXT_PUBLIC_DEMO_STUDENT_PASSWORD || 'student123'
              )}
              disabled={isLoading}
              className="w-full"
            >
              {t('login.child')}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleQuickLogin(
                process.env.NEXT_PUBLIC_DEMO_ADMIN_EMAIL || 'admin@mekteb.app',
                process.env.NEXT_PUBLIC_DEMO_ADMIN_PASSWORD || 'admin123'
              )}
              disabled={isLoading}
              className="w-full col-span-2 border-red-200 text-red-700 hover:bg-red-50"
            >
              {t('login.admin')}
            </Button>
          </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
