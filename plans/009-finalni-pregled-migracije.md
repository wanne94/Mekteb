# Plan 009: Finalni Pregled Migracije - Šta još treba da se uradi

## Status: ČEKA ODOBRENJE
**Kreiran:** 2025-11-14
**Autor:** Claude Assistant

---

## PREGLED TRENUTNE SITUACIJE

### ✅ ŠTA JE ZAVRŠENO:

#### 1. Database & Seeding
- ✅ PostgreSQL baza sa 13 tabela (schema.prisma)
- ✅ Seed script (`prisma/seed.ts`) sa testnim podacima:
  - 3 organizacije
  - 45 korisnika (user_accounts)
  - 5 mualima, 18 roditelja, 30 učenika
  - 5 razreda
  - 7 predmeta sa lekcijama
  - 13 napomena
  - 10 završenih predmeta (completions)

#### 2. API Endpoints (Implementirani)
- ✅ `/api/auth/*` - NextAuth.js (Credentials provider)
- ✅ `/api/students/*` - CRUD operacije za učenike
- ✅ `/api/mualims/*` - CRUD operacije za mualime
- ✅ `/api/parents/*` - CRUD operacije za roditelje
- ✅ `/api/razredi/*` - CRUD operacije za razrede
- ✅ `/api/organizations/*` - CRUD operacije za organizacije
- ✅ `/api/messages/*` - GET, POST, DELETE, read
- ✅ `/api/notes/*` - GET, POST, PUT, DELETE
- ✅ `/api/subjects/*` - GET, POST
- ✅ `/api/completions/*` - GET, POST

#### 3. Database Functions (lib/db/)
- ✅ `lib/db/students.ts` - Sve funkcije implementirane
- ✅ `lib/db/mualims.ts` - Sve funkcije implementirane
- ✅ `lib/db/parents.ts` - Sve funkcije implementirane
- ✅ `lib/db/razredi.ts` - Sve funkcije implementirane
- ✅ `lib/db/organizations.ts` - Sve funkcije implementirane
- ✅ `lib/db/messages.ts` - Sve funkcije implementirane
- ✅ `lib/db/notes.ts` - Sve funkcije implementirane
- ✅ `lib/db/subjects.ts` - Sve funkcije implementirane

#### 4. Custom Hooks
- ✅ `hooks/useAuth.ts` - Autentifikacija sa NextAuth
- ✅ `hooks/useMessages.ts` - Upravljanje porukama
- ✅ `hooks/useNotes.ts` - Upravljanje napomenama
- ✅ `hooks/useSubjects.ts` - Upravljanje predmetima
- ✅ `hooks/useCompletions.ts` - Upravljanje završenim predmetima

#### 5. API Client
- ✅ `lib/api/client.ts` - Unified fetch wrapper

#### 6. Autentifikacija
- ✅ Login page migrirana na NextAuth.js
- ✅ SessionProvider dodat u root layout
- ✅ Middleware za zaštitu ruta
- ✅ Test kredencijali: haris.softic@mekteb.ba / password123

---

## ❌ ŠTA JOŠ TREBA DA SE URADI

### FAZA 1: MIGRACIJA KOMPONENTI KOJE KORISTE MOCK PODATKE (PRIORITET: KRITIČNO)

Pronađeno **21 fajlova** koji još uvijek koriste `@mekteb/shared` mock podatke:

#### 1.1 Mualim Dashboard Komponente
**Lokacija:** `/apps/web/components/dashboard/mualim/`

1. **MessagesTab.tsx** (KRITIČNO)
   - Mock funkcije:
     - `getMessagesForMualim()` → Zamijeniti sa `useMessages` hook
     - `getSentMessagesByMualim()` → Zamijeniti sa `useMessages` hook
     - `getParentById()` → Zamijeniti sa API pozivom `/api/parents/[id]`
     - `getStudentById()` → Zamijeniti sa API pozivom `/api/students/[id]`
     - `markMessageAsRead()` → Već ima API endpoint
     - `addNewMessage()` → Već ima API endpoint
   - Potrebne promjene:
     - Koristiti `useMessages` hook za fetch poruka
     - Kreirati `useUser` hook za fetch korisnika (parent/student)
     - Ažurirati tipove (mualimId: number → mualimId: string)

