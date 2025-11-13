# Plan 006: Kompletna Migracija Mock Podataka na Databazu

**Datum kreiranja**: 2025-11-09
**Status**: U toku
**Prioritet**: KRITIČNO

---

## Cilj
Ukloniti sve mock podatke iz aplikacije i implementirati potpuno funkcionalnu aplikaciju sa pravom PostgreSQL databazom i API endpoints-ima.

---

## Trenutna Situacija

### Mock Data Inventar (18 fajlova, ~1,500+ mock zapisa):
- `organizations.ts` - 3 organizacije
- `multitenancy/users.ts` - 45 user accounts
- `multitenancy/memberships.ts` - 44 membership odnosa
- `students.ts` - 30 učenika sa complex progress objektima
- `mualims.ts` - 5 učitelja
- `parents.ts` - 20+ roditelja
- `razredi.ts` - 5 razreda
- `subjects.ts` - Predmeti za sve stepene
- `messages.ts` - Poruke između korisnika
- `notes.ts` - Napomene o učenicima
- `completions.ts` - Tracking završenih predmeta
- `sessions.ts` - Class sessions (nova funkcionalnost)
- `helpers.ts` - **1,545 linija** helper funkcija
- Ostali fajlovi

### Prisma Setup Status:
- ✅ Schema definisana (11 modela)
- ✅ Migrations konfigurisane
- ⚠️ Seed script DJELIMIČNO implementiran (samo org + users)
- ❌ API endpoints samo za Organizations
- ❌ Database layer functions većinom skeleton

---

## FAZA 1: Priprema i Setup Databaze

### 1.1 Provjeriti Database Konekciju
- [x] Kreirati plan fajl
- [ ] Testirati PostgreSQL konekciju
- [ ] Provjeriti da li dev server radi
- [ ] Testirati Prisma client

### 1.2 Backup i Branching
- [ ] Kreirati novi git branch: `feature/database-migration`
- [ ] Commit trenutno stanje
- [ ] Push branch na remote

### 1.3 Review Prisma Schema
- [ ] Provjeriti sve modele
- [ ] Validirati relacije
- [ ] Provjeriti indekse i constraints

---

## FAZA 2: Kompletirati Prisma Seed Script

### 2.1 Seed Students (30 učenika)
- [ ] Kreirati helper funkciju `seedStudents()`
- [ ] Generisati progress objekte za sve stepene:
  - Stepen 1: 23 boolean fields
  - Stepen 2: 28 boolean fields (Arabic letters)
  - Stepen 3: 50 boolean fields (Quran pages)
  - Stepen 4: 14 boolean fields (Tajweed rules)
- [ ] Dodati badge podatke
- [ ] Povezati sa organizacijama

### 2.2 Seed Mualims (5 učitelja)
- [ ] Kreirati helper funkciju `seedMualims()`
- [ ] Kreirati sve mualims iz mock data
- [ ] Povezati sa UserAccounts
- [ ] Povezati sa Memberships

### 2.3 Seed Parents (20+ roditelja)
- [ ] Kreirati helper funkciju `seedParents()`
- [ ] Kreirati parent zapise
- [ ] Povezati sa studentima (djeca)
- [ ] Povezati sa UserAccounts

### 2.4 Seed Razredi (5 razreda)
- [ ] Kreirati helper funkciju `seedRazredi()`
- [ ] Kreirati razrede po stepenima
- [ ] Dodijeliti mualime razredima
- [ ] Kreirati RazredStudent relacije (many-to-many)

### 2.5 Seed Subjects
- [ ] Kreirati helper funkciju `seedSubjects()`
- [ ] Dodati predmete za sve stepene
- [ ] Dodati lessons za svaki predmet
- [ ] Povezati sa oblastima

### 2.6 Seed Messages i Notes
- [ ] Kreirati helper funkciju `seedMessages()`
- [ ] Kreirati helper funkciju `seedNotes()`
- [ ] Generisati testne poruke
- [ ] Generisati testne napomene

### 2.7 Pokrenuti Seed
- [ ] Reset databaze: `npx prisma migrate reset`
- [ ] Seed databazu: `npx prisma db seed`
- [ ] Validirati podatke kroz Prisma Studio

---

## FAZA 3: Kreirati API Endpoints

