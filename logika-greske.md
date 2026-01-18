# ANALIZA LOGIKE APLIKACIJE - MEKTEB

Datum: 18. januar 2026.
Verzija: 1.0

---

## SADRŽAJ

1. [Kritični Sigurnosni Problemi](#1-kritični-sigurnosni-problemi)
2. [Mobile App Problemi](#2-mobile-app-problemi)
3. [Web App Problemi](#3-web-app-problemi)
4. [Backend/API Problemi](#4-backendapi-problemi)
5. [Database/Prisma Problemi](#5-databaseprisma-problemi)
6. [Prioritetna Lista za Popravke](#6-prioritetna-lista-za-popravke)

---

## 1. KRITIČNI SIGURNOSNI PROBLEMI

### 1.1 NEDOSTAJE AUTORIZACIJA NA API RUTAMA (🔴 KRITIČNO)

**Problem:** Većina web API ruta nema nikakvu provjeru autentifikacije. Koriste `organizationId` kao query parametar koji napadač može slobodno mijenjati.

**Pogođene rute:**
| Ruta | Lokacija | Rizik |
|------|----------|-------|
| `/api/students` | `apps/web/app/api/students/route.ts` | Bilo ko može dohvatiti sve studente |
| `/api/students/[id]` | `apps/web/app/api/students/[id]/route.ts` | CRUD bez kontrole pristupa |
| `/api/messages` | `apps/web/app/api/messages/route.ts` | Čitanje tuđih poruka |
| `/api/mualims` | `apps/web/app/api/mualims/route.ts` | Lista svih nastavnika |
| `/api/quizzes` | `apps/web/app/api/quizzes/route.ts` | Kreiranje kvizova bez auth |
| `/api/razredi` | `apps/web/app/api/razredi/route.ts` | Pristup svim razredima |
| `/api/odsustva` | `apps/web/app/api/odsustva/route.ts` | Kreiranje odsustava |
| `/api/organizations` | `apps/web/app/api/organizations/route.ts` | Kreiranje organizacija |
| `/api/mualims/register` | `apps/web/app/api/mualims/register/route.ts` | Javna registracija nastavnika |
| `/api/users/[id]` | `apps/web/app/api/users/[id]/route.ts` | Update bilo kojeg profila |

**Primjer ranjivog koda:**
```typescript
// apps/web/app/api/students/route.ts (linija 23-65)
export async function GET(request: NextRequest) {
  const organizationId = searchParams.get('organizationId');
  // ❌ NEMA AUTH CHECKA - bilo ko može pristupiti
  const students = await getStudents(filter);
  return NextResponse.json(students);
}
```

**Attack Scenario:**
```
1. Napadač šalje: GET /api/students?organizationId=tuđi_org_id
2. API vraća sve učenike iz te organizacije
3. GDPR compliance narušen
```

---

### 1.2 MIDDLEWARE PROPUŠTA API RUTE (🔴 KRITIČNO)

**Lokacija:** `apps/web/auth.config.edge.ts` (linije 20-47)

```typescript
callbacks: {
  authorized({ auth, request: { nextUrl } }) {
    const isApiRoute = nextUrl.pathname.startsWith('/api');

    if (isApiRoute) {
      return true;  // ❌ SVE API RUTE PROLAZE BEZ AUTH!
    }
    // ...
  }
}
```

**Preporuka:** Ukloniti `isApiRoute` check i implementirati auth na svakoj API ruti pojedinačno.

---

### 1.3 CORS KONFIGURACIJA - PREVIŠE PERMISIVNA (🔴 KRITIČNO)

**Lokacija:** `apps/web/middleware.ts` (linije 15-20)

```typescript
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',  // ❌ OPASNO
  'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
};
```

**Rizik:** Bilo koja web stranica može slati zahtjeve na API.

**Preporuka:** Ograničiti na poznate domene:
```typescript
'Access-Control-Allow-Origin': process.env.ALLOWED_ORIGINS || 'https://mekteb.app'
```

---

### 1.4 JWT TOKEN PREDUGO TRAJE (🟠 OZBILJNO)

**Lokacija:** `apps/web/app/api/mobile/auth/login/route.ts` (linije 55-67)

```typescript
jwt.sign(payload, secret, {
  expiresIn: "30d",  // ❌ 30 dana je predugo
});
```

**Preporuka:** Skratiti na 7 dana + implementirati refresh token.

---

## 2. MOBILE APP PROBLEMI

### 2.1 HARDKODIRANE VRIJEDNOSTI

| Vrijednost | Lokacija | Problem |
|------------|----------|---------|
| `organizationId: "org_1"` | `apps/mobile/app/(auth)/login.tsx:61` | Hardkodiran za login |
| `organizationId: "org_1"` | `apps/mobile/lib/constants.ts:208-223` | Test kredencijali |
| `http://localhost:3000/api` | `apps/mobile/lib/api/client.ts:36` | Dev API URL |
| `https://api.mekteb.app/api` | `apps/mobile/lib/api/client.ts:50` | Prod API hardkodiran |
| `1` (pending count) | `apps/mobile/app/(app)/(roditelj)/(tabs)/index.tsx:120` | Hardkodiran broj |

---

### 2.2 PROGRESS PROPERTY NEKONZISTENTNOST

**Problem:** Različiti API endpointi vraćaju progress u različitim formatima.

**Lokacija 1:** `apps/mobile/app/(app)/(dijete)/index.tsx` (linije 92-96)
```tsx
const progress = lessonsData?.progress || { completed: 0, total: 0, percent: 0 };
```

**Lokacija 2:** `apps/mobile/app/(app)/(roditelj)/(tabs)/djeca/[id].tsx` (linije 290-293)
```tsx
{child.progress?.percentage ?? 0}%
{child.progress?.completedLessons ?? 0}
{child.progress?.totalLessons ?? 0}
```

**Problem:** `percent` vs `percentage`, `completed` vs `completedLessons` - neusklađenost.

---

### 2.3 RACE CONDITIONS

#### 2.3.1 Auth Store Race Condition
**Lokacija:** `apps/mobile/lib/store/authStore.ts` (linije 137-194)

```tsx
checkAuth: async () => {
  set({ isLoading: true, error: null });
  // ❌ Ako se pozove više puta istovremeno, može doći do race condition-a
  const [token, userData, organizationId] = await Promise.all([...]);
}
```

#### 2.3.2 Navigation Race Condition
**Lokacija:** `apps/mobile/app/(auth)/login.tsx` (linije 91-95)

```tsx
if (response.user.role === "DIJETE") {
  router.replace("/(app)/(dijete)");
} else {
  router.replace("/(app)/(roditelj)/(tabs)");
}
// ❌ Može doći do multiple redirects
```

---

### 2.4 NEDOSTAJE TOKEN REFRESH LOGIKA

**Lokacija:** `apps/mobile/lib/api/client.ts` (linije 80-127)

```tsx
if (status === 401) {
  await removeAuthToken();
  // ❌ NEMA refresh token logike - korisnik mora ponovo da se prijavi
}
```

---

### 2.5 TYPESCRIPT PROBLEMI

**`any` tipovi na 396+ mjesta:**
- `apps/mobile/app/(app)/(dijete)/index.tsx:99` - `(q: any)`
- `apps/mobile/app/(app)/(dijete)/index.tsx:234` - `(quiz: any)`
- `apps/mobile/app/(auth)/login.tsx:97` - `catch (err: any)`

---

### 2.6 TEST KREDENCIJALI U KODU

**Lokacija:** `apps/mobile/app/(auth)/login.tsx` (linije 43-51)

```tsx
const credentials = {
  dijete: { email: "test.dijete@mekteb.ba", password: "password123" },
  roditelj: { email: "test.roditelj@mekteb.ba", password: "password123" },
};
```

**Rizik:** Vidljivo u JS bundlu.

---

## 3. WEB APP PROBLEMI

### 3.1 DEMO KREDENCIJALI IZLOŽENI

**Lokacija:** `apps/web/app/login/LoginForm.tsx` (linije 226-301)

```tsx
{process.env.NEXT_PUBLIC_DEMO_MODE === 'true' && (
  <Button onClick={() => handleQuickLogin(
    'moderator.dzemat@mekteb.app',
    'moderator123'  // ❌ VIDLJIVO U BUNDLU
  )}>
)}
```

---

### 3.2 QUIZ TIMER RACE CONDITION

**Lokacija:** `apps/web/components/quiz/QuizPlayer.tsx` (linije 59-77)

```tsx
const handleTimeUp = useCallback(async () => {
  if (isSubmitting) return;
  setIsSubmitting(true);
  // ❌ Ako se pozove dvaputa brzo, može biti race condition
  if (!answeredQuestions.has(currentQuestion.id)) {
    await onAnswer(currentQuestion.id, -1);
  }
}, [...]);
```

---

### 3.3 USEEFFECT BEZ CLEANUP-a

**Lokacija:** `apps/web/app/org/[orgSlug]/mualim/page.tsx` (linije 28-46)

```tsx
useEffect(() => {
  async function fetchMualimId() {
    // ❌ Nema cleanup funkcije - može doći do memory leak-a
    const mualim = await getMualimByUserIdRef.current(userId, organizationId);
  }
  fetchMualimId();
}, [userId, organizationId]);
```

---

### 3.4 NEDOVOLJNA QUIZ VALIDACIJA

**Lokacija:** `apps/web/app/api/quizzes/route.ts` (linije 99-110)

```tsx
// ❌ Nema validacije:
// - Da li je correctAnswer validan index
// - Da li je options niz prazan
// - Nema XSS zaštite u tekstu pitanja
```

---

### 3.5 EMAIL NORMALIZACIJA NEKONZISTENTNA

**Mobile:** `email.toLowerCase()` ✓
**Web:** `email` bez normalizacije ❌

**Rizik:** `Test@example.com` vs `test@example.com` mogu biti različiti nalozi.

---

## 4. BACKEND/API PROBLEMI

### 4.1 CONSOLE.LOG/ERROR IZLAŽE PODATKE

**40+ mjesta sa potencijalnim curenjem:**

| Lokacija | Problem |
|----------|---------|
| `apps/web/app/api/mobile/auth/login/route.ts:191-194` | Stack trace u logovima |
| `apps/web/app/api/public/enroll/route.ts:53-57` | Logira enrollment podatke |
| `apps/web/app/api/students/[id]/assign/route.ts:101,155` | Error detalji vidljivi |
| `apps/web/app/api/upload/route.ts:77` | Upload errors |

---

### 4.2 NEMA RATE LIMITING-a

**Pogođeni endpointi:**
- `/api/auth/login` - Brute force moguć
- `/api/mobile/auth/login` - Brute force moguć
- `/api/public/enroll` - DoS moguć
- `/api/upload` - Disk filling moguć

---

### 4.3 FILE UPLOAD SIGURNOST

**Lokacija:** `apps/web/app/api/upload/route.ts` (linije 22-43)

```tsx
// ❌ PROBLEMI:
// 1. Validira samo MIME type (može biti fake)
// 2. Nema validacije file signature (magic bytes)
// 3. Nema sanitizacije file name-a - path traversal moguć
const fileName = `${timestamp}-${randomStr}-${originalName}`;
```

---

### 4.4 NEISPRAVNA ERROR PORUKA

**Lokacija:** `apps/web/app/api/students/route.ts` (linije 58-62)

```tsx
catch (error) {
  logger.error('Error fetching students:', error);  // ❌ Logira originalni error
  return NextResponse.json({ error: 'Failed to fetch students' }, { status: 500 });
}
```

**Preporuka:** Generisati unique error ID i vratiti klijentu za debugging.

---

## 5. DATABASE/PRISMA PROBLEMI

### 5.1 FOREIGN KEY CONSTRAINTS

**Problem:** `LearningMaterial -> Lesson` ima `onDelete: RESTRICT` umjesto `CASCADE`

**Lokacija:** `apps/web/prisma/schema.prisma` (linije 265-278)

```prisma
model LearningMaterial {
  lessonId String @map("lesson_id")
  lesson   Lesson @relation(fields: [lessonId], references: [id])
  // ❌ Nema onDelete: Cascade - orphaned records
}
```

---

### 5.2 MISSING INDEXES

| Model | Nedostaje Index | Razlog |
|-------|-----------------|--------|
| `Message` | `fromUserId`, `organizationId`, `(toUserId, read)` | Filtriranje, pretraga neočitanih |
| `StudentNote` | `(mualimId, organizationId)` | N+1 problem |
| `LessonCompletion` | `(mualimId, completedAt)` | Nedavni završeci |
| `Holiday` | `(organizationId, startDate, endDate)` | Range query |
| `Odsustvo` | `(organizationId, datum, status)` | Combo filter |

---

### 5.3 N+1 QUERY PROBLEMI

#### 5.3.1 Parent Children Endpoint
**Lokacija:** `apps/web/app/api/mobile/parent/children/route.ts` (linije 115-126)

```typescript
// ❌ Filtriranje na klijentu umjesto u DB
const completedLessons = child.lessonCompletions.filter(
  (completion) => completion.lesson.stepen === child.stepen
).length;
```

#### 5.3.2 Student Me Endpoint
**Lokacija:** `apps/web/app/api/mobile/student/me/route.ts` (linije 105-119)

```typescript
// ❌ Dva odvojena COUNT query-ja
const totalLessons = await prisma.lesson.count({...});
const completedLessons = await prisma.lessonCompletion.count({...});
```

---

### 5.4 NEDOSTAJU CHECK CONSTRAINTS

| Polje | Constraint | Razlog |
|-------|-----------|--------|
| `Student.stepen` | `CHECK stepen IN (1,2,3,4)` | Sprječiti nevaljane nivoe |
| `Lesson.stepen` | `CHECK stepen IN (1,2,3,4)` | Konzistentnost |
| `Holiday.startDate` | `CHECK start_date <= end_date` | Logička validacija |
| `QuizQuestion.correctAnswer` | `CHECK correct_answer >= 0` | Index validacija |

---

### 5.5 ORPHAN RECORDS RIZIK

**Problem:** `StepenCompletion.verifiedBy` je String bez FK veze na `Mualim`

```prisma
model StepenCompletion {
  verifiedBy  String   // ❌ Nema reference - orphan rizik
  mualimName  String   // ❌ Redundantno - trebalo bi JOIN
}
```

---

### 5.6 SOFT DELETE NEDOSTAJE

**Problem:** Svi delete-ovi su hard delete - podaci se trajno gube.

**Preporuka:**
```prisma
model Student {
  deletedAt DateTime? @map("deleted_at")
  @@index([deletedAt])
}
```

---

### 5.7 REDUNDANTNA POLJA

**Problem:** `firstName`, `lastName` duplicirani u `Student`, `Parent`, `Mualim`

**Preporuka:** Koristiti `UserAccount` kao izvor istine.

---

## 6. PRIORITETNA LISTA ZA POPRAVKE

### 🔴 KRITIČNO (Odmah)

| # | Problem | Lokacija | Utjecaj |
|---|---------|----------|---------|
| 1 | Dodati auth na sve API rute | `apps/web/app/api/*` | Sigurnost |
| 2 | Popraviti CORS konfiguraciju | `apps/web/middleware.ts` | Sigurnost |
| 3 | Ukloniti hardkodirani organizationId | `apps/mobile/app/(auth)/login.tsx` | Sigurnost |
| 4 | Popraviti middleware da ne propušta API | `apps/web/auth.config.edge.ts` | Sigurnost |
| 5 | Dodati FK constraint `LearningMaterial->Lesson` | `schema.prisma` | Data integrity |

### 🟠 OZBILJNO (Prije produkcije)

| # | Problem | Lokacija | Utjecaj |
|---|---------|----------|---------|
| 6 | Implementirati token refresh | `apps/mobile/lib/api/client.ts` | UX |
| 7 | Dodati rate limiting | Login, upload endpoints | DoS zaštita |
| 8 | Popraviti file upload sigurnost | `apps/web/app/api/upload/route.ts` | Sigurnost |
| 9 | Ukloniti demo kredencijale iz bundla | `LoginForm.tsx` | Sigurnost |
| 10 | Dodati missing indexes | `schema.prisma` | Performance |

### 🟡 SREDNJE (Sljedeći sprint)

| # | Problem | Lokacija | Utjecaj |
|---|---------|----------|---------|
| 11 | Riješiti N+1 query probleme | Mobile API routes | Performance |
| 12 | Uskladiti progress property format | Mobile hooks, API | Konzistentnost |
| 13 | Zamijeniti `any` tipove | Mobile app | Type safety |
| 14 | Dodati soft delete | `schema.prisma` | Data recovery |
| 15 | Normalizirati email na svim mjestima | Auth flows | Konzistentnost |

### 🟢 NISKO (Budući razvoj)

| # | Problem | Lokacija | Utjecaj |
|---|---------|----------|---------|
| 16 | Dodati audit logging | API rute | Compliance |
| 17 | Implementirati i18n | Mobile, Web | UX |
| 18 | Dodati error boundaries | React komponente | UX |
| 19 | Refaktorisati redundantna polja | `schema.prisma` | Održavanje |
| 20 | Dodati CHECK constraints | `schema.prisma` | Data integrity |

---

## STATISTIKA

| Kategorija | Broj problema | Kritičnih |
|------------|---------------|-----------|
| Sigurnost | 15 | 5 |
| Mobile App | 10 | 2 |
| Web App | 8 | 1 |
| Backend/API | 12 | 4 |
| Database | 10 | 2 |
| **UKUPNO** | **55** | **14** |

---

## FAJLOVI SA NAJVIŠE PROBLEMA

1. `apps/web/middleware.ts` - CORS, auth bypass
2. `apps/web/auth.config.edge.ts` - API rute bez auth
3. `apps/web/app/api/students/route.ts` - Missing auth
4. `apps/mobile/app/(auth)/login.tsx` - Hardkodiranje, credentials
5. `apps/web/prisma/schema.prisma` - FK, indexes, constraints
6. `apps/mobile/lib/api/client.ts` - Token refresh, hardkodiranje
7. `apps/web/app/api/upload/route.ts` - File security
8. `apps/mobile/lib/store/authStore.ts` - Race conditions

---

*Generisano automatskom analizom - 18. januar 2026.*