2. **SubjectsTab.tsx** (VISOK)
   - Mock funkcije:
     - `Subject` type iz `@mekteb/shared`
     - `Student` type iz `@mekteb/shared`
     - Mock statistika (passedStudents, averageGrade)
   - Potrebne promjene:
     - Koristiti Prisma tipove umjesto @mekteb/shared
     - Kreirati API za statistiku predmeta
     - Implementirati `useSubjectStats` hook

3. **StudentsTab.tsx** (VISOK)
   - Koristi `Student` type iz `@mekteb/shared`
   - Potrebno ažurirati na Prisma tipove

4. **ClassesTab.tsx** (VISOK)
   - Koristi `Razred`, `Student` tipove
   - Potrebno ažurirati na Prisma tipove

5. **ClassStudentsTab.tsx** (SREDNJI)
   - Koristi `Student` type
   - Potrebno ažurirati na Prisma tipove

6. **ClassSubjectsTab.tsx** (SREDNJI)
   - Koristi `Subject` type
   - Potrebno ažurirati na Prisma tipove

7. **StudentCard.tsx** (SREDNJI)
   - Koristi `Student` type
   - Potrebno ažurirati na Prisma tipove

8. **LearningMaterialsTab.tsx** (NIZAK)
   - Koristi `LearningMaterial` type
   - Potrebno kreirati Materials API

9. **AddStudentsToClassDialog.tsx** (SREDNJI)
   - Koristi `Student` type
   - Potrebno ažurirati na Prisma tipove

#### 1.2 Forme
**Lokacija:** `/apps/web/components/forms/`

10. **CreateClassForm.tsx** (SREDNJI)
    - Koristi `Razred` type
    - Potrebno ažurirati na Prisma tipove

11. **EnrollStudentForm.tsx** (SREDNJI)
    - Koristi `Student` type
    - Potrebno ažurirati na Prisma tipove

12. **AddLearningMaterialForm.tsx** (NIZAK)
    - Koristi `LearningMaterial` type
    - Potrebno kreirati Materials API

#### 1.3 Dialozi
**Lokacija:** `/apps/web/components/dialogs/`

13. **AssignChildToParentDialog.tsx** (SREDNJI)
    - Koristi `Student`, `Parent` tipove
    - Potrebno ažurirati na Prisma tipove

#### 1.4 Main Pages
**Lokacija:** `/apps/web/app/org/[orgSlug]/`

14. **mualim/page.tsx** (KRITIČNO)
    - Mock funkcije:
      - `getStudentsByMualimId()` → API poziv `/api/students?mualimId=X`
      - `getClassesByMualimId()` → API poziv `/api/razredi?mualimId=X`
    - Potrebne promjene:
      - Kreirati `useStudents` hook
      - Kreirati `useRazredi` hook
      - Ažurirati komponente da primaju data iz hooks-a

15. **mualim/poruke/page.tsx** (VISOK)
    - Koristi mock Message funkcije
    - Potrebno koristiti `useMessages` hook

16. **roditelj/poruke/page.tsx** (VISOK)
    - Koristi mock Message funkcije
    - Potrebno koristiti `useMessages` hook

17. **moderator/roditeljstvo/page.tsx** (SREDNJI)
    - Koristi mock Parent/Student funkcije
    - Potrebno koristiti hooks

#### 1.5 Shared Komponente
**Lokacija:** `/apps/web/components/`

18. **shared/ProgressByStepen.tsx** (NIZAK)
    - Koristi tipove iz `@mekteb/shared`
    - Potrebno ažurirati na Prisma tipove

19. **shared/OrganizationCard.tsx** (NIZAK)
    - Koristi `Organization` type
    - Već postoji API, samo promijeniti tip

