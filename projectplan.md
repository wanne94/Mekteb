# Multitenancy Frontend Arhitektura za Mekteb - Mockup Verzija

## ANALIZA POSTOJEĆEG SISTEMA

### 1. Trenutna Struktura Projekta

**Mono-repo arhitektura:**
```
/Mekteb
├── apps/
│   ├── web/              # Next.js 15.5 aplikacija
│   │   ├── app/         # App Router stranice
│   │   │   ├── admin/   # Admin dashboard
│   │   │   ├── mualim/  # Mualim dashboard
│   │   │   ├── roditelj/# Parent dashboard
│   │   │   ├── dijete/  # Student dashboard
│   │   │   └── login/   # Login stranica
│   │   ├── components/  # React komponente
│   │   ├── lib/         # Web utils
│   │   └── middleware.ts# Auth middleware
│   └── mobile/          # React Native app
├── packages/
│   └── shared/          # Zajednicki kod
│       ├── types/       # TypeScript tipovi
│       └── data/        # Mock data
└── package.json         # Root workspace
```

**Trenutne role korisnika:**
- Admin - Upravljanje sistemom
- Mualim - Upravljanje ucenicima i nastavom
- Parent (Roditelj) - Pracenje djece
- Student (Dijete) - Lični napredak

**Identifikovani problemi:**
1. Nema tenant koncepta - sve organizacije dijele iste podatke
2. Nema "Moderator" (Org Admin) uloge
3. Nema organizacione izolacije podataka

---

## PREDLOŽENA MULTITENANCY ARHITEKTURA (MOCKUP VERZIJA)

### 1. Nova Organizaciona Struktura

```
Super Admin (Globalni)
    |
    ├── Mekteb 1 (Organizacija/Tenant)
    │   ├── Moderator (Org Admin)
    │   ├── Mualimi
    │   ├── Roditelji
    │   └── Djeca
    |
    ├── Mekteb 2 (Organizacija/Tenant)
    │   ├── Moderator (Org Admin)
    │   ├── Mualimi
    │   ├── Roditelji
    │   └── Djeca
    |
    └── ...
```

### 2. Role Hijerarhija

**1. SUPER ADMIN** (role: "super_admin")
- Kontroliše SVE mektebe u sistemu
- Kreira nove organizacije (mektebe)
- Dodjeljuje Moderatore mektebima
- Vidi globalne statistike
- Pristup: `/super-admin/*`

**2. MODERATOR** (role: "moderator")
- Glavni admin JEDNOG mekteba
- Upravlja svojim mektebom
- Dodaje mualime, roditelje, djecu
- Postavlja predmete i razrede
- Pristup: `/org/{slug}/moderator/*`

**3. MUALIM** (role: "mualim")
- Predaje u JEDNOM mektebu
- Upravlja svojim razredima
- Ocjenjuje učenike
- Pristup: `/org/{slug}/mualim/*`

**4. RODITELJ** (role: "parent")
- Prati SVOJU djecu u JEDNOM mektebu
- Prima obavještenja
- Komunicira sa mualimima
- Pristup: `/org/{slug}/roditelj/*`

**5. DIJETE** (role: "student")
- Pristupa svojim lekcijama u JEDNOM mektebu
- Vidi svoj napredak
- Pristup: `/org/{slug}/dijete/*`

---

## MOCKUP DATA MODEL

### 1. Organization (Mekteb/Tenant)

```typescript
interface Organization {
  id: string;                    // "org_1", "org_2"
  name: string;                  // "Mekteb Gazi Husrev-beg"
  slug: string;                  // "gazi-husrev-beg" (za routing)
  city: string;                  // "Sarajevo"
  country: string;               // "Bosnia and Herzegovina"
  address?: string;
  phone?: string;
  email?: string;
  logo?: string;                 // URL logo slike
  website?: string;
  status: "active" | "suspended" | "inactive";
  settings: {
    language: string;            // "bs" | "de" | "en"
    timezone: string;
    academic_year_start?: string;
  };
  created_at: string;
  updated_at: string;
}
```

### 2. UserAccount (Unified User)

```typescript
interface UserAccount {
  id: string;                    // "user_1", "user_2"
  email: string;                 // UNIQUE globalno
  password: string;              // Za mockup - plain text
  first_name: string;
  last_name: string;
  phone?: string;
  avatar_url?: string;
  global_role: "super_admin" | "user";
  status: "active" | "suspended";
  created_at: string;
  updated_at: string;
}
```