### 3.1 Student API (`/api/students`)
- [ ] `GET /api/students` - Get all students (sa paginacijom)
- [ ] `GET /api/students/[id]` - Get pojedinačnog studenta
- [ ] `POST /api/students` - Create new student
- [ ] `PUT /api/students/[id]` - Update student
- [ ] `DELETE /api/students/[id]` - Delete student
- [ ] `PATCH /api/students/[id]/progress` - Update progress
- [ ] `GET /api/students/by-stepen/[stepen]` - Filter by level

### 3.2 Mualim API (`/api/mualims`)
- [ ] `GET /api/mualims` - Get all teachers
- [ ] `GET /api/mualims/[id]` - Get single teacher
- [ ] `POST /api/mualims` - Create new teacher
- [ ] `PUT /api/mualims/[id]` - Update teacher
- [ ] `DELETE /api/mualims/[id]` - Delete teacher
- [ ] `GET /api/mualims/[id]/students` - Get teacher's students
- [ ] `POST /api/mualims/[id]/assign-razred` - Assign class

### 3.3 Parent API (`/api/parents`)
- [ ] `GET /api/parents` - Get all parents
- [ ] `GET /api/parents/[id]` - Get single parent
- [ ] `POST /api/parents` - Create new parent
- [ ] `PUT /api/parents/[id]` - Update parent
- [ ] `DELETE /api/parents/[id]` - Delete parent
- [ ] `GET /api/parents/[id]/children` - Get parent's children

### 3.4 Razred API (`/api/razredi`)
- [ ] `GET /api/razredi` - Get all classes
- [ ] `GET /api/razredi/[id]` - Get single class
- [ ] `POST /api/razredi` - Create new class
- [ ] `PUT /api/razredi/[id]` - Update class
- [ ] `DELETE /api/razredi/[id]` - Delete class
- [ ] `POST /api/razredi/[id]/enroll` - Enroll student
- [ ] `DELETE /api/razredi/[id]/unenroll` - Remove student
- [ ] `GET /api/razredi/[id]/students` - Get class students

### 3.5 Authentication API (`/api/auth`)
- [ ] `POST /api/auth/login` - Login sa bcrypt
- [ ] `POST /api/auth/logout` - Logout
- [ ] `GET /api/auth/session` - Get current session
- [ ] `POST /api/auth/register` - Register new user
- [ ] Implementirati bcrypt za password hashing
- [ ] Implementirati session management (next-auth ili custom)

### 3.6 Subject API (`/api/subjects`)
- [ ] `GET /api/subjects` - Get all subjects
- [ ] `GET /api/subjects/by-stepen/[stepen]` - Filter by level
- [ ] `POST /api/subjects/[id]/complete` - Mark subject complete

### 3.7 Messages API (`/api/messages`)
- [ ] `GET /api/messages` - Get user messages
- [ ] `POST /api/messages` - Send message
- [ ] `GET /api/messages/[id]` - Get single message
- [ ] `PATCH /api/messages/[id]/read` - Mark as read

### 3.8 Notes API (`/api/notes`)
- [ ] `GET /api/notes/student/[studentId]` - Get student notes
- [ ] `POST /api/notes` - Create note
- [ ] `PUT /api/notes/[id]` - Update note
- [ ] `DELETE /api/notes/[id]` - Delete note

---

## FAZA 4: Implementirati Database Layer

### 4.1 Students Database Layer (`lib/db/students.ts`)
- [ ] `getAllStudents(orgId, filters?)` - Get all sa filterima
- [ ] `getStudentById(id)` - Get pojedinačnog
- [ ] `getStudentsByStepen(stepen, orgId)` - Filter by level
- [ ] `getStudentsByMualimId(mualimId)` - Get by teacher
- [ ] `createStudent(data)` - Create new
- [ ] `updateStudent(id, data)` - Update
- [ ] `deleteStudent(id)` - Delete
- [ ] `updateStudentProgress(id, progress)` - Update progress
- [ ] Transakcije za complex operations

### 4.2 Mualims Database Layer (`lib/db/mualims.ts`)
- [ ] `getAllMualims(orgId)` - Get all teachers
- [ ] `getMualimById(id)` - Get single teacher
- [ ] `getMualimByUserId(userId)` - Get by user account
- [ ] `createMualim(data)` - Create new
- [ ] `updateMualim(id, data)` - Update
- [ ] `deleteMualim(id)` - Delete
- [ ] `getMualimStudents(id)` - Get teacher's students
- [ ] `assignMualimToRazred(mualimId, razredId)` - Assign class