20. **sections/AboutSection.tsx** (NIZAK)
    - Koristi mock Organization podatke
    - Potrebno koristiti API

#### 1.6 Auth/Session
**Lokacija:** `/apps/web/lib/auth/`

21. **session.ts** (KRITIČNO)
    - Funkcija `getUserById()` još uvijek koristi mock
    - Potrebno zamijeniti sa API pozivom `/api/users/[id]` (treba kreirati)

---

### FAZA 2: NEDOSTAJUĆI API ENDPOINTS (PRIORITET: VISOK)

#### 2.1 Materials API (POTREBNO)
- [ ] Kreirati `/api/materials/route.ts` (GET, POST)
- [ ] Kreirati `/api/materials/[id]/route.ts` (GET, PUT, DELETE)
- [ ] Dodati filter po subject, stepen, type
- [ ] Kreirati `lib/db/materials.ts` funkcije

#### 2.2 Statistics API (POTREBNO)
- [ ] Kreirati `/api/stats/organization/[orgId]/route.ts`
- [ ] Kreirati `/api/stats/mualim/[mualimId]/route.ts`
- [ ] Kreirati `/api/stats/student/[studentId]/route.ts`
- [ ] Kreirati `lib/db/statistics.ts` funkcije

#### 2.3 Users API (POTREBNO ZA SESSION)
- [ ] Kreirati `/api/users/[id]/route.ts` (GET, PUT)
- [ ] Zamijeniti mock `getUserById()` u session.ts

---

### FAZA 3: NEDOSTAJUĆI HOOKS (PRIORITET: VISOK)

#### 3.1 Entity Hooks
- [ ] Kreirati `hooks/useStudents.ts`
- [ ] Kreirati `hooks/useMualims.ts`
- [ ] Kreirati `hooks/useParents.ts`
- [ ] Kreirati `hooks/useRazredi.ts`
- [ ] Kreirati `hooks/useOrganizations.ts`
- [ ] Kreirati `hooks/useUsers.ts`

#### 3.2 Feature Hooks
- [ ] Kreirati `hooks/useMaterials.ts`
- [ ] Kreirati `hooks/useStatistics.ts`

---

### FAZA 4: TYPE DEFINITIONS (PRIORITET: SREDNJI)

#### 4.1 Centralizovati Tipove
- [ ] Kreirati `types/prisma.ts` - Re-export Prisma tipova
- [ ] Kreirati `types/api.ts` - API request/response tipovi
- [ ] Ažurirati sve komponente da koriste ove tipove umjesto `@mekteb/shared`

---

### FAZA 5: TESTING & BUGFIXING (PRIORITET: KRITIČNO)

#### 5.1 End-to-End Testiranje
- [ ] Testirati login flow
- [ ] Testirati Mualim dashboard:
  - [ ] Classes tab - kreiranje, brisanje razreda
  - [ ] Students tab - dodavanje, uređivanje učenika
  - [ ] Messages tab - slanje, primanje, čitanje poruka
  - [ ] Subjects tab - pregled predmeta, statistika
- [ ] Testirati Roditelj dashboard:
  - [ ] Pregled djece
  - [ ] Slanje poruka mualimima
- [ ] Testirati Moderator dashboard:
  - [ ] Upravljanje korisnicima
  - [ ] Upravljanje razredima

#### 5.2 Poznati Problemi
1. **Messages Seeding** - Messages se ne seeduju zbog ID mapping problema
   - RJEŠENJE: Kreirati seed helper koji mapira user IDs

2. **Type Mismatches** - Integer IDs vs String UUIDs
   - TRENUTNO: `mualimId: number` u komponentama
   - TREBA: `mualimId: string` (UUID iz baze)
   - RJEŠENJE: Ažurirati sve komponente da koriste string IDs

3. **Missing Relationships** - Neke relacije možda nisu pravilno seedirane
   - RJEŠENJE: Testirati i dodati missing data u seed script

---

### FAZA 6: CLEANUP (PRIORITET: NIZAK)

