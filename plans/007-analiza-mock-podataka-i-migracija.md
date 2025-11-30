# Plan 007: Analiza Mock Podataka i Migracija na PostgreSQL Bazu

## Status: U PRIPREMI
**Kreiran:** 2025-11-14  
**Autor:** Claude Assistant

---

## Sažetak

Detaljana analiza codebase-a sa identifikacijom svih komponenti koje koriste mock podatke iz `@mekteb/shared` paketa i preporuke za kompletnu migraciju na PostgreSQL bazu podataka.

---

## 1. TRENUTNA ARHITEKTURA

### 1.1 Baza Podataka (PostgreSQL)
**Lokacija:** `/apps/web/prisma/schema.prisma`

#### Postojeće Tabele:
1. **organizations** - Organizacije/Mekteb (multi-tenant)
2. **user_accounts** - Globalni korisnički nalozi
3. **organization_memberships** - Veza User <-> Organization (many-to-many)
4. **students** - Učenici/Djeca
5. **mualims** - Nastavnici/Mualimi
6. **parents** - Roditelji
7. **razredi** - Razredi/Klase
8. **razred_students** - Veza Razred <-> Student (many-to-many)
9. **subjects** - Predmeti (globalni)
10. **lessons** - Lekcije unutar predmeta
11. **subject_completions** - Završeni predmeti sa ocjenama
12. **student_notes** - Napomene o učenicima
13. **messages** - Poruke između korisnika

### 1.2 API Endpoints (Implementirani)
**Lokacija:** `/apps/web/app/api/`

#### Postojeći API-ji:
- `GET/POST /api/auth/login` - Autentifikacija
- `POST /api/auth/logout` - Odjava
- `GET /api/auth/session` - Trenutna sesija
- `GET /api/health` - Health check

#### API-ji za Entitete:
- **Organizations:**
  - `GET /api/organizations` - Lista svih organizacija
  - `POST /api/organizations` - Kreiranje organizacije
  - `GET /api/organizations/[orgId]` - Detalji organizacije
  - `PUT /api/organizations/[orgId]` - Ažuriranje organizacije

- **Students:**
  - `GET /api/students` - Lista učenika
  - `POST /api/students` - Kreiranje učenika
  - `GET /api/students/[id]` - Detalji učenika
  - `PUT /api/students/[id]` - Ažuriranje učenika
  - `DELETE /api/students/[id]` - Brisanje učenika
  - `PUT /api/students/[id]/progress` - Ažuriranje progresa

- **Mualims:**
  - `GET /api/mualims` - Lista mualima
  - `POST /api/mualims` - Kreiranje mualima
  - `GET /api/mualims/[id]` - Detalji mualima
  - `PUT /api/mualims/[id]` - Ažuriranje mualima
  - `DELETE /api/mualims/[id]` - Brisanje mualima

- **Parents:**
  - `GET /api/parents` - Lista roditelja
  - `POST /api/parents` - Kreiranje roditelja
  - `GET /api/parents/[id]` - Detalji roditelja
  - `PUT /api/parents/[id]` - Ažuriranje roditelja
  - `DELETE /api/parents/[id]` - Brisanje roditelja

- **Razredi:**
  - `GET /api/razredi` - Lista razreda
  - `POST /api/razredi` - Kreiranje razreda
  - `GET /api/razredi/[id]` - Detalji razreda
  - `PUT /api/razredi/[id]` - Ažuriranje razreda
  - `DELETE /api/razredi/[id]` - Brisanje razreda

### 1.3 Database Query Layer
**Lokacija:** `/apps/web/lib/db/`

#### Implementirane DB Funkcije:
- **students.ts** - CRUD operacije za učenike
- **mualims.ts** - CRUD operacije za mualime
- **parents.ts** - CRUD operacije za roditelje
- **razredi.ts** - CRUD operacije za razrede
- **subjects.ts** - CRUD operacije za predmete i completions
- **messages.ts** - CRUD operacije za poruke
- **notes.ts** - CRUD operacije za napomene
- **organizations.ts** - CRUD operacije za organizacije

---

## 2. MOCK PODATCI (@mekteb/shared)

### 2.1 Struktura Mock Podataka
**Lokacija:** `/packages/shared/src/data/`