### 3. OrganizationMembership (User <-> Organization)

```typescript
interface OrganizationMembership {
  id: string;                    // "membership_1"
  user_id: string;               // FK -> UserAccount.id
  organization_id: string;       // FK -> Organization.id
  role: "moderator" | "mualim" | "parent" | "student";
  status: "active" | "suspended";
  joined_at: string;

  // Role-specific metadata
  metadata?: {
    // Za mualima
    stepenIds?: number[];

    // Za roditelja
    childrenIds?: string[];

    // Za studenta
    parentId?: string;
    stepen?: 1 | 2 | 3 | 4 | 5;
    dateOfBirth?: string;
    progress?: {
      akida: number;
      fikh: number;
      ahlak: number;
      sira: number;
      kuran: number;
    };
    badges?: string[];
  };
}
```

### 4. Izmijenjeni Postojeći Entiteti (dodaje se organization_id)

**Student**
```typescript
interface Student {
  id: string;
  organization_id: string;       // TENANT_ID
  user_id: string;               // FK -> UserAccount.id
  first_name: string;
  last_name: string;
  father_name: string;
  date_of_birth: string;
  city?: string;
  phone: string;
  stepen: 1 | 2 | 3 | 4 | 5;
  mualim_id: string;
  parent_id: string;
  progress: {...};
  badges: string[];
  notes?: string;
  created_at: string;
  updated_at: string;
}
```

**Ostali entiteti (Mualim, Parent, Razred, Message, StudentNote) također dobijaju `organization_id` polje.**

---

## ROUTING STRATEGIJA

**Format: `/org/{organization_slug}/*`**

Primjeri:
- `/org/gazi-husrev-beg/mualim/dashboard`
- `/org/bosna-sema-sarajevo/roditelj/djeca`
- `/org/mekteb-tuzla/moderator/settings`
- `/super-admin/organizations` - Super Admin dashboard

---

## IMPLEMENTACIONI PLAN - TODO LISTA

### FAZA 1: Mockup Data Struktura (2-3 dana) ✅ ZAVRŠENO
- [x] Kreirati novi folder `packages/shared/data/multitenancy/`
- [x] Kreirati mockup podatke za 3 test organizacije (Džemat Kosovskih Bošnjaka, Mekteb A, Mekteb B)
- [x] Kreirati mock UserAccount-e sa global_role i tenant membership (45 korisnika)
- [x] Kreirati mock OrganizationMembership relacije (44 membership veze)
- [x] Proširiti postojeće entitete (Student, Mualim, Parent, Razred) sa `organization_id`
- [x] Kreirati helper funkcije za filtriranje po tenant-u (15+ helper funkcija)

### FAZA 2: Middleware i Tenant Context (1-2 dana) ✅ ZAVRŠENO
- [x] Refaktorisati middleware.ts za tenant resolution iz URL-a
- [x] Dodati validaciju da li korisnik ima pristup toj organizaciji
- [x] Kreirati TenantContext koji se prosljeđuje kroz aplikaciju
- [x] Implementirati organization switcher logiku (multi-org support)

### FAZA 3: Super Admin Dashboard (2-3 dana) ✅ ZAVRŠENO
- [x] Kreirati `/app/super-admin/` folder strukturu
- [x] Kreirati stranicu za pregled svih organizacija
- [x] Kreirati formu za dodavanje nove organizacije
- [x] Kreirati stranicu za globalne statistike (integrisano u main dashboard)
- [x] Kreirati stranicu za upravljanje globalnim korisnicima

### FAZA 4: Moderator Dashboard (3-4 dana)
- [ ] Kreirati `/app/org/[slug]/moderator/` folder strukturu
- [ ] Dashboard sa statistikama mekteba
- [ ] Stranica za upravljanje mualimima (dodaj, uređuj, obriši)
- [ ] Stranica za upravljanje roditeljima
- [ ] Stranica za upravljanje djecom
- [ ] Stranica za upravljanje razredima
- [ ] Stranica za postavke organizacije

### FAZA 5: Refaktor Postojećih Dashboarda (3-4 dana)
- [ ] Premjestiti `/app/mualim/*` u `/app/org/[slug]/mualim/*`
- [ ] Premjestiti `/app/roditelj/*` u `/app/org/[slug]/roditelj/*`
- [ ] Premjestiti `/app/dijete/*` u `/app/org/[slug]/dijete/*`
- [ ] Ažurirati sve API pozive da koriste tenant context
- [ ] Ažurirati sve mock data fetch funkcije da filtriraju po `organization_id`
- [ ] Testirati svaki dashboard da pokazuje samo podatke iz aktivne organizacije