#### 6.1 Ukloniti Mock Podatke
Samo kada je SVE ostalo završeno i testirano:
- [ ] Ukloniti `/packages/shared/src/data/` folder
- [ ] Zadržati samo `/packages/shared/src/types/` (za sada)
- [ ] Ažurirati `package.json` dependencies

#### 6.2 Documentation
- [ ] Dokumentovati API endpoints u README
- [ ] Dokumentovati hooks u README
- [ ] Kreirati developer guide

---

## PRIORITET IZVRŠAVANJA

### Nedelja 1: CORE FUNCTIONALITY
1. **Dan 1-2:** Faza 2 - Kreiranje nedostajućih API-ja (Materials, Stats, Users)
2. **Dan 3-4:** Faza 3 - Kreiranje nedostajućih hooks-a
3. **Dan 5:** Faza 4 - Type definitions centralizacija

### Nedelja 2: COMPONENT MIGRATION
4. **Dan 6-7:** Faza 1.1 - Migracija Mualim dashboard komponenti (prioritet: MessagesTab, SubjectsTab)
5. **Dan 8-9:** Faza 1.2-1.4 - Migracija formi, dialoga i main pages
6. **Dan 10:** Faza 1.5 - Migracija shared komponenti

### Nedelja 3: TESTING & CLEANUP
7. **Dan 11-13:** Faza 5 - Sveobuhvatno testiranje i bugfixing
8. **Dan 14:** Faza 6 - Cleanup i dokumentacija

---

## RIZICI & MITIGACIJE

### 🔴 RIZIK 1: Breaking Changes
**Problem:** Aplikacija neće raditi dok migracija nije završena
**MITIGACIJA:**
- Raditi na feature branch-u (`feature/database-migration`)
- Ne mergati u main dok sve ne radi
- Testirati svaku promjenu prije push-a

### 🟡 RIZIK 2: Type Conflicts
**Problem:** Integer IDs vs String UUIDs
**MITIGACIJA:**
- Kreirati helper funkcije za konverziju
- Ažurirati sve komponente odjednom
- Koristiti TypeScript strict mode

### 🟡 RIZIK 3: Data Integrity
**Problem:** Podaci možda nisu pravilno povezani u bazi
**MITIGACIJA:**
- Testirajte seed script prije migracije
- Kreirajte backup baze
- Dodajte validation u API endpoints

### 🟢 RIZIK 4: Performance
**Problem:** API pozivi mogu biti sporiji od mock podataka
**MITIGACIJA:**
- Implementirati caching
- Koristiti React Query za data fetching
- Optimizovati database queries

---

## METRIKE USPJEHA

### Kada je migracija završena?
✅ Sve komponente koriste API umjesto mock podataka
✅ Svi API endpoints vraćaju validne podatke
✅ Autentifikacija radi sa pravom bazom
✅ End-to-end testiranje prošlo uspješno
✅ Nema TypeScript error-a
✅ Aplikacija se build-uje bez grešaka
✅ Sve feature funkcionalnosti rade kao prije

---

## SAŽETAK - KOLIKO JOŠ TREBA?

### Preostalo rada:
- **21 komponenta** za migraciju
- **3 nova API modula** (Materials, Stats, Users)
- **8 novih hooks-a** (Students, Mualims, Parents, Razredi, Organizations, Users, Materials, Statistics)
- **Sveobuhvatno testiranje** svih dashboard-a
- **Bugfixing** Type mismatches (number → string IDs)

### Procijenjen vremenski okvir:
- **Optimistički:** 10-12 dana (full-time dev)
- **Realistički:** 14-18 dana (sa testiranjem i bugfixing)
- **Pesimistički:** 21+ dana (sa unočekavanim problemima)

---

## SLJEDEĆI KORACI

1. **PRVO:** Odobri ovaj plan
2. **ZATIM:** Počni sa Fazom 2 - Kreiranje nedostajućih API-ja
3. **PA:** Faza 3 - Kreiranje hooks-a
4. **NA KRAJU:** Migracija komponenti jedna po jedna

---

**KRAJ PLANA 009**
