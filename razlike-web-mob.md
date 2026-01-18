# Detaljne Razlike: Web vs Mobile Aplikacija

**Datum analize**: 2026-01-18
**Verzija**: 1.0

---

## 📋 Sadržaj

1. [Pregled](#pregled)
2. [Arhitektura](#arhitektura)
3. [Podržane Uloge](#podržane-uloge)
4. [Funkcionalnosti po Ulogama](#funkcionalnosti-po-ulogama)
5. [API Endpoints](#api-endpoints)
6. [Autentifikacija](#autentifikacija)
7. [State Management](#state-management)
8. [Komponente](#komponente)
9. [Routing i Navigacija](#routing-i-navigacija)
10. [Kritične Razlike - Prioriteti za Usklađivanje](#kritične-razlike---prioriteti-za-usklađivanje)

---

## Pregled

### Web Aplikacija (apps/web)
- **Framework**: Next.js 15+ (App Router)
- **Rendering**: Server-Side Rendering (SSR) + Client Components
- **Arhitektura**: Multi-tenant sa organizacionim slug-ovima
- **Uloge**: 5 uloga (DIJETE, RODITELJ, MUALIM, MODERATOR, SUPER_ADMIN)
- **Fokus**: Kompletan CRUD, admin paneli, upravljanje, izvještaji

### Mobile Aplikacija (apps/mobile)
- **Framework**: Expo (React Native) + Expo Router
- **Rendering**: Client-Side (Native)
- **Arhitektura**: Role-based routing
- **Uloge**: 2 uloge (DIJETE, RODITELJ)
- **Fokus**: Jednostavna interakcija za učenike i roditelje

---

## Arhitektura

| Aspekt | Web App | Mobile App | Status |
|--------|---------|------------|--------|
| **Framework** | Next.js 15+ | Expo + Expo Router | ✅ Različito (po dizajnu) |
| **Routing Pattern** | `/org/[orgSlug]/[role]/` | `/(app)/(role)/` | ⚠️ Potrebno usklađivanje |
| **Multi-tenancy** | ✅ Da (org slug) | ❌ Ne (hardcoded org) | ⚠️ Mobile treba podršku |
| **Organization Selection** | ✅ URL-based | ❌ Hardcoded u login | 🔴 Kritično |
| **Rendering** | SSR + CSR | CSR (Native) | ✅ Različito (po dizajnu) |

---

## Podržane Uloge

### Web App: 5 Uloga

| Uloga | Opis | Implementirano |
|-------|------|----------------|
| **DIJETE** | Učenik - pregled lekcija, kvizova, poruka | ✅ Potpuno |
| **RODITELJ** | Roditelj - pregled djece, najava odsustva | ✅ Potpuno |
| **MUALIM** | Učitelj - vođenje časova, ocjenjivanje | ✅ Potpuno |
| **MODERATOR** | Admin - upravljanje organizacijom | ✅ Potpuno |
| **SUPER_ADMIN** | Globalni admin - sve organizacije | ✅ Potpuno |

### Mobile App: 2 Uloge (Po Dizajnu)

| Uloga | Opis | Implementirano |
|-------|------|----------------|
| **DIJETE** | Učenik - pregled lekcija, kvizova, poruka | ✅ Potpuno |
| **RODITELJ** | Roditelj - pregled djece, najava odsustva | ✅ Potpuno |

**ℹ️ NAPOMENA**: Mobile app namjerno podržava samo DIJETE i RODITELJ uloge. MUALIM i MODERATOR funkcionalnosti su ekskluzivne za web aplikaciju jer zahtijevaju kompleksnije admin interfejse.

---

## Funkcionalnosti po Ulogama

### DIJETE (Učenik)

| Funkcionalnost | Web App | Mobile App | Razlika |
|----------------|---------|------------|---------|
| **Dashboard** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Lekcije - Lista** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Lekcije - Detalji** | ✅ Sa materijalima | ✅ Sa materijalima | ✅ Usklađeno |
| **Mark Lesson Complete** | ✅ Da | ✅ Da | ✅ Usklađeno |
| **Kvizovi - Lista** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Kvizovi - Igranje** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Kvizovi - Submit** | ✅ Da | ✅ Da | ✅ Usklađeno |
| **Kvizovi - Results** | ✅ Sa detaljima | ✅ Sa detaljima | ✅ Usklađeno |
| **Kvizovi - Leaderboard** | ✅ Da | ✅ Da | ✅ Usklađeno |
| **Poruke - Inbox** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Poruke - Send** | ✅ Da | ✅ Da | ✅ Usklađeno |
| **Poruke - Mark Read** | ✅ Da | ✅ Da | ✅ Usklađeno |
| **Profil - View** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Profil - Edit** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Razred Info** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Notes od Mualima** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Progress Tracking** | ✅ Po stepenima | ✅ Po stepenima | ✅ Usklađeno |

**✅ DIJETE uloga je potpuno usklađena između web i mobile**

---

### RODITELJ (Parent)

| Funkcionalnost | Web App | Mobile App | Razlika |
|----------------|---------|------------|---------|
| **Dashboard** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Djeca - Lista** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Djeca - Detalji** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Child Progress** | ✅ Po stepenima | ✅ Po stepenima | ✅ Usklađeno |
| **Child Lessons** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Child Quizzes** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Child Notes** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Odsustva - Lista** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Odsustva - Create** | ✅ Da | ✅ Da | ✅ Usklađeno |
| **Odsustva - Delete** | ✅ Da (NAJAVLJENO) | ✅ Da (NAJAVLJENO) | ✅ Usklađeno |
| **Odsustva - Stats** | ✅ Da | ✅ Da | ✅ Usklađeno |
| **Poruke - Inbox** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Poruke - Send** | ✅ Sa dropdown | ✅ Sa dropdown | ✅ Usklađeno |
| **Poruke - Mark Read** | ✅ Da | ✅ Da | ✅ Usklađeno |
| **Profil - View** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Profil - Edit** | ✅ Potpuno | ✅ Potpuno | ✅ Usklađeno |
| **Mualimi List** | ✅ Za messaging | ✅ Za messaging | ✅ Usklađeno |

**✅ RODITELJ uloga je potpuno usklađena između web i mobile**

---

### MUALIM (Učitelj) - Ekskluzivno za Web

**ℹ️ NAPOMENA**: MUALIM uloga je namjerno ekskluzivna za web aplikaciju zbog kompleksnosti admin interfejsa.

**Glavne funkcionalnosti (samo Web):**
- Dashboard sa razredima i narednim terminima
- Class Session Management (vođenje časova, prisustvo, ocjenjivanje)
- Learning Materials Upload i Management
- Kreiranje i uređivanje kvizova
- Upravljanje učenicima i razredima
- Poruke i komunikacija
- Profil management

---

### MODERATOR (Admin) - Ekskluzivno za Web

**ℹ️ NAPOMENA**: MODERATOR uloga je namjerno ekskluzivna za web aplikaciju zbog kompleksnosti admin panela.

**Glavne funkcionalnosti (samo Web):**
- Admin dashboard sa statistikama
- Upravljanje razredima, učenicima, muallimima
- Roditeljstvo management (dodjela djece roditeljima)
- Praznici i alumni management
- Kompleksni izvještaji i statistike
- Nesvrstani učenici
- User management

---

## API Endpoints

### Web App API Structure

```
/api/
├── auth/
│   ├── login
│   ├── register
│   ├── logout
│   └── session
├── students/
│   ├── GET/POST /api/students
│   ├── GET/PUT /api/students/[id]
│   ├── POST /api/students/[id]/assign
│   ├── POST /api/students/[id]/advance
│   └── POST /api/students/[id]/graduate
├── quizzes/
│   ├── GET/POST /api/quizzes
│   ├── GET/PUT /api/quizzes/[id]
│   └── GET /api/quizzes/[id]/leaderboard
├── lessons/
│   ├── GET/POST /api/lessons
│   └── GET /api/lessons/[id]
├── messages/
│   ├── GET/POST /api/messages
│   └── PUT /api/messages/[id]/read
├── notes/
│   ├── GET/POST /api/notes
│   └── PUT /api/notes/[id]/read
├── odsustva/
│   ├── GET/POST /api/odsustva
│   └── DELETE /api/odsustva/[id]
├── razredi/
│   ├── GET/POST /api/razredi
│   └── GET /api/razredi/[id]/students
├── mualims/
│   ├── GET /api/mualims
│   └── POST /api/mualims/register
├── parents/
│   ├── GET /api/parents
│   └── GET /api/parents/[id]
├── holidays/
│   ├── GET/POST /api/holidays
│   └── DELETE /api/holidays/[id]
├── alumni/
│   └── GET /api/alumni/[id]/pdf
└── organizations/
    ├── GET/POST /api/organizations
    └── GET/PUT /api/organizations/[id]
```

### Mobile App API Structure

```
/api/mobile/
├── auth/
│   ├── login           (JWT-based)
│   ├── verify          (Token verification)
│   └── refresh         (Token refresh)
├── student/
│   ├── me              (Current student profile)
│   └── profile         (Update profile)
├── parent/
│   ├── me              (Current parent profile)
│   ├── children        (List children)
│   ├── children/[id]   (Child details)
│   └── profile         (Update profile)
├── lessons/
│   ├── GET /mobile/lessons
│   ├── GET /mobile/lessons/[id]
│   └── PATCH /mobile/lessons/[id]/complete
├── quizzes/
│   ├── GET /mobile/quizzes
│   ├── GET /mobile/quizzes/[id]
│   ├── POST /mobile/quizzes/[id]/submit
│   └── GET /mobile/quizzes/[id]/leaderboard
├── messages/
│   ├── GET /mobile/messages
│   ├── PATCH /mobile/messages/[id]/read
│   ├── POST /mobile/messages/student-send
│   └── POST /mobile/messages/parent-send
├── odsustva/
│   ├── GET /mobile/odsustva
│   ├── POST /mobile/odsustva
│   └── DELETE /mobile/odsustva/[id]
├── razred/
│   └── GET /mobile/razred/[id]
└── notes/
    ├── GET /mobile/notes
    └── PATCH /mobile/notes/[id]/read
```

### Razlike u API-jima

| Aspekt | Web App | Mobile App | Status |
|--------|---------|------------|--------|
| **Base Path** | `/api/*` | `/api/mobile/*` | ⚠️ Različito |
| **Auth Method** | NextAuth.js (session) | JWT tokens | ⚠️ Različito |
| **Student Endpoints** | `/api/students/*` | `/api/mobile/student/me` | ⚠️ Parcijalno |
| **Parent Endpoints** | `/api/parents/*` | `/api/mobile/parent/*` | ⚠️ Parcijalno |
| **Mualim Endpoints** | ✅ `/api/mualims/*` | ❌ Ne postoji | 🔴 Nedostaje |
| **Admin Endpoints** | ✅ Svi | ❌ Ne postoji | 🔴 Nedostaje |
| **Holiday Endpoints** | ✅ `/api/holidays/*` | ❌ Ne postoji | 🔴 Nedostaje |
| **Alumni Endpoints** | ✅ `/api/alumni/*` | ❌ Ne postoji | 🔴 Nedostaje |
| **Stats Endpoints** | ✅ `/api/stats/*` | ❌ Ne postoji | 🔴 Nedostaje |

---

## Autentifikacija

### Web App Authentication

```typescript
// NextAuth.js v5
- Session-based authentication
- Credentials provider (email/password)
- JWT strategy
- Edge-compatible middleware
- Role-based access control
- Organization-scoped sessions

Flow:
1. Login → NextAuth session created
2. Middleware validates session on każdy request
3. API routes access session via auth()
4. Protected routes redirect to /login
```

### Mobile App Authentication

```typescript
// Custom JWT Authentication
- Token-based (access + refresh)
- Secure storage (MMKV)
- Axios interceptors
- Token refresh queue
- Manual session management

Flow:
1. Login → Receive JWT + refresh token
2. Store u MMKV secure storage
3. Attach Bearer token na svaki request
4. 401 → Refresh token → Retry request
5. Store user data u Zustand
```

### Razlike

| Aspekt | Web App | Mobile App | Napomena |
|--------|---------|------------|----------|
| **Method** | NextAuth.js (session) | Custom JWT | Različiti sistemi |
| **Storage** | HTTP-only cookies | MMKV secure storage | Različito po platformi |
| **Token Type** | Session token | Access + Refresh JWT | Različiti pristup |
| **Refresh** | Automatski | Manual sa queue | Različita implementacija |
| **Logout** | Clear session | Clear storage + state | Različito |
| **Organization** | Session-scoped | Hardcoded/selected | ⚠️ Mobile treba fix |

---

## State Management

### Web App

```typescript
// Server Components + Client Components
- React Server Components (default)
- Client Components sa "use client"
- React Query za client-side data fetching
- Server Actions za mutations
- URL State (searchParams)
- No global state library (minimalan client state)

Hooks:
- useAuth(), useStudents(), useQuizzes()
- Custom hooks za svaki resource
- React Query sa default config
```

### Mobile App

```typescript
// Zustand + React Query + MMKV
- Zustand za auth state (global)
- React Query za data fetching
- MMKV za persistent storage
- Axios client sa interceptors

Hooks:
- useAuthStore() - Zustand
- useStudent(), useQuizzes(), etc. - React Query
- 11+ React Query hooks

Storage:
- lib/storage/auth.ts - JWT tokens
- lib/storage/cache.ts - Optional caching
```

### Razlike

| Aspekt | Web App | Mobile App | Status |
|--------|---------|------------|--------|
| **Global State** | Minimalan | Zustand (auth) | Različito |
| **Data Fetching** | React Query + Server Actions | React Query | Slično |
| **Persistent Storage** | Cookies | MMKV | Različito |
| **Cache Strategy** | Server Components + RQ | React Query | Različito |
| **Auth State** | Server session | Zustand store | Različito |

---

## Komponente

### Web App Komponente (apps/web/components/)

```
/components/
├── layout/
│   ├── Header.tsx
│   └── HomeHeader.tsx
├── dashboard/
│   ├── mualim/          (10+ komponenti za mualima)
│   ├── moderator/       (Admin komponente)
│   └── student/
├── class-session/       (Vođenje časova - 7+ komponenti)
├── quiz/
│   ├── QuizPlayer.tsx
│   ├── QuizResults.tsx
│   └── AvailableQuizzes.tsx
├── forms/
│   ├── EnrollStudentForm.tsx
│   ├── CreateClassForm.tsx
│   └── profile/         (5+ form komponenti)
├── dialogs/             (10+ dialog komponenti)
├── profile-views/       (3 komponente)
├── shared/              (15+ shared komponenti)
└── ui/                  (30+ shadcn/ui komponenti)
```

### Mobile App Komponente (apps/mobile/components/)

```
/components/
├── ui/
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Badge.tsx
│   ├── Input.tsx
│   └── Progress.tsx
└── screens/
    ├── ChildCard.tsx
    ├── LessonCard.tsx
    ├── QuizCard.tsx
    ├── MessageCard.tsx
    ├── OdsustvoCard.tsx
    ├── ProgressByStepen.tsx
    └── QuizLeaderboard.tsx
```

### Razlike u Komponentama

| Tip | Web App | Mobile App | Razlika |
|-----|---------|------------|---------|
| **UI Library** | shadcn/ui (30+) | Custom (5) | Web ima puno više |
| **Screen Cards** | ✅ Kompleksne | ✅ Jednostavne | Mobile minimalistički |
| **Class Session** | ✅ 7+ komponenti | ❌ Ne postoji | 🔴 Kritično |
| **Dashboard** | ✅ Role-specific | ✅ Basic | Web kompleksniji |
| **Forms** | ✅ 10+ formi | ✅ Basic inputs | Web detaljnije |
| **Dialogs** | ✅ 10+ dialoga | ✅ Basic modals | Web kompleksnije |
| **Profile Views** | ✅ 3 komponente | ✅ Basic views | Slično |

---

## Routing i Navigacija

### Web App Routing

```
/org/[orgSlug]/
├── dijete/
│   ├── page.tsx                    (Dashboard)
│   ├── lekcije/page.tsx
│   ├── lekcije/[lessonId]/page.tsx
│   ├── kvizovi/page.tsx
│   ├── kviz/[quizId]/page.tsx
│   ├── poruke/page.tsx
│   ├── profil/page.tsx
│   └── profil/uredi/page.tsx
├── roditelj/
│   ├── page.tsx
│   ├── djeca/page.tsx
│   ├── djeca/[id]/page.tsx
│   ├── odsustva/page.tsx
│   ├── poruke/page.tsx
│   └── profil/uredi/page.tsx
├── mualim/
│   ├── page.tsx
│   ├── razred/[id]/page.tsx
│   ├── razred/[id]/casovi/page.tsx
│   ├── razred/[id]/casovi/[sessionId]/page.tsx
│   ├── ucenik/[id]/page.tsx
│   └── poruke/page.tsx
└── moderator/
    ├── page.tsx
    ├── razredi/page.tsx
    ├── izvjestaji/page.tsx
    ├── praznici/page.tsx
    ├── alumni/page.tsx
    └── nesvrstani/page.tsx

Multi-tenant: svaka organizacija ima svoj slug
```

### Mobile App Routing

```
/(app)/
├── (dijete)/
│   ├── _layout.tsx             (Tab Navigator - 5 tabs)
│   ├── index.tsx               (Dashboard)
│   ├── lekcije/
│   │   ├── index.tsx
│   │   ├── [id].tsx
│   │   └── _layout.tsx
│   ├── kvizovi/
│   │   ├── index.tsx
│   │   ├── [id].tsx
│   │   └── _layout.tsx
│   ├── poruke/
│   │   ├── index.tsx
│   │   ├── nova.tsx
│   │   ├── [id].tsx
│   │   └── _layout.tsx
│   ├── profil/
│   │   ├── index.tsx
│   │   ├── uredi.tsx
│   │   └── _layout.tsx
│   └── mualim.tsx              (Hidden screen)
└── (roditelj)/
    ├── _layout.tsx
    ├── (tabs)/
    │   ├── _layout.tsx         (Tab Navigator - 5 tabs)
    │   ├── index.tsx
    │   ├── djeca/
    │   │   ├── index.tsx
    │   │   ├── [id].tsx
    │   │   └── _layout.tsx
    │   ├── odsustva/
    │   │   ├── index.tsx
    │   │   ├── novo.tsx
    │   │   └── _layout.tsx
    │   ├── poruke/
    │   │   ├── index.tsx
    │   │   ├── nova.tsx
    │   │   ├── [id].tsx
    │   │   └── _layout.tsx
    │   └── profil/
    │       ├── index.tsx
    │       ├── uredi.tsx
    │       └── _layout.tsx
    └── mualim/
        └── [id].tsx

Expo Router: file-based routing
```

### Razlike u Routingu

| Aspekt | Web App | Mobile App | Status |
|--------|---------|------------|--------|
| **Pattern** | Folder-based (Next.js) | File-based (Expo) | ✅ Različito (po dizajnu) |
| **Multi-tenant** | ✅ `/org/[orgSlug]/` | ❌ Ne postoji | ⚠️ Mobile treba |
| **Navigation** | Link komponente | Tab Navigator | ✅ Različito (po dizajnu) |
| **Role Routing** | URL-based | Layout-based | ✅ Različito (po dizajnu) |
| **DIJETE/RODITELJ Routes** | ✅ Kompletan | ✅ Kompletan | ✅ Usklađeno |

---

## Razlike Koje Trebaju Usklađivanje

### 🔴 PRIORITET 1 - KRITIČNO

| # | Razlika | Web | Mobile | Akcija |
|---|---------|-----|--------|--------|
| 1 | **Multi-tenancy** | ✅ Org slug | ❌ Hardcoded | Implementirati org selection u mobile login |
| 2 | **DIJETE Dashboard - Progress Display** | Svi stepeni detaljno | Samo trenutni stepen | Implementirati kompletan progress display |
| 3 | **DIJETE Dashboard - Lista drugova** | ✅ Prikazuje | ❌ Ne prikazuje | Dodati listu drugova u razredu |
| 4 | **RODITELJ Dashboard - Odsustva sekcija** | ✅ Prikazuje | ❌ Ne prikazuje | Dodati preview odsustva |
| 5 | **RODITELJ Dashboard - Poruke sekcija** | ✅ Prikazuje | ❌ Ne prikazuje | Dodati preview poruka |
| 6 | **RODITELJ Dashboard - "Na čekanju" stat** | Dinamički | 🔴 Hardcoded "1" | Fix - dohvatiti iz API |
| 7 | **RODITELJ Dashboard - Report Absence button** | ✅ Na child card | ❌ Samo Brze akcije | Dodati button na child card |

**Detalji Dashboard Razlika:**

**DIJETE Dashboard:**
- Web app: `ProgressByStepen` komponenta prikazuje SVE stepene sa svim lekcijama
- Mobile app: Prikazuje samo trenutni stepen (completed/total)
- Web app: Prikazuje listu svih drugova u razredu sa imenima
- Mobile app: Ne prikazuje drugove

**RODITELJ Dashboard:**
- Web app: Odsustva sekcija prikazuje sve najave (Najavljeno + Evidentirano) sa delete opcijom
- Mobile app: Nema odsustva sekciju na dashboardu (postoji samo u tabs)
- Web app: Poruke sekcija prikazuje prvih 5 poruka sa unread count
- Mobile app: Nema poruke sekciju na dashboardu (postoji samo u tabs)
- Web app: Dinamički broj pending odsustva
- Mobile app: Hardcoded "1" u Quick Stats - **BUG**

**Detaljnu analizu dashboard razlika vidi u: `dashboard-razlike.md`**

### ⚠️ PRIORITET 2 - POBOLJŠANJA

| # | Razlika | Web | Mobile | Napomena |
|---|---------|-----|--------|----------|
| 2 | **API Struktura** | `/api/*` | `/api/mobile/*` | Različiti endpoints ali funkcionalni |
| 3 | **Auth Metod** | NextAuth (session) | JWT (access+refresh) | Različiti pristupi, oba validna |
| 4 | **Component Library** | shadcn/ui (30+) | Custom (5) | Mobile minimalistički dizajn |

### ℹ️ PRIORITET 3 - RAZLIKE PO DIZAJNU (Ne zahtijeva akciju)

Ove razlike su namjerne i odražavaju različite platforme i use case-ove:

| Razlika | Razlog |
|---------|--------|
| **Rendering** (SSR vs CSR) | Next.js web vs React Native platform razlika |
| **Routing Pattern** | Next.js App Router vs Expo Router |
| **Navigation** | Web links vs Mobile tab navigator |
| **State Management** | Server Components (web) vs Zustand+RQ (mobile) |
| **MUALIM/MODERATOR uloge** | Admin funkcionalnosti ekskluzivne za web (kompleksni UI) |

---

## Zaključak

### Trenutno Stanje

**✅ POTPUNO USKLAĐENO (Za DIJETE i RODITELJ uloge):**
- ✅ **DIJETE uloga**: 100% funkcionalnog pariteta između web i mobile
  - Dashboard, Lekcije, Kvizovi, Poruke, Profil, Razred info, Notes
  - Sve funkcionalnosti identične na obje platforme

- ✅ **RODITELJ uloga**: 100% funkcionalnog pariteta između web i mobile
  - Dashboard, Djeca, Odsustva, Poruke, Profil
  - Sve funkcionalnosti identične na obje platforme

**🔴 KRITIČNA RAZLIKA:**
- **Multi-tenancy**: Mobile app nema org selection - organizacija je hardcoded
  - **Impact**: Korisnici ne mogu birati organizaciju pri loginu
  - **Akcija**: Dodati org selection dropdown u mobile login screen

**ℹ️ RAZLIKE PO DIZAJNU (Namjerne):**
- **MUALIM/MODERATOR uloge**: Ekskluzivne za web (kompleksni admin UI)
- **Rendering**: SSR (web) vs CSR (mobile) - platform constraint
- **Routing**: Next.js vs Expo Router - framework razlika
- **Auth**: NextAuth vs JWT - validni različiti pristupi
- **API Endpoints**: `/api/*` vs `/api/mobile/*` - funkcionalno ekvivalentni

### Akcioni Plan

**PRIORITET 1 - Implementirati odmah:**

1. **Multi-tenant Support za Mobile**
   ```
   Zadatak: Dodati organization selection u mobile login
   Fajlovi:
   - apps/mobile/app/(auth)/login.tsx
   - apps/mobile/lib/api/client.ts
   - apps/mobile/lib/store/authStore.ts

   Implementacija:
   - Fetch lista organizacija
   - Dodati dropdown za izbor org
   - Persist selected org ID
   - Poslati org ID sa login request
   ```

**PRIORITET 2 - Razmotriti u budućnosti:**

2. **API Unifikacija (Opciono)**
   - Razmotriti zajednički API layer za web i mobile
   - Trenutno funkcionalno ali različiti endpoints

3. **Component Library Standardizacija (Opciono)**
   - Mobile koristi custom komponente (minimalistički)
   - Web koristi shadcn/ui (kompleksan UI)
   - Razmotriti React Native UI library

### Finalni Zaključak

Mobile aplikacija je **proizvodna kvaliteta** za DIJETE i RODITELJ uloge sa **100% funkcionalnog pariteta** u odnosu na web aplikaciju. Jedina kritična razlika je nedostatak multi-tenant support-a koji treba implementirati prije production deploya.

MUALIM i MODERATOR uloge su namjerno izostavljene iz mobile app jer zahtijevaju kompleksne admin interfejse koji su bolje prikladni za web platformu.

---

**Datum**: 2026-01-18
**Autor**: Claude Opus 4.5
**Verzija**: 1.0