### FAZA 6: Organization Picker/Switcher (1-2 dana)
- [ ] Kreirati komponentu za prikaz trenutne organizacije u header-u
- [ ] Kreirati dropdown za prebacivanje između organizacija
- [ ] Implementirati logiku za promjenu aktivne organizacije
- [ ] Ažurirati session storage za čuvanje aktivne organizacije
- [ ] Dodati animacije i smooth transitions

### FAZA 7: Login Flow Refaktor (1-2 dana)
- [ ] Ažurirati login stranicu da provjerava tenant membership
- [ ] Nakon logina, prikazati organizacije korisnika
- [ ] Automatski redirect na zadnju aktivnu organizaciju
- [ ] Implementirati "Choose Organization" ekran ako korisnik ima više org

### FAZA 8: Testing i Poliranje (2-3 dana)
- [ ] Testirati sve role (super_admin, moderator, mualim, parent, student)
- [ ] Provjeriti tenant isolation - korisnik ne smije vidjeti podatke druge org
- [ ] Testirati organization switching
- [ ] Provjeriti responsive design na svim ekranima
- [ ] Dodati error handling i loading states

---

## FOLDER STRUKTURA NAKON IMPLEMENTACIJE

```
/Mekteb
├── apps/
│   └── web/
│       ├── app/
│       │   ├── super-admin/           # NOVO - Super Admin dashboard
│       │   │   ├── page.tsx           # Dashboard overview
│       │   │   ├── organizations/     # Sve organizacije
│       │   │   │   ├── page.tsx       # Lista
│       │   │   │   ├── [id]/          # Detalji org
│       │   │   │   └── new/           # Nova org
│       │   │   ├── users/             # Globalni korisnici
│       │   │   └── settings/          # Globalni settings
│       │   │
│       │   ├── org/                   # NOVO - Tenant routes
│       │   │   └── [slug]/            # Dynamic org slug
│       │   │       ├── moderator/     # NOVO - Moderator dashboard
│       │   │       │   ├── page.tsx
│       │   │       │   ├── mualimi/
│       │   │       │   ├── roditelji/
│       │   │       │   ├── djeca/
│       │   │       │   ├── razredi/
│       │   │       │   └── settings/
│       │   │       │
│       │   │       ├── mualim/        # PREMJEŠTENO - tenant-aware
│       │   │       ├── roditelj/      # PREMJEŠTENO - tenant-aware
│       │   │       └── dijete/        # PREMJEŠTENO - tenant-aware
│       │   │
│       │   ├── choose-organization/   # NOVO - Org picker
│       │   ├── login/                 # Postojeće
│       │   └── page.tsx               # Landing page
│       │
│       ├── components/
│       │   ├── organization-picker.tsx # NOVO
│       │   ├── tenant-guard.tsx        # NOVO
│       │   └── ...postojeće...
│       │
│       ├── lib/
│       │   ├── tenant/                 # NOVO
│       │   │   ├── context.tsx         # TenantContext provider
│       │   │   ├── hooks.ts            # useTenant() hook
│       │   │   └── utils.ts            # Helper funkcije
│       │   └── utils/
│       │
│       └── middleware.ts               # AŽURIRANO - tenant resolution
│
└── packages/
    └── shared/
        ├── types/
        │   ├── organization.ts         # NOVO
        │   ├── membership.ts           # NOVO
        │   ├── tenant.ts               # NOVO
        │   └── ...postojeće...
        │
        └── data/
            ├── multitenancy/           # NOVO - Mockup data
            │   ├── organizations.ts    # Mock organizacije
            │   ├── users.ts            # Mock korisnici
            │   ├── memberships.ts      # Mock membership veze
            │   ├── students.ts         # Ažurirani sa org_id
            │   ├── mualimi.ts          # Ažurirani sa org_id
            │   ├── parents.ts          # Ažurirani sa org_id
            │   ├── razredi.ts          # Ažurirani sa org_id
            │   └── index.ts            # Export all
            │
            └── mockData.ts             # LEGAT - možda obrisati ili zadržati
```

---

## PRIMJER MOCKUP PODATAKA

### 3 Test Organizacije:

