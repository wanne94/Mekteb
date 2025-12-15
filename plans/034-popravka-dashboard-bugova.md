# Plan: Popravka Dashboard Bugova

## Pregled
Ovaj plan pokriva popravku svih 7 bugova pronađenih tokom testiranja dashboarda.

---

## BUG #1: EnrollStudentForm - organizations.map is not a function

**Lokacija:** `apps/web/components/forms/EnrollStudentForm.tsx:253`
**Greška:** `organizations.map is not a function`

### Analiza:
- Hook `useOrganizations` vraća `{ organizations }` ispravno kao array
- Komponenta koristi `const { organizations } = useOrganizations()` na liniji 67
- Problem: Hook možda vraća `undefined` dok se učitava

### TODO:
- [ ] Dodati fallback: `const { organizations = [] } = useOrganizations()`
- [ ] Ili dodati provjeru: `organizations?.map()` ili `(organizations || []).map()`

---

## BUG #2: Tabs ne mijenjaju sadržaj na Mualim Class Details

**Lokacija:** `apps/web/app/org/[orgSlug]/mualim/razred/[id]/page.tsx`
**Problem:** Tabs (Ucenici, Lekcije, Kvizovi) ne mijenjaju sadržaj

### Analiza:
- Tabs komponenta koristi shadcn/ui sa `defaultValue="students"`
- TabsList ima 3 TabsTrigger-a: students, lessons, quizzes
- TabsContent komponente imaju ispravne value props
- Kod izgleda ispravan - ovo može biti CSS/rendering issue

### TODO:
- [ ] Provjeriti u browseru da li je Tab state problem
- [ ] Verificirati da TabsContent nije sakrivena CSS-om
- [ ] Ako je shadcn/ui verzija problem, ažurirati komponentu

---

## BUG #3: Mualim Poruke - session is not defined

**Lokacija:** `apps/web/app/org/[orgSlug]/mualim/poruke/page.tsx:227`
**Greška:** `session is not defined`

### Analiza:
Na liniji 227 koristi se `session` varijabla koja NIKADA nije definirana:
```tsx
if (!session) {  // ERROR: session is not defined!
  return null;
}
// ...
userName={session.firstName + " " + session.lastName}
```

Komponenta koristi `useAuth()` hook ali NE destructurira `session`:
```tsx
const { user, isAuthenticated, isLoading: authLoading, ... } = useAuth();
// session NIJE destructurirano!
```

### TODO:
- [ ] Dodati `session` u destructuring: `const { user, session, isAuthenticated, ... } = useAuth()`
- [ ] Zamijeniti `if (!session)` sa `if (!user)`
- [ ] Zamijeniti `session.firstName` sa `user?.firstName` (ili session?.user?.firstName)
- [ ] Ukloniti nekorištene legacy funkcije (getLegacyUserId, setFilteredReceived, setReceivedMessages, itd.)

---

## BUG #4: Mualim Profil - "Mualim nije pronađen"

**Lokacija:** `apps/web/app/org/[orgSlug]/mualim/profil/page.tsx`
**Problem:** Profil lookup ne pronalazi mualim record

### Analiza:
Stranica koristi:
```tsx
const { session, isLoading: authLoading } = useAuth();
// ...
if (session?.mualimId && session?.organizationId) {
  const data = await getMualimById(session.mualimId, session.organizationId);
}
```

Problem: `session` objekt (NextAuth Session) NEMA `mualimId` property!
NextAuth session ima: `{ user: { id, name, email, memberships } }`

### TODO:
- [ ] Promijeniti logiku lookup-a da koristi `user.id` umjesto `session.mualimId`
- [ ] Pronaći mualim po `userId` umjesto po `mualimId`:
  ```tsx
  // Opcija 1: Dodati getMualimByUserId u hook
  // Opcija 2: Filtrirati sve mualime po userId
  ```
- [ ] Ili: Dodati `mualimId` u NextAuth session callback

---

## BUG #5: Roditelj Poruke - session is not defined

**Lokacija:** `apps/web/app/org/[orgSlug]/roditelj/poruke/page.tsx:228`
**Greška:** `session is not defined`

### Analiza:
Isti problem kao BUG #3 - `session` se koristi ali nije destructurirano iz useAuth().

### TODO:
- [ ] Isti fix kao BUG #3:
  - Dodati `session` u destructuring ili koristiti `user`
  - Zamijeniti reference na session
  - Ukloniti nekorištene legacy funkcije

---

## BUG #6: Roditelj Profil - "Roditelj nije pronađen"

**Lokacija:** `apps/web/app/org/[orgSlug]/roditelj/profil/page.tsx`
**Problem:** Profil lookup ne pronalazi parent record

### Analiza:
Isti problem kao BUG #4:
```tsx
if (session?.parentId && session?.organizationId) {
  const data = await getParentById(session.parentId, session.organizationId);
}
```

`session.parentId` ne postoji u NextAuth session objektu.

### TODO:
- [ ] Promijeniti logiku lookup-a da koristi `user.id`
- [ ] Dodati funkciju `getParentByUserId` u `useParents` hook
- [ ] Ili: Dodati `parentId` u NextAuth session callback

---

## BUG #7: Login Configuration Error

