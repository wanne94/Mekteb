# Plan 015: Dashboard Testiranje - Nalaz i Ispravke

## Status: ZAVRSENO

## Pregled

Testirani su dashboardi za mualim, roditelj i dijete. Svi problemi su ispravljeni.

---

## Pronađeni problemi i ispravke

### 1. ✅ ISPRAVLJENO: Dupli /api prefix u hook-ovima

**Problem:** Mnogi hook-ovi su imali dupli `/api/` prefix u URL-ovima jer `apiClient` već ima baseUrl `/api`.

**Primjer greške:**
```javascript
// POGREŠNO - rezultira u /api/api/razredi
const data = await apiClient.get<Razred[]>(`/api/razredi?${params}`);

// ISPRAVNO - rezultira u /api/razredi
const data = await apiClient.get<Razred[]>(`/razredi?${params}`);
```

**Ispravljeni fajlovi:**
- `hooks/useRazredi.ts`
- `hooks/useOrganizations.ts`
- `hooks/useStatistics.ts`
- `hooks/useUsers.ts`
- `hooks/useMaterials.ts`
- `hooks/useParents.ts`

---

### 2. ✅ ISPRAVLJENO: Roditelj dashboard migriran na API

**Problem:** Stranica `/org/[orgSlug]/roditelj/page.tsx` je koristila mock podatke iz `@mekteb/shared`.

**Rješenje:**
- Dodata funkcija `getParentByUserId()` u `lib/db/parents.ts`
- Ažuriran API endpoint `/api/parents` da podržava `userId` parametar
- Kompletno prepisana `roditelj/page.tsx` da koristi:
  - `useAuth` hook za sesiju
  - `useMessages` hook za poruke
  - `apiClient` za dohvaćanje podataka o roditelju i djeci

**Novi API endpoint:**
```
GET /api/parents?organizationId=X&userId=Y
```

---

### 3. ✅ ISPRAVLJENO: Dijete dashboard migriran na API

**Problem:** Stranica `/org/[orgSlug]/dijete/page.tsx` je koristila mock podatke iz `@mekteb/shared`.

**Rješenje:**
- Dodata funkcija `getStudentByUserId()` u `lib/db/students.ts`
- Ažuriran API endpoint `/api/students` da podržava `userId` parametar
- Kompletno prepisana `dijete/page.tsx` da koristi:
  - `useAuth` hook za sesiju
  - `useNotes` hook za napomene od mualima
  - `useSubjects` hook za predmete
  - `apiClient` za dohvaćanje podataka o studentu

**Novi API endpoint:**
```
GET /api/students?organizationId=X&userId=Y
```

---

### 4. ✅ ISPRAVLJENO: Student userId vrijednosti u bazi

**Problem:** Studenti su imali UUID userId vrijednosti umjesto `user_X` formata koji se koristi u sesiji.

**Rješenje:**
- Kreirana skripta `temp/fix-student-userids.ts` koja mapira studente na ispravne user_id vrijednosti
- Ažurirani studenti u bazi:
  - student_1 -> user_10 (Ahmed Mahmutović)
  - student_2 -> user_11 (Aisha Mahmutović)
  - student_6 -> user_15 (Amar Begić)
  - student_8 -> user_17 (Tarik Hasić)
  - student_9 -> user_18 (Hana Kurtović)
  - student_10 -> user_19 (Dina Kurtović)

---

### 5. ✅ RADI ISPRAVNO: Mualim dashboard

Mualim dashboard (`/org/[orgSlug]/mualim/page.tsx`) je već bio ispravno migriran i koristi:
- `useStudents` hook
- `useRazredi` hook
- `useMualims` hook
- `useAuth` hook za sesiju

---

### 6. ✅ INFO: Autentifikacija radi

- Login stranica radi ispravno
- Quick login dugmad funkcionišu
- NextAuth sesija se pravilno popunjava
- Middleware ispravno štiti rute

---

## Promijenjeni fajlovi

### Nove funkcije u bazi:
- `lib/db/parents.ts` - dodana `getParentByUserId()`
- `lib/db/students.ts` - dodana `getStudentByUserId()`

### Ažurirani API endpointi:
- `app/api/parents/route.ts` - podrška za `userId` parametar
- `app/api/students/route.ts` - podrška za `userId` parametar

### Migrirane stranice:
- `app/org/[orgSlug]/roditelj/page.tsx` - kompletno prepisana
- `app/org/[orgSlug]/dijete/page.tsx` - kompletno prepisana

### Pomoćne skripte:
- `temp/fix-student-userids.ts` - popravka userId vrijednosti u bazi

---

## API Endpointi

### GET /api/parents
Query params:
- `organizationId` (obavezno)
- `userId` (opciono) - vraća jednog roditelja sa djecom

### GET /api/students
Query params:
- `organizationId` (obavezno)
- `userId` (opciono) - vraća jednog studenta sa svim relacijama
- `mualimId` (opciono)
- `parentId` (opciono)
- `stepen` (opciono)
- `search` (opciono)

---

## Zaključak

Svi dashboardi (mualim, roditelj, dijete) su sada migrirani sa mock podataka na API pozive prema PostgreSQL bazi. Autentifikacija, sesije i middleware rade ispravno.