1. **Dzemat Kosovskih Bošnjaka**
   - Slug: `dzemat-kosovskih-bosnjaka`
   - Logo: `/images/organizations/dzemat-kosovskih-bosnjaka.jpg`
   - 2 mualima, 5 roditelja, 10 djece

2. **Mekteb A**
   - Slug: `mekteb-a`
   - 2 mualima, 4 roditelja, 8 djece

3. **Mekteb B**
   - Slug: `mekteb-b`
   - 1 mualim, 3 roditelja, 6 djece

### Test Korisnici:

1. **Super Admin**
   - Email: `admin@mekteb.app`
   - Password: `admin123`
   - Pristup: Sve organizacije

2. **Moderator** (Dzemat Kosovskih Bošnjaka)
   - Email: `moderator.dzemat@mekteb.app`
   - Password: `moderator123`

3. **Mualim Ahmed** (Dzemat Kosovskih Bošnjaka)
   - Email: `ahmed.mualim@mekteb.app`
   - Password: `mualim123`

4. **Roditelj Fatima** (Mekteb A)
   - Email: `fatima.roditelj@mekteb.app`
   - Password: `roditelj123`

5. **Student Amir** (Mekteb B)
   - Email: `amir.student@mekteb.app`
   - Password: `student123`

---

## SECURITY CONSIDERATIONS (Frontend Only)

### 1. Tenant Isolation
- Middleware provjerava da li korisnik ima membership u toj org
- Svi mock data filteri po `organization_id`
- UI ne prikazuje podatke druge organizacije

### 2. Role Permissions
- Super Admin vidi sve
- Moderator vidi samo svoju org
- Mualim vidi samo svoje razrede/studente
- Parent vidi samo svoju djecu
- Student vidi samo svoj profil

### 3. Routing Guard
- Protected routes sa role check
- Automatski redirect ako korisnik nema pristup

---

## ESTIMATED TIME

**Total: 15-21 dana** (3-4 sedmice)

- Faza 1: 2-3 dana
- Faza 2: 1-2 dana
- Faza 3: 2-3 dana
- Faza 4: 3-4 dana
- Faza 5: 3-4 dana
- Faza 6: 1-2 dana
- Faza 7: 1-2 dana
- Faza 8: 2-3 dana

---

## NEXT STEPS

1. ✅ Pregledati ovaj plan sa korisnikom i dobiti approval
2. Početi sa Fazom 1 - kreiranje mockup data strukture
3. Jedna po jedna faza, označavajući svaki task kao completed

---

## REVIEW SECTION

### FAZA 1 - Mockup Data Struktura ✅

**Datum završetka:** 26. Oktober 2024

**Šta je urađeno:**

1. **Kreirana folder struktura:**
   - `/packages/shared/src/data/multitenancy/` - glavni folder za multitenancy mock podatke
   - `/packages/shared/src/types/organization.ts` - novi tipovi

2. **Kreirani TypeScript tipovi:**
   - `Organization` - entitet za mektebe/organizacije
   - `UserAccount` - unified user model sa global_role
   - `OrganizationMembership` - veza između korisnika i organizacija sa rolama
   - `TenantContext` - context za tenant informacije
   - Ažurirani postojeći tipovi: `Student`, `Mualim`, `Parent`, `Razred`, `Message`, `StudentNote` sa `organization_id` poljem

3. **Kreirani mock podaci:**
   - **3 organizacije:**
     - Džemat Kosovskih Bošnjaka (org_1) - logo uključen
     - Mekteb A (org_2)
     - Mekteb B (org_3)

   - **45 korisnika:**
     - 1 Super Admin (globalni pristup)
     - 3 Moderatora (po jedan za svaku organizaciju)
     - 5 Mualima
     - 12 Roditelja
     - 24 Djece/Studenata

   - **44 membership veze** sa metadata (stepen, progress, children, parent relationships)

4. **Kreirane helper funkcije (15+):**
   - `getUserAccountsByOrganization()` - korisnici po organizaciji
   - `getOrganizationsForUser()` - organizacije za korisnika
   - `userHasAccessToOrg()` - provjera pristupa
   - `userHasRole()` - provjera role
   - `userIsModerator()` - provjera moderator privilegija
   - `userIsSuperAdmin()` - provjera super admin
   - `getUserRoleInOrg()` - dohvat role u org
   - `getChildrenForParent()` - djeca roditelja
   - `getParentForStudent()` - roditelj studenta
   - `getStudentsForMualim()` - studenti za mualima (filtrirano po stepenu)
   - `getOrganizationStats()` - statistika organizacije