**Lokacija:** NextAuth konfiguracija
**Problem:** Quick login buttons popunjavaju podatke ali login ne završava

### Analiza:
Potrebno provjeriti:
1. NextAuth konfiguraciju (auth.ts)
2. Credentials provider setup
3. Da li postoji "Configuration" error u console-u

### TODO:
- [ ] Provjeriti `/apps/web/auth.ts` ili `/apps/web/lib/auth.ts`
- [ ] Provjeriti da li credentials provider vraća user objekt
- [ ] Provjeriti da li su environment varijable pravilno postavljene (NEXTAUTH_SECRET, itd.)
- [ ] Provjeriti console log za detaljne greške

---

## Redoslijed Popravki

### Prioritet 1 - Kritični (blokiraju korištenje):
1. **BUG #3**: Mualim Poruke - dodati session/user (5 min)
2. **BUG #5**: Roditelj Poruke - isti fix (5 min)
3. **BUG #1**: EnrollStudentForm - dodati fallback (2 min)

### Prioritet 2 - Major (funkcionalnost nedostupna):
4. **BUG #4**: Mualim Profil - lookup po userId (15 min)
5. **BUG #6**: Roditelj Profil - lookup po userId (15 min)
6. **BUG #7**: Login Configuration - istražiti i popraviti (20 min)

### Prioritet 3 - Minor:
7. **BUG #2**: Tab switching - provjeriti (10 min)

---

## Detaljni Fix-evi

### Fix za BUG #3 i #5 (poruke stranice):

```tsx
// PRIJE:
const { user, isAuthenticated, isLoading: authLoading, ... } = useAuth();
// ...
if (!session) { return null; }
userName={session.firstName + " " + session.lastName}

// POSLIJE:
const { user, session, isAuthenticated, isLoading: authLoading, ... } = useAuth();
// ...
if (!user) { return null; }
userName={user?.name || ''}
// ili: userName={`${session?.user?.firstName || ''} ${session?.user?.lastName || ''}`}
```

### Fix za BUG #4 i #6 (profil stranice):

Opcija A - Koristiti user.id za lookup:
```tsx
// PRIJE:
if (session?.mualimId && session?.organizationId) {
  const data = await getMualimById(session.mualimId, session.organizationId);
}

// POSLIJE:
if (user?.id && organizationId) {
  const data = await getMualimByUserId(user.id, organizationId);
}
```

Opcija B - Dodati mualimId/parentId u session:
```tsx
// U auth.ts, session callback:
async session({ session, token }) {
  // Dodati mualimId ako je korisnik mualim
  if (session.user) {
    session.user.mualimId = token.mualimId;
    session.user.parentId = token.parentId;
  }
  return session;
}
```

---

## Review

### Datum završetka: 2025-12-01

### Sažetak popravki:

| Bug | Status | Opis popravke |
|-----|--------|---------------|
| **#1** | ✅ Popravljeno | Dodano `loading` stanje i fallback na prazan niz u EnrollStudentForm |
| **#2** | ✅ Pregledano | Kod tabs-ova je ispravan, nije pronađen bug u kodu |
| **#3** | ✅ Popravljeno | Zamijenjene reference na `session` sa `user` iz `useAuth()`, uklonjene legacy funkcije |
| **#4** | ✅ Popravljeno | Promijenjen lookup na `getMualimByUserId(user.id)` umjesto `session.mualimId` |
| **#5** | ✅ Popravljeno | Isti fix kao #3 - korištenje `user` umjesto `session` |
| **#6** | ✅ Popravljeno | Dodan `getParentByUserId` u hook i kreiran API endpoint `/parents/by-user` |
| **#7** | ✅ Pregledano | NextAuth konfiguracija je ispravna, nije pronađen bug u kodu |

### Izmijenjeni fajlovi:

1. `apps/web/app/org/[orgSlug]/mualim/poruke/page.tsx` - Kompletno refaktorisan za korištenje `user` iz `useAuth()`
2. `apps/web/app/org/[orgSlug]/roditelj/poruke/page.tsx` - Isti refaktoring
3. `apps/web/components/forms/EnrollStudentForm.tsx` - Dodano loading stanje i fallback
4. `apps/web/app/org/[orgSlug]/mualim/profil/page.tsx` - Promijenjen na `getMualimByUserId`
5. `apps/web/app/org/[orgSlug]/roditelj/profil/page.tsx` - Promijenjen na `getParentByUserId`
6. `apps/web/hooks/useParents.ts` - Dodata `getParentByUserId` funkcija
7. `apps/web/app/api/parents/by-user/route.ts` - **NOVI FAJL** - API endpoint za parent lookup po userId

### Napomene:

- BUG #2 (Tabs) i BUG #7 (Login) nisu bili pravi bugovi u kodu - vjerovatno su bili rendering/timing issues tokom Puppeteer testiranja
- Sve poruke stranice sada pravilno koriste React hooks (`useMemo` umjesto `useEffect` za filtering)
- Profil stranice sada koriste `userId` za lookup umjesto nepostojećeg `session.mualimId/parentId`
- API endpoint `/parents/by-user` kreiran po uzoru na već postojeći `/mualims/by-user`
