'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertCircle,
  Mail,
  Lock,
  Loader2,
  User,
  Building2,
} from 'lucide-react';
import { useOrganizations } from '@/hooks/useOrganizations';
import Link from 'next/link';

export function RegisterForm() {
  const router = useRouter();
  const { organizations, loading: orgsLoading } = useOrganizations();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'parent' as 'parent' | 'student',
    organizationId: '',
  });

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Client-side validacija
  const validateForm = (): string | null => {
    if (formData.firstName.trim().length < 2) {
      return 'Ime mora imati najmanje 2 karaktera';
    }
    if (formData.lastName.trim().length < 2) {
      return 'Prezime mora imati najmanje 2 karaktera';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      return 'Unesite ispravnu email adresu';
    }
    if (formData.password.length < 8) {
      return 'Lozinka mora imati najmanje 8 karaktera';
    }
    if (!/[a-zA-Z]/.test(formData.password) || !/[0-9]/.test(formData.password)) {
      return 'Lozinka mora sadržavati slova i brojeve';
    }
    if (formData.password !== formData.confirmPassword) {
      return 'Lozinke se ne podudaraju';
    }
    if (!formData.organizationId) {
      return 'Molimo odaberite mekteb';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Client-side validacija
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);

    try {
      // Poziv registracijskog API-ja
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Greška pri registraciji');
        setIsLoading(false);
        return;
      }

      // Uspješna registracija - automatski login
      const signInResult = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (signInResult?.error) {
        setError('Registracija uspješna, ali greška pri prijavljivanju. Molimo prijavite se.');
        setIsLoading(false);
        return;
      }

      // Redirect prema userType
      const organization = organizations.find(org => org.id === formData.organizationId);
      const orgSlug = organization?.slug || 'default';

      if (formData.userType === 'parent') {
        router.push(`/org/${orgSlug}/roditelj`);
      } else {
        router.push('/dijete');
      }
      router.refresh();
    } catch (err) {
      setError('Greška pri registraciji. Molimo pokušajte ponovo.');
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">
          Registracija
        </CardTitle>
        <CardDescription className="text-center">
          Kreirajte nalog za pristup Mekteb sistemu
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Ime */}
          <div className="space-y-2">
            <Label htmlFor="firstName">Ime</Label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="firstName"
                type="text"
                placeholder="Unesite ime"
                value={formData.firstName}
                onChange={(e) =>
                  setFormData({ ...formData, firstName: e.target.value })
                }
                disabled={isLoading}
                required
                className="pl-10"
              />
            </div>
          </div>

          {/* Prezime */}
          <div className="space-y-2">
            <Label htmlFor="lastName">Prezime</Label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="lastName"
                type="text"
                placeholder="Unesite prezime"
                value={formData.lastName}
                onChange={(e) =>
                  setFormData({ ...formData, lastName: e.target.value })
                }
                disabled={isLoading}
                required
                className="pl-10"
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="email"
                type="email"
                placeholder="ime@primjer.ba"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                disabled={isLoading}
                required
                className="pl-10"
              />
            </div>
          </div>

          {/* Lozinka */}
          <div className="space-y-2">
            <Label htmlFor="password">Lozinka</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="password"
                type="password"
                placeholder="Najmanje 8 karaktera"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                disabled={isLoading}
                required
                className="pl-10"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Lozinka mora imati najmanje 8 karaktera i sadržavati slova i brojeve
            </p>
          </div>

          {/* Potvrda lozinke */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Potvrda lozinke</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Ponovite lozinku"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                disabled={isLoading}
                required
                className="pl-10"
              />
            </div>
          </div>

          {/* Tip korisnika */}
          <div className="space-y-2">
            <Label>Tip korisnika</Label>
            <RadioGroup
              value={formData.userType}
              onValueChange={(value: 'parent' | 'student') =>
                setFormData({ ...formData, userType: value })
              }
              disabled={isLoading}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="parent" id="parent" />
                <Label htmlFor="parent" className="font-normal cursor-pointer">
                  Roditelj
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="student" id="student" />
                <Label htmlFor="student" className="font-normal cursor-pointer">
                  Učenik
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Odabir mekteba */}
          <div className="space-y-2">
            <Label htmlFor="organization">Mekteb</Label>
            <div className="relative">
              <Building2 className="absolute left-3 top-3 h-4 w-4 text-gray-400 z-10" />
              <Select
                value={formData.organizationId}
                onValueChange={(value) =>
                  setFormData({ ...formData, organizationId: value })
                }
                disabled={isLoading || orgsLoading}
              >
                <SelectTrigger className="pl-10">
                  <SelectValue placeholder="Odaberite mekteb" />
                </SelectTrigger>
                <SelectContent>
                  {organizations
                    .filter(org => org.status === 'active')
                    .map((org) => (
                      <SelectItem key={org.id} value={org.id}>
                        {org.name} - {org.city}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading || orgsLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Registrovanje...
              </>
            ) : (
              'Registruj se'
            )}
          </Button>
        </form>

        {/* Link za login */}
        <div className="text-center text-sm text-muted-foreground">
          Već imate nalog?{' '}
          <Link href="/login" className="text-primary hover:underline">
            Prijavite se
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