### 4.3 Parents Database Layer (`lib/db/parents.ts`)
- [ ] `getAllParents(orgId)` - Get all parents
- [ ] `getParentById(id)` - Get single parent
- [ ] `getParentByUserId(userId)` - Get by user account
- [ ] `createParent(data)` - Create new
- [ ] `updateParent(id, data)` - Update
- [ ] `deleteParent(id)` - Delete
- [ ] `getParentChildren(id)` - Get children

### 4.4 Razredi Database Layer (`lib/db/razredi.ts`)
- [ ] `getAllRazredi(orgId)` - Get all classes
- [ ] `getRazredById(id)` - Get single class
- [ ] `getRazrediByStepen(stepen, orgId)` - Filter by level
- [ ] `createRazred(data)` - Create new
- [ ] `updateRazred(id, data)` - Update
- [ ] `deleteRazred(id)` - Delete
- [ ] `enrollStudent(razredId, studentId)` - Add student
- [ ] `unenrollStudent(razredId, studentId)` - Remove student
- [ ] `getRazredStudents(id)` - Get class students

### 4.5 Subjects Database Layer (`lib/db/subjects.ts`)
- [ ] `getAllSubjects(orgId)` - Get all
- [ ] `getSubjectsByStepen(stepen)` - Filter by level
- [ ] `getSubjectById(id)` - Get single
- [ ] `markSubjectComplete(studentId, subjectId, grade)` - Complete

### 4.6 Messages Database Layer (`lib/db/messages.ts`)
- [ ] `getUserMessages(userId, orgId)` - Get user messages
- [ ] `sendMessage(data)` - Send message
- [ ] `getMessage(id)` - Get single
- [ ] `markMessageRead(id)` - Mark as read

### 4.7 Notes Database Layer (`lib/db/notes.ts`)
- [ ] `getStudentNotes(studentId)` - Get student notes
- [ ] `createNote(data)` - Create
- [ ] `updateNote(id, data)` - Update
- [ ] `deleteNote(id)` - Delete

---

## FAZA 5: Migrirati Komponente na API Pozive

### 5.1 Authentication (`login/page.tsx`)
- [ ] Zamijeniti `authenticateUser()` sa API call
- [ ] Implementirati session management
- [ ] Update redirect logiku
- [ ] Error handling za login

### 5.2 Home Page (`page.tsx`)
- [ ] Zamijeniti `addNewStudent()` sa API call
- [ ] Update form submission handler
- [ ] Loading states
- [ ] Success/error feedback

### 5.3 Student Dashboard (`org/[orgSlug]/dijete/page.tsx`)
- [ ] Fetch student data sa API
- [ ] Fetch progress sa API
- [ ] Fetch subjects sa API
- [ ] Loading skeleton

### 5.4 Moderator Pages
- [ ] `moderator/page.tsx` - Dashboard sa API data
- [ ] `moderator/razredi/page.tsx` - List razredi
- [ ] `moderator/razredi/[id]/page.tsx` - Single razred
- [ ] `moderator/korisnik/ucenik/[id]/page.tsx` - Student management
- [ ] `moderator/korisnik/mualim/[id]/page.tsx` - Teacher management

### 5.5 Parent Pages
- [ ] `roditelj/page.tsx` - Parent dashboard
- [ ] `roditelj/dijete/[id]/page.tsx` - Child overview
- [ ] `roditelj/dijete/[id]/profil/page.tsx` - Child profile

### 5.6 Mualim Pages
- [ ] `mualim/razred/[id]/page.tsx` - Class management
- [ ] `mualim/razred/[id]/casovi/*` - Class sessions

---

## FAZA 6: Refaktorisati Helper Funkcije

### 6.1 Kreirati React Query Hooks
- [ ] `useStudent(id)` hook
- [ ] `useStudents(filters)` hook
- [ ] `useMualim(id)` hook
- [ ] `useRazred(id)` hook
- [ ] `useParent(id)` hook
- [ ] `useMessages(userId)` hook
- [ ] Setup QueryClient provider

### 6.2 Kreirati Mutation Hooks
- [ ] `useCreateStudent()` mutation
- [ ] `useUpdateStudent()` mutation
- [ ] `useUpdateProgress()` mutation
- [ ] `useEnrollStudent()` mutation
- [ ] Optimistic updates