#### Mock Data Fajlovi:
1. **students.ts** - 30 učenika (različiti stepeni, organizacije)
2. **mualims.ts** - Nastavnici
3. **parents.ts** - Roditelji
4. **admins.ts** - Administratori
5. **subjects.ts** - Predmeti sa lekcijama
6. **razredi.ts** - Razredi sa učenicima
7. **messages.ts** - 15+ poruka
8. **notes.ts** - Napomene o učenicima
9. **completions.ts** - Završeni predmeti
10. **sessions.ts** - Test sesije
11. **learningMaterials.ts** - Materijali za učenje
12. **stepenPlans.ts** - Planovi za stepene
13. **multitenancy/** - Organizations, users, memberships

### 2.2 Helper Funkcije (Mock)
**Lokacija:** `/packages/shared/src/data/helpers.ts`

Sve funkcije koje trenutno rade sa mock podacima:
- `getStudentById(id)` - Dohvati učenika
- `getStudentsByMualimId(mualimId)` - Učenici po mualimi
- `getMualimById(id)` - Dohvati mualima
- `getParentById(id)` - Dohvati roditelja
- `getClassesByMualimId(mualimId)` - Razredi po mualimi
- `getMessagesForMualim(mualimId)` - Poruke za mualima
- `getSentMessagesByMualim(mualimId)` - Poslane poruke
- `markMessageAsRead(id)` - Označi poruku kao pročitanu
- `addNewMessage(data)` - Dodaj novu poruku
- `getSubjectsByStepen(stepen)` - Predmeti po stepenu
- `getStudentNotes(studentId)` - Napomene za učenika
- i mnoge druge...

---

## 3. KOMPONENTE KOJE KORISTE MOCK PODATKE

### 3.1 Dashboard Komponente

#### Mualim Dashboard
**Lokacija:** `/apps/web/components/dashboard/mualim/`

1. **StudentsTab.tsx** ✅ KORISTI MOCK
   - Importuje: `Student, Razred` iz `@mekteb/shared`
   - Prima podatke kao props (dolaze iz parent komponente)
   - TREBA: Konvertovati da prima podatke iz API-ja

2. **ClassesTab.tsx** ✅ KORISTI MOCK
   - Importuje: `Razred, Student` iz `@mekteb/shared`
   - Prima podatke kao props
   - TREBA: API integracija

3. **MessagesTab.tsx** ✅ KORISTI MOCK
   - Importuje funkcije:
     - `getMessagesForMualim(mualimId)`
     - `getSentMessagesByMualim(mualimId)`
     - `getParentById(id)`
     - `getStudentById(id)`
     - `markMessageAsRead(id)`
     - `addNewMessage(data)`
   - TREBA: Kompletna zamjena sa API pozivima

4. **SubjectsTab.tsx** ✅ KORISTI MOCK
   - Importuje: `Subject, Student` iz `@mekteb/shared`
   - Hardkodirani SUBJECT_STEPEN_MAP
   - Mock statistika (Math.random())
   - TREBA: API za predmete i statistiku

5. **LearningMaterialsTab.tsx** ✅ KORISTI MOCK
   - Koristi mock materijale za učenje
   - TREBA: API za materijale

6. **ClassStudentsTab.tsx** - Provijeriti
7. **ClassSubjectsTab.tsx** - Provijeriti
8. **AddStudentsToClassDialog.tsx** - Provijeriti
9. **StudentCard.tsx** - Provijeriti

### 3.2 Page Komponente

#### Mualim Pages
**Lokacija:** `/apps/web/app/org/[orgSlug]/mualim/`

1. **page.tsx** ✅ KORISTI MOCK
   - Importuje:
     - `getStudentsByMualimId(mualimId)`
     - `getClassesByMualimId(mualimId)`
   - TREBA: Fetch iz API-ja

2. **profil/page.tsx** - Provijeriti
3. **profil/uredi/page.tsx** - Provijeriti
4. **ucenik/[id]/page.tsx** ✅ KORISTI MOCK
   - `getStudentById(id)`
   - TREBA: API poziv

5. **razred/[id]/page.tsx** ✅ KORISTI MOCK
6. **razred/[id]/oblast/[oblastNaziv]/page.tsx** ✅ KORISTI MOCK
7. **razred/[id]/oblast/[oblastNaziv]/predmet/[subjectId]/page.tsx** ✅ KORISTI MOCK
8. **stepen/[id]/page.tsx** ✅ KORISTI MOCK
9. **poruke/page.tsx** ✅ KORISTI MOCK

#### Roditelj Pages
**Lokacija:** `/apps/web/app/org/[orgSlug]/roditelj/`

1. **page.tsx** ✅ KORISTI MOCK
2. **profil/page.tsx** - Provijeriti
3. **dijete/[id]/page.tsx** ✅ KORISTI MOCK
4. **dijete/[id]/profil/page.tsx** ✅ KORISTI MOCK
5. **dijete/[id]/uredi/page.tsx** ✅ KORISTI MOCK
6. **poruke/page.tsx** ✅ KORISTI MOCK
7. **poruka/nova/page.tsx** ✅ KORISTI MOCK

#### Moderator Pages
**Lokacija:** `/apps/web/app/org/[orgSlug]/moderator/`

1. **page.tsx** ✅ KORISTI MOCK
2. **profil/page.tsx** - Provijeriti
3. **predmeti/page.tsx** ✅ KORISTI MOCK
4. **razredi/page.tsx** ✅ KORISTI MOCK
5. **razredi/[id]/page.tsx** ✅ KORISTI MOCK
6. **roditeljstvo/page.tsx** ✅ KORISTI MOCK
7. **stepen/[id]/page.tsx** ✅ KORISTI MOCK
8. **korisnik/mualim/[id]/page.tsx** ✅ KORISTI MOCK
9. **korisnik/roditelj/[id]/page.tsx** ✅ KORISTI MOCK
10. **korisnik/ucenik/[id]/page.tsx** ✅ KORISTI MOCK

#### Dijete Pages
**Lokacija:** `/apps/web/app/org/[orgSlug]/dijete/`

1. **page.tsx** ✅ KORISTI MOCK
2. **profil/page.tsx** ✅ KORISTI MOCK
3. **profil/uredi/page.tsx** ✅ KORISTI MOCK
4. **mualim/[id]/page.tsx** ✅ KORISTI MOCK

#### Login & Public Pages
1. **login/page.tsx** ✅ KORISTI MOCK
   - Login autentifikacija preko mock podataka
   - TREBA: API autentifikacija

2. **page.tsx** (homepage) ✅ KORISTI MOCK
   - Lista organizacija
   - TREBA: API za organizacije

### 3.3 Forms Komponente
**Lokacija:** `/apps/web/components/forms/`

1. **CreateClassForm.tsx** - Provijeriti
2. **EnrollStudentForm.tsx** - Provijeriti
3. **AddLearningMaterialForm.tsx** - Provijeriti
4. **profile/Edit*.tsx** - Provijeriti sve profile forme

### 3.4 Shared Komponente
**Lokacija:** `/apps/web/components/`

1. **shared/ProgressByStepen.tsx** - Provijeriti
2. **shared/OrganizationCard.tsx** - Provijeriti
3. **profile-views/ViewStudentProfile.tsx** - Provijeriti
4. **profile-views/ViewMualimProfile.tsx** - Provijeriti
5. **profile-views/ViewParentProfile.tsx** - Provijeriti
6. **dialogs/AssignChildToParentDialog.tsx** - Provijeriti

---

## 4. AUTENTIFIKACIJA

### 4.1 Trenutno Stanje
**Lokacija:** `/apps/web/lib/auth/session.ts`

- Koristi cookie-based sesije
- Funkcije: `getCurrentSession()`, `createSession()`, `logout()`
- ✅ KORISTI MOCK: `getUserById()` iz `@mekteb/shared`

### 4.2 Login Flow
**Lokacija:** `/apps/web/app/login/page.tsx`

- Koristi mock podatke za autentifikaciju
- ✅ TREBA: API `/api/auth/login` poziv

---

## 5. ŠTA NEDOSTAJE U BAZI/API-JU

### 5.1 Nedostajući API Endpoints

1. **Messages API** - NEMA
   - `GET /api/messages` - Lista poruka
   - `POST /api/messages` - Kreiranje poruke
   - `GET /api/messages/[id]` - Detalji poruke
   - `PUT /api/messages/[id]/read` - Označi kao pročitano
   - `DELETE /api/messages/[id]` - Brisanje poruke

2. **Notes API** - NEMA
   - `GET /api/notes` - Lista napomena
   - `POST /api/notes` - Kreiranje napomene
   - `GET /api/notes/[id]` - Detalji napomene
   - `PUT /api/notes/[id]` - Ažuriranje napomene
   - `DELETE /api/notes/[id]` - Brisanje napomene

3. **Subjects API** - NEMA
   - `GET /api/subjects` - Lista predmeta
   - `POST /api/subjects` - Kreiranje predmeta
   - `GET /api/subjects/[id]` - Detalji predmeta
   - `PUT /api/subjects/[id]` - Ažuriranje predmeta

4. **Subject Completions API** - NEMA
   - `GET /api/completions` - Lista završenih predmeta
   - `POST /api/completions` - Dodaj completion
   - `GET /api/completions/student/[studentId]` - Completions za učenika

5. **Learning Materials API** - NEMA
   - `GET /api/materials` - Lista materijala
   - `POST /api/materials` - Kreiranje materijala
   - `GET /api/materials/[id]` - Detalji materijala

6. **Razred-Student Relationship API** - DJELIMIČNO
   - `POST /api/razredi/[id]/students` - Dodaj učenika u razred
   - `DELETE /api/razredi/[id]/students/[studentId]` - Ukloni učenika

7. **Statistics/Analytics API** - NEMA
   - `GET /api/stats/organization/[orgId]` - Statistika organizacije
   - `GET /api/stats/mualim/[mualimId]` - Statistika mualima
   - `GET /api/stats/student/[studentId]` - Statistika učenika

### 5.2 Nedostajuće Tabele u Bazi

Baza ima sve potrebne tabele! ✅

Ali nedostaju:
1. **learning_materials** tabela - za materijale za učenje
2. **class_sessions** tabela - za čas/sesije (vidi plan 001)
3. **attendance** tabela - za prisustvo na časovima

---

## 6. PRIORITIZACIJA MIGRACIJE

### Faza 1: KRITIČNI ENDPOINTS (Autentifikacija i Core)
**Prioritet: VISOK**

1. ✅ Login API (`/api/auth/login`) - DJELIMIČNO IMPLEMENTIRAN
2. Messages API - PRVO IMPLEMENTIRATI
3. Notes API
4. Subject Completions API

### Faza 2: ENTITETI (Već postoje, ali treba integracija)
**Prioritet: SREDNJI**

1. Students API - ✅ POSTOJI - Treba frontend integracija
2. Mualims API - ✅ POSTOJI - Treba frontend integracija
3. Parents API - ✅ POSTOJI - Treba frontend integracija
4. Razredi API - ✅ POSTOJI - Treba frontend integracija
5. Organizations API - ✅ POSTOJI - Treba frontend integracija

### Faza 3: DODATNE FUNKCIONALNOSTI
**Prioritet: NIZAK**

1. Learning Materials API
2. Statistics/Analytics API
3. Class Sessions API (vidi plan 001)

---

## 7. PLAN AKCIJE - KORAK PO KORAK

### KORAK 1: Kreiranje Nedostajućih API-ja

#### 1.1 Messages API
```
Fajlovi za kreiranje:
- /apps/web/app/api/messages/route.ts
- /apps/web/app/api/messages/[id]/route.ts
- /apps/web/app/api/messages/[id]/read/route.ts
```

#### 1.2 Notes API
```
Fajlovi za kreiranje:
- /apps/web/app/api/notes/route.ts
- /apps/web/app/api/notes/[id]/route.ts
```

#### 1.3 Subjects API
```
Fajlovi za kreiranje:
- /apps/web/app/api/subjects/route.ts
- /apps/web/app/api/subjects/[id]/route.ts
```

#### 1.4 Completions API
```
Fajlovi za kreiranje:
- /apps/web/app/api/completions/route.ts
- /apps/web/app/api/completions/student/[studentId]/route.ts
```

### KORAK 2: Kreiranje Custom Hooks za API Pozive

```
Fajlovi za kreiranje:
- /apps/web/hooks/useStudents.ts
- /apps/web/hooks/useMualims.ts
- /apps/web/hooks/useParents.ts
- /apps/web/hooks/useRazredi.ts
- /apps/web/hooks/useMessages.ts
- /apps/web/hooks/useNotes.ts
- /apps/web/hooks/useSubjects.ts
- /apps/web/hooks/useCompletions.ts
```

### KORAK 3: Migracija Komponenti - Prioritet

#### 3.1 Prvo: Autentifikacija
- [ ] Migrirati `/app/login/page.tsx` na API login
- [ ] Ažurirati `lib/auth/session.ts` da koristi API umjesto mock

#### 3.2 Drugo: Messages Sistem
- [ ] Kreirati Messages API
- [ ] Kreirati `useMessages` hook
- [ ] Migrirati `MessagesTab.tsx`
- [ ] Migrirati sve stranice sa porukama

#### 3.3 Treće: Mualim Dashboard
- [ ] Kreirati `useStudents`, `useMualims`, `useRazredi` hooks
- [ ] Migrirati `page.tsx` (glavni mualim dashboard)
- [ ] Migrirati `ClassesTab.tsx`
- [ ] Migrirati `StudentsTab.tsx`
- [ ] Migrirati `SubjectsTab.tsx`

#### 3.4 Četvrto: Moderator Dashboard
- [ ] Migrirati sve moderator stranice
- [ ] Statistika i analytics

#### 3.5 Peto: Roditelj i Dijete Dashboards
- [ ] Migrirati sve roditelj stranice
- [ ] Migrirati sve dijete stranice

### KORAK 4: Uklanjanje Mock Podataka

Nakon kompletne migracije:
- [ ] Ukloniti `/packages/shared/src/data/*` fajlove
- [ ] Zadržati samo tipove u `/packages/shared/src/types/*`
- [ ] Ažurirati sve importove

---

## 8. PREPORUKE

### 8.1 API Client Layer
Kreirati unified API client za konzistentnost:

```typescript
// /apps/web/lib/api/client.ts
export class ApiClient {
  async get(url: string) { ... }
  async post(url: string, data: any) { ... }
  async put(url: string, data: any) { ... }
  async delete(url: string) { ... }
}
```

### 8.2 React Query / SWR
Razmotriti korištenje React Query ili SWR za:
- Caching
- Automatic refetching
- Optimistic updates
- Better loading/error states

### 8.3 Type Safety
Koristiti Prisma tipove kao source of truth:

```typescript
import type { Student, Mualim } from '@/lib/generated/prisma'
```

Umjesto:
```typescript
import type { Student, Mualim } from '@mekteb/shared'
```

### 8.4 Error Handling
Implementirati unified error handling:
- API errors
- Validation errors
- Network errors

### 8.5 Loading States
Standardizovati loading states kroz cijelu aplikaciju.

---

## 9. RIZICI I IZAZOVI

1. **Breaking Changes** - Migracija će pokidati postojeću funkcionalnost
   - RJEŠENJE: Raditi po fazama, testirati svaku fazu

2. **Data Format Mismatch** - Mock podaci mogu imati drugačiji format od baze
   - RJEŠENJE: Kreirati mapere između formata

3. **Authentication Flow** - Mijenjanje autentifikacije može lockati sistem
   - RJEŠENJE: Prvo testirati na dev okruženju, imati fallback

4. **Performance** - API pozivi mogu biti sporiji od mock podataka
   - RJEŠENJE: Implementirati caching, optimizovati upite

5. **Missing Data** - Baza može biti prazna nakon migracije
   - RJEŠENJE: Kreirati seed script sa testnim podacima

---

## 10. TESTIRANJE

### 10.1 Test Strategija
1. Unit testovi za API endpoints
2. Integration testovi za database queries
3. E2E testovi za kritične flowove
4. Manual testing svih UI komponenti

### 10.2 Test Data
Kreirati seed script:
```bash
npm run db:seed
```

---

## 11. FINALNA PREPORUKA

**Predloženi pristup:**

1. **Najpre:** Implementiraj nedostajuće API-je (Messages, Notes, Subjects, Completions)
2. **Zatim:** Kreiraj custom hooks za sve API pozive
3. **Postepeno:** Migrirati komponente jednu po jednu, počevši od autentifikacije
4. **Testiraj:** Nakon svake faze
5. **Deploy:** Kada je sve testirano i radi

**Procijenjen vremenski okvir:**
- Faza 1 (API-ji): 3-5 dana
- Faza 2 (Hooks): 2-3 dana
- Faza 3 (Migracija komponenti): 5-7 dana
- Faza 4 (Testiranje): 2-3 dana
- **UKUPNO: 12-18 dana**

---

## REVIEW SEKCIJA

### Šta je Analizirano:
✅ Prisma schema - sve tabele
✅ Postojeći API endpoints
✅ Database query layer
✅ Mock podatci struktura
✅ Sve komponente koje koriste mock podatke
✅ Autentifikacija flow
✅ Identifikovani svi fajlovi za migraciju

### Ključni Nalazi:
1. **Baza je DOBRO DIZAJNIRANA** - ima sve što treba
2. **API Layer JE DJELIMIČNO IMPLEMENTIRAN** - nedostaju Messages, Notes, Subjects
3. **30+ KOMPONENTI KORISTI MOCK PODATKE** - svi dashboardovi
4. **Authentication JE MOCK** - prioritet za migraciju
5. **Shared Package** - trenutno sadrži sve mock podatke i helper funkcije

### Preporuke:
1. Implementirati nedostajuće API-je PRVO
2. Kreirati unified hooks za API pozive
3. Migrirati postepeno po fazama
4. Koristiti React Query za state management
5. Testirati svaku fazu prije prelaska na sljedeću

---

**Kraj analize - Plan 007**