5. **Logo fajl:**
   - Kopiran logo Džemata Kosovskih Bošnjaka u `/apps/web/public/images/organizations/`

**Fajlovi kreirani/ažurirani:**
- ✅ `/packages/shared/src/types/organization.ts` (NEW)
- ✅ `/packages/shared/src/data/multitenancy/organizations.ts` (NEW)
- ✅ `/packages/shared/src/data/multitenancy/users.ts` (NEW)
- ✅ `/packages/shared/src/data/multitenancy/memberships.ts` (NEW)
- ✅ `/packages/shared/src/data/multitenancy/index.ts` (NEW)
- ✅ `/packages/shared/src/types/user.ts` (UPDATED)
- ✅ `/packages/shared/src/types/razred.ts` (UPDATED)
- ✅ `/packages/shared/src/types/message.ts` (UPDATED)
- ✅ `/packages/shared/src/types/index.ts` (UPDATED)
- ✅ `/apps/web/public/images/organizations/dzemat-kosovskih-bosnjaka.jpg` (NEW)

**Sljedeći koraci:** FAZA 2 - Middleware i Tenant Context

---

### FAZA 2 - Middleware i Tenant Context ✅

**Datum završetka:** 26. Oktober 2024

**Šta je urađeno:**

1. **Kreirana tenant infrastructure:**
   - `/apps/web/lib/tenant/` - glavni folder za tenant utilities
   - `context.tsx` - TenantContext provider sa localStorage persistence
   - `hooks.ts` - 8+ custom hooks za tenant operacije
   - `utils.ts` - 15+ utility funkcije za tenant validation i routing
   - `index.ts` - barrel export

2. **TenantContext Provider (`context.tsx`):**
   - `TenantProvider` - main provider komponenta
   - `useTenantContext()` - base hook za pristup kontekstu
   - `useCurrentOrganization()` - trenutna organizacija
   - `useCurrentUserRole()` - trenutna rola korisnika
   - `useIsModerator()`, `useIsMualim()`, `useIsParent()`, `useIsStudent()` - role check hooks
   - Automatski localStorage sync za persistence

3. **Custom Hooks (`hooks.ts`):**
   - `useTenant()` - re-export glavnog hooka
   - `useOrganizationSwitcher()` - prebacivanje između organizacija
   - `useUserOrganizations()` - organizacije korisnika
   - `useTenantAccess()` - validacija pristupa
   - `useOrganizationSlugFromPath()` - ekstraktovanje slug-a iz URL-a
   - `useSyncTenantWithUrl()` - automatska sinhronizacija sa URL-om
   - `useRoleCheck()` - role-based rendering

4. **Utility Functions (`utils.ts`):**
   - `extractOrgSlugFromPath()` - izvlačenje org slug iz pathname
   - `extractRoleFromPath()` - izvlačenje role iz pathname
   - `buildOrgPath()` - kreiranje org putanje
   - `isOrganizationRoute()` - provjera org rute
   - `isSuperAdminRoute()` - provjera super admin rute
   - `isPublicRoute()` - provjera javne rute
   - `validateTenantAccess()` - validacija pristupa organizaciji
   - `createTenantContext()` - kreiranje tenant context objekta
   - `getDefaultPathForRole()` - default redirect za rolu
   - `parseSession()` - parsing session cookie-a
   - `formatOrganizationName()`, `formatRoleName()` - formatiranje imena