### 6.3 Context Providers Update
- [ ] Update `ClassSessionContext` za API calls
- [ ] Kreirati `AuthContext` za session management
- [ ] Error boundary components

---

## FAZA 7: Testing i Validacija

### 7.1 API Testing
- [ ] Test Student endpoints (Postman/curl)
- [ ] Test Mualim endpoints
- [ ] Test Parent endpoints
- [ ] Test Razred endpoints
- [ ] Test Auth endpoints
- [ ] Test edge cases i error handling

### 7.2 Application Testing
- [ ] Test login flow
- [ ] Test student dashboard
- [ ] Test moderator features
- [ ] Test parent features
- [ ] Test mualim features
- [ ] Test multi-tenancy (razne organizacije)

### 7.3 Data Validation
- [ ] Provjeriti da su svi podaci migrirani
- [ ] Validirati relacije (parent-child, teacher-student)
- [ ] Validirati progress tracking
- [ ] Validirati permissions po rolama

### 7.4 Performance Testing
- [ ] Test sa 100+ students
- [ ] Test pagination
- [ ] Test query performance
- [ ] Optimizacija slow queries

---

## FAZA 8: Cleanup i Dokumentacija

### 8.1 Ukloniti Mock Data
- [ ] Delete `packages/shared/src/data/students.ts`
- [ ] Delete `packages/shared/src/data/mualims.ts`
- [ ] Delete `packages/shared/src/data/parents.ts`
- [ ] Delete `packages/shared/src/data/razredi.ts`
- [ ] Delete `packages/shared/src/data/subjects.ts`
- [ ] Delete `packages/shared/src/data/messages.ts`
- [ ] Delete `packages/shared/src/data/notes.ts`
- [ ] Delete `packages/shared/src/data/completions.ts`
- [ ] Delete `packages/shared/src/data/sessions.ts`
- [ ] Delete `packages/shared/src/data/helpers.ts` (1,545 linija!)
- [ ] Delete ostale mock data fajlove

### 8.2 Update Imports
- [ ] Update svi imports u komponentama
- [ ] Remove unused imports
- [ ] Update barrel exports u `packages/shared`

### 8.3 Dokumentacija
- [ ] Update README.md sa database setup instrukcijama
- [ ] Kreirati API documentation
- [ ] Migration guide za production
- [ ] Update developer guide

### 8.4 Final Review
- [ ] Code review svih promjena
- [ ] Security audit (password handling, SQL injection, etc.)
- [ ] Performance review
- [ ] Git commit organization

---

## Estimacija Vremena

| Faza | Estimacija |
|------|------------|
| Faza 1: Priprema | 30 min |
| Faza 2: Seed Script | 2-3 sata |
| Faza 3: API Endpoints | 4-5 sati |
| Faza 4: Database Layer | 2-3 sata |
| Faza 5: Component Migration | 3-4 sata |
| Faza 6: React Query Hooks | 2 sata |
| Faza 7: Testing | 2-3 sata |
| Faza 8: Cleanup | 1-2 sata |
| **UKUPNO** | **16-22 sata** |

---

## Rizici i Mitigacija

### Rizik 1: Gubitak podataka tokom migracije
**Mitigacija**: Git branching, backup prije svake faze

### Rizik 2: Breaking changes u production
**Mitigacija**: Testiranje na dev environmentu, staged rollout

### Rizik 3: Performance problemi sa pravom DB
**Mitigacija**: Indexing, query optimizacija, pagination

### Rizik 4: Complex relacije i constraints
**Mitigacija**: Transakcije, error handling, data validation

---

## Success Criteria

- ✅ Svi mock data fajlovi obrisani
- ✅ Svi API endpoints funkcionalni
- ✅ Sve komponente rade sa pravom databazom
- ✅ Multi-tenancy functional
- ✅ Authentication siguran (bcrypt)
- ✅ 0 build errors
- ✅ 0 TypeScript errors
- ✅ Sve stranice testir ane i funkcionalne
- ✅ Performance prihvatljiv (< 2s page load)

---

## Review Sekcija

_Biće popunjena nakon implementacije_

### Šta je urađeno:
TBD

### Problemi naišli:
TBD

### Promjene od originalnog plana:
TBD

### Next steps:
TBD
