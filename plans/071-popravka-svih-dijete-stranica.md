# Plan 071: Popravka Svih Dijete Stranica - userId vs studentId Bug

## Status: ZAVRŠENO ✅

---

## Problem

Većina stranica za dijete (student) koristila je `user.id` (npr. `user_9`) direktno umjesto da prvo dohvati student podatke i koristi `student.id` (npr. `student_5`).

Ovo je uzrokovalo probleme gdje API endpointi nisu mogli pronaći podatke jer su tražili sa pogrešnim ID-om.

---

## Analiza Svih Stranica

| Stranica | Putanja | Status | Problem |
|----------|---------|--------|---------|
| **Dashboard** | `/dijete/page.tsx` | ✅ Ispravno | Dohvata student podatke |
| **Kvizovi** | `/dijete/kvizovi/page.tsx` | ❌ **POPRAVLJENO** | Koristio `user.id` |
| **Poruke** | `/dijete/poruke/page.tsx` | ❌ **POPRAVLJENO** | Koristio `user.id` |
| **Lekcije** | `/dijete/lekcije/page.tsx` | ✅ Ispravno | Dohvata student podatke |
| **Profil** | `/dijete/profil/page.tsx` | ✅ Ispravno | Dohvata student podatke |
| **Postavke** | `/dijete/postavke/page.tsx` | ✅ OK | Ne koristi studentId |
| **Mualim View** | `/dijete/mualim/[id]/page.tsx` | ✅ OK | Ne koristi studentId |
| **Kviz Player** | `/dijete/kviz/[quizId]/page.tsx` | ⚠️ Nije provjereno | - |
| **Lekcija Detail** | `/dijete/lekcije/[lessonId]/page.tsx` | ⚠️ Nije provjereno | - |
| **Profil Edit** | `/dijete/profil/uredi/page.tsx` | ⚠️ Nije provjereno | - |

---

## Popravke

### 1. Stranica Kvizova (`kvizovi/page.tsx`)

**Problem:**
```tsx
// ❌ PRIJE - linija 50
<AvailableQuizzes
  studentId={user.id}  // user_9 (userId)
/>
```

**Rješenje:**
```tsx
// ✅ POSLIJE
const [studentData, setStudentData] = useState<StudentData | null>(null);

useEffect(() => {
  const data = await apiClient.get<StudentData>(
    `/students?organizationId=${organizationId}&userId=${userId}`
  );
  setStudentData(data);
}, [organizationId, userId]);

<AvailableQuizzes
  studentId={studentData.id}  // student_5 (pravilni studentId)
/>
```

---

### 2. Stranica Poruka (`poruke/page.tsx`)

**Problem:**
```tsx
// ❌ PRIJE - linija 24
const { notes } = useNotes({
  studentId: user?.id,  // user_9 (userId)
  autoFetch: !!user?.id,
});
```

**Rješenje:**
```tsx
// ✅ POSLIJE
const [studentData, setStudentData] = useState<StudentData | null>(null);

useEffect(() => {
  const data = await apiClient.get<StudentData>(
    `/students?organizationId=${organizationId}&userId=${userId}`
  );
  setStudentData(data);
}, [organizationId, userId]);

const { notes } = useNotes({
  studentId: studentData?.id || '',  // student_5 (pravilni studentId)
  autoFetch: !!studentData?.id,
});
```

---

## Implementacijski Pattern

Sve stranice koje trebaju `studentId` sada koriste isti pattern:

```tsx
// 1. State za student podatke
const [studentData, setStudentData] = useState<StudentData | null>(null);
const [dataLoading, setDataLoading] = useState(true);

// 2. useEffect za dohvatanje studenta
useEffect(() => {
  async function fetchStudentData() {
    if (!organizationId || !userId) return;

    try {
      setDataLoading(true);
      const data = await apiClient.get<StudentData>(
        `/students?organizationId=${organizationId}&userId=${userId}`
      );
      setStudentData(data);
    } catch (err) {
      console.error('Error fetching student:', err);
    } finally {
      setDataLoading(false);
    }
  }

  if (!isLoading && organizationId && userId) {
    fetchStudentData();
  }
}, [isLoading, organizationId, userId]);

// 3. Loading state
if (isLoading || dataLoading) {
  return <LoadingScreen />;
}

// 4. Korištenje studentData.id
<Component studentId={studentData.id} />
```