5. **Refaktorisan Middleware (`middleware.ts`):**
   - ✅ Prepoznavanje javnih ruta (/, /login, /choose-organization)
   - ✅ Prepoznavanje super-admin ruta (/super-admin/*)
   - ✅ Prepoznavanje organization ruta (/org/{slug}/*)
   - ✅ Ekstraktovanje org slug i role iz URL-a
   - ✅ Session validacija
   - ✅ Tenant access validacija (provjera membership-a)
   - ✅ Role-based access control
   - ✅ Legacy routes redirect (backward compatibility)
   - ✅ Tenant context injection u request headers (x-tenant-org-slug, x-tenant-user-id, x-tenant-role)

**Fajlovi kreirani/ažurirani:**
- ✅ `/apps/web/lib/tenant/context.tsx` (NEW)
- ✅ `/apps/web/lib/tenant/hooks.ts` (NEW)
- ✅ `/apps/web/lib/tenant/utils.ts` (NEW)
- ✅ `/apps/web/lib/tenant/index.ts` (NEW)
- ✅ `/apps/web/middleware.ts` (UPDATED - potpuno refaktorisan)

**Ključne funkcionalnosti:**
- Tenant isolation na middleware nivou
- Automatska validacija pristupa organizaciji
- Multi-organization support
- Role-based routing protection
- Session-based authentication
- Backward compatibility sa legacy rutama

**Sljedeći koraci:** FAZA 3 - Super Admin Dashboard

---

### FAZA 3 - Super Admin Dashboard ✅

**Datum završetka:** 26. Oktober 2024

**Šta je urađeno:**

1. **Kreirana folder struktura:**
   - `/apps/web/app/super-admin/` - root folder za Super Admin
   - `/organizations/` - upravljanje organizacijama
   - `/organizations/new/` - forma za novu organizaciju
   - `/organizations/[id]/` - detalji organizacije (folder kreiran)
   - `/users/` - upravljanje korisnicima
   - `/settings/` - sistemske postavke

2. **Super Admin Dashboard (page.tsx):**
   - Overview dashboard sa globalnim statistikama
   - 4 stats cards: Organizacije, Korisnici, Učenici, Mualimi
   - Quick actions links (Organizacije, Korisnici, Postavke)
   - Pregled svih organizacija sa statistikama
   - Role distribution prikaz (Moderatori, Mualimi, Roditelji, Učenici)
   - Responzivan design sa Tailwind CSS

3. **Organizations List Page (`/organizations/page.tsx`):**
   - Lista svih organizacija sa detaljnim podacima
   - Status badge-ovi (Aktivan, Suspendovan, Neaktivan)
   - Contact informacije (adresa, telefon, email, website)
   - Statistike po organizaciji (učenici, mualimi, roditelji, ukupno članova)
   - Logo prikaz za organizacije
   - Summary stats: ukupno, aktivne, suspendovane, neaktivne
   - Empty state za slučaj da nema organizacija

4. **New Organization Form (`/organizations/new/page.tsx`):**
   - Client-side forma za kreiranje nove organizacije
   - Polja: naziv, slug, grad, država, adresa, telefon, email, website
   - Settings: jezik, vremenska zona
   - Auto-generisanje slug-a iz naziva
   - Form validation
   - Preview URL-a (/org/{slug})
   - Loading state tokom submita

5. **Users Management Page (`/users/page.tsx`):**
   - Lista svih korisnika u sistemu
   - Status badge-ovi (Aktivan, Suspendovan)
   - Global role badge (Super Admin)
   - Contact info (email, telefon)
   - Pregled svih organizacija gdje je korisnik član
   - Role badge-ovi po organizaciji (Moderator, Mualim, Roditelj, Učenik)
   - Summary stats: ukupno, aktivni, suspendovani, super admini
   - Search box (UI only - funkcionalnost za kasnije)

6. **Settings Page (`/settings/page.tsx`):**
   - Placeholder stranica sa 4 sekcije
   - Baza podataka (backup/restore)
   - Sigurnost (auth/permissions)
   - Notifikacije (email/push)
   - Branding (logo/boje)
   - Status sistema info

**UI/UX Features:**
- Konzistentni layout sa Tailwind CSS
- Gradient backgrounds (slate-50 to slate-100)
- Hover effects na cards
- Lucide icons za vizuelnu identifikaciju
- Badge komponente za status i role
- Responsive grid layouts
- Back navigation buttons
- Empty states

**Fajlovi kreirani:**
- ✅ `/apps/web/app/super-admin/page.tsx` (NEW)
- ✅ `/apps/web/app/super-admin/organizations/page.tsx` (NEW)
- ✅ `/apps/web/app/super-admin/organizations/new/page.tsx` (NEW)
- ✅ `/apps/web/app/super-admin/users/page.tsx` (NEW)
- ✅ `/apps/web/app/super-admin/settings/page.tsx` (NEW)

**Komponente korištene:**
- Card, CardHeader, CardTitle, CardDescription, CardContent
- Button (variants: default, outline)
- Badge (custom colors)
- Input, Label, Textarea
- Select, SelectTrigger, SelectValue, SelectContent, SelectItem
- Lucide React icons

**Sljedeći koraci:** FAZA 4 - Moderator Dashboard

---

_Ostale faze će biti dokumentovane ovdje nakon završetka..._
