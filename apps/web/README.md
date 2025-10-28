# Mekteb Web Application

Next.js web aplikacija za upravljanje mektebom sa multi-tenancy podrškom.

## 📁 Struktura Projekta

### `/app` - Next.js App Router

Organizovana po multi-tenant strukturi:

```
app/
├── login/                          # Login stranica
├── org/[orgSlug]/                 # Multi-tenant rute
│   ├── dijete/                    # Stranice za učenike
│   ├── moderator/                 # Stranice za moderatore/admine
│   ├── mualim/                    # Stranice za mualimu
│   └── roditelj/                  # Stranice za roditelje
├── super-admin/                   # Super admin panel
├── layout.tsx                     # Root layout
└── page.tsx                       # Landing page
```

### `/components` - React komponente

Organizovane po funkcionalnosti:

```
components/
├── forms/                         # Sve forme
│   ├── profile/                   # Edit profile forme
│   │   ├── EditAdminProfileForm.tsx
│   │   ├── EditChildProfileForm.tsx
│   │   ├── EditMualimProfileForm.tsx
│   │   ├── EditParentProfileForm.tsx
│   │   └── EditProfileImageForm.tsx
│   ├── CreateClassForm.tsx
│   ├── EnrollStudentForm.tsx
│   └── index.ts                   # Barrel export
├── profile-views/                 # View-only profili
│   ├── ViewMualimProfile.tsx
│   ├── ViewParentProfile.tsx
│   ├── ViewStudentProfile.tsx
│   └── index.ts
├── dialogs/                       # Dialog komponente
│   ├── AssignChildToParentDialog.tsx
│   └── index.ts
├── shared/                        # Zajedničke komponente
│   ├── ErrorBoundary.tsx
│   ├── LanguageSwitcher.tsx
│   ├── LoadingSpinner.tsx
│   ├── OrganizationCard.tsx
│   ├── ProgressByStepen.tsx
│   └── index.ts
├── layout/                        # Layout komponente
│   ├── Header.tsx
│   ├── HomeHeader.tsx
│   └── index.ts
├── sections/                      # Sekcije stranica
│   └── landing/                   # Landing page sekcije
└── ui/                            # shadcn/ui komponente
```

### `/hooks` - Custom React hooks

```
hooks/
├── useAuth.ts                     # Auth hook (wrapper oko mockAuth)
├── useTenant.ts                   # Re-export tenant hooks
├── useLocalStorage.ts             # LocalStorage hook
└── index.ts                       # Barrel export
```

**Dostupni hooks:**
- `useAuth()` - Trenutni korisnik
- `useTenant()` - Tenant context
- `useOrganizationSwitcher()` - Prebacivanje između organizacija
- `useUserOrganizations()` - Korisničke organizacije
- `useTenantAccess()` - Provjera pristupa
- `useRoleCheck()` - Role-based rendering
- `useLocalStorage()` - LocalStorage state

### `/lib` - Utility funkcije i logika

```
lib/
├── auth/                          # Autentifikacija
│   └── mockAuth.ts
├── tenant/                        # Multitenancy
│   ├── context.tsx
│   ├── hooks.ts
│   ├── utils.ts
│   └── index.ts
├── contexts/                      # React contexts
│   └── LanguageContext.tsx
└── utils/                         # Utility funkcije
    ├── cn.ts                      # className utility
    └── dateUtils.ts               # Date formatiranje
```

### `/messages` - i18n prijevodi

- `bs.json` - Bosanski
- `de.json` - Njemački

## 🎯 Konvencije Imenovanja

### Komponente
- **PascalCase** za komponente: `EditProfileForm.tsx`
- **Prefixes**:
  - `Edit*` - Forme za editovanje
  - `View*` - View-only komponente
  - `Create*` - Forme za kreiranje
  - `*Dialog` - Dialog komponente

### Hooks
- **camelCase** sa `use` prefiksom: `useAuth.ts`

### Utils
- **camelCase**: `dateUtils.ts`

## 📦 Importi

### Sa barrel exports

```typescript
// ✅ Preporučeno
import { EditChildProfileForm } from '@/components/forms';
import { ViewStudentProfile } from '@/components/profile-views';
import { Header } from '@/components/layout';
import { useAuth, useTenant } from '@/hooks';

// ❌ Izbjegavati (ali radi)
import { EditChildProfileForm } from '@/components/forms/profile/EditChildProfileForm';
```

### Alias paths

- `@/` - apps/web/ root
- `@mekteb/shared` - packages/shared

## 🔐 Autentifikacija

Mock autentifikacija (trenutno):
```typescript
import { useAuth } from '@/hooks';

function MyComponent() {
  const { user, isLoading, isAuthenticated } = useAuth();

  if (isLoading) return <LoadingSpinner />;
  if (!isAuthenticated) return <LoginPrompt />;

  return <div>Welcome {user.firstName}</div>;
}
```

## 🏢 Multi-tenancy

```typescript
import { useTenant, useRoleCheck } from '@/hooks';

function MyComponent() {
  const { tenantContext } = useTenant();
  const { isModerator, hasRole } = useRoleCheck();

  return (
    <div>
      <p>Organization: {tenantContext?.organization_name}</p>
      {isModerator && <AdminPanel />}
      {hasRole(['mualim', 'moderator']) && <TeacherTools />}
    </div>
  );
}
```

## 🌍 Internacionalizacija

```typescript
import { useTranslations } from 'next-intl';

function MyComponent() {
  const t = useTranslations('HomePage');

  return <h1>{t('title')}</h1>;
}
```

## 🎨 Styling

Koristi **Tailwind CSS** sa shadcn/ui komponentama:

```typescript
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';

function MyComponent() {
  return (
    <Button className={cn('bg-primary', 'hover:bg-primary/90')}>
      Click me
    </Button>
  );
}
```

## 📝 Type Safety

TypeScript tipovi su dostupni iz `@mekteb/shared`:

```typescript
import type { Student, Mualim, Parent, Admin } from '@mekteb/shared';
```

## 🚀 Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📚 Dodatni Resursi

- [Next.js Dokumentacija](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [next-intl](https://next-intl-docs.vercel.app/)

## 🏗️ Arhitekturne Odluke

### Zašto multi-tenant struktura u rutama?

URL format `/org/[orgSlug]/[role]/...` omogućava:
- Jasnu separaciju između organizacija
- URL-based tenant rezoluciju
- Role-based routing
- Lakše share-ovanje linkova

### Zašto komponente po funkcionalnosti?

Organizacija po funkcionalnosti (forms/, dialogs/, shared/) umjesto po stranicama omogućava:
- Lakše pronalaženje komponenti
- Bolju reusabilnost
- Jasniju svrhu svake komponente
- Lakše skaliranje

### Zašto barrel exports?

Barrel exports (`index.ts`) omogućavaju:
- Čistije importe
- Lakšu restrukturaciju
- Jasnije API granice
- Auto-complete u IDE-u