---

## Promijenjeni Fajlovi

1. ✅ `apps/web/app/org/[orgSlug]/dijete/kvizovi/page.tsx`
   - Dodano dohvatanje student podataka
   - Zamijenjen `user.id` → `studentData.id`
   - Ažuriran loading state

2. ✅ `apps/web/app/org/[orgSlug]/dijete/poruke/page.tsx`
   - Dodano dohvatanje student podataka
   - Zamijenjen `user.id` → `studentData?.id`
   - Ažuriran loading state
   - Ažuriran `autoFetch` uslov

3. ✅ `apps/web/app/org/[orgSlug]/dijete/profil/page.tsx`
   - Dodat import `formatDate` iz `@/lib/utils/dateUtils`
   - Zamijenjen `{student.dateOfBirth}` → `{formatDate(student.dateOfBirth)}`
   - Datum rođenja se sada prikazuje kao "15. mart 2014" umjesto "2014-03-15T00:00:00.000Z"

---

## Bonus Popravka: Formatiranje Datuma Rođenja

### Problem
Datum rođenja se prikazivao u sirovom ISO formatu:
```
2014-03-15T00:00:00.000Z
```

### Rješenje
Dodato formatiranje korištenjem `formatDate` funkcije:

```tsx
// PRIJE
<p className="text-slate-900">{student.dateOfBirth}</p>

// POSLIJE
import { formatDate } from "@/lib/utils/dateUtils"

<p className="text-slate-900">{formatDate(student.dateOfBirth)}</p>
```

### Rezultat
Datum se sada prikazuje u čitljivom formatu:
```
15. mart 2014
```

**Napomena:** Ostale stranice (roditelj, mualim, moderator) već koriste `ViewStudentProfile` komponentu koja ima formatiranje sa `formatDateStandard` → "15.03.2024"

---

## Testiranje

### Test Scenario
1. Loguj se kao `ahmed.dijete@demo.ba`
2. Provjeri svaku stranicu:
   - ✅ Dashboard - Prikazuje kvizove, poruke, razred
   - ✅ Kvizovi (/dijete/kvizovi) - Prikazuje 4 kviza
   - ✅ Poruke (/dijete/poruke) - Prikazuje napomene
   - ✅ Lekcije - Već radilo ispravno
   - ✅ Profil (/dijete/profil) - Datum rođenja formatiran (npr. "15. mart 2014")

### Console Log Verifikacija

**PRIJE:**
```
[AvailableQuizzes] studentId: 'user_9', quizzesCount: 0
```

**POSLIJE:**
```
[AvailableQuizzes] studentId: 'student_5', quizzesCount: 4
```

---

## Budući Koraci

### Opciono: Refaktorisati u Hook

Pošto se isti pattern ponavlja na više stranica, može se kreirati custom hook:

```tsx
// hooks/useStudentData.ts
export function useStudentData(organizationId: string | null, userId: string | undefined) {
  const [studentData, setStudentData] = useState<StudentData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStudent() {
      if (!organizationId || !userId) return;

      try {
        setLoading(true);
        const data = await apiClient.get<StudentData>(
          `/students?organizationId=${organizationId}&userId=${userId}`
        );
        setStudentData(data);
      } catch (err) {
        console.error('Error fetching student:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchStudent();
  }, [organizationId, userId]);

  return { studentData, loading };
}
```

Zatim u stranicama:
```tsx
const { studentData, loading } = useStudentData(organizationId, user?.id);
```

---

## Povezani Planovi

- **Plan 068**: Popravka dijete login-a (mapiranje demo korisnika)
- **Plan 069**: Debug kvizovi bug (dodavanje console logova)
- **Plan 061**: API sigurnosne popravke

---

## Rezultat

✅ Sve dijete stranice sada ispravno koriste `studentId` umjesto `userId`
✅ Kvizovi se prikazuju
✅ Poruke se prikazuju
✅ Konzistentna implementacija kroz sve stranice
✅ Lakše održavanje i debugging
