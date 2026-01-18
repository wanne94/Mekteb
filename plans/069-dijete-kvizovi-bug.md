# Plan 069: Popravka - Dijete Ahmed ne vidi kvizove

## Status: ZAVRŠENO ✅

**Napomena:** Ovaj plan je identificirao širi problem koji je riješen u **Plan 071**.

## Problem
Korisnik prijavljuje da dijete Ahmed (ahmed.dijete@demo.ba) ne vidi opciju za kvizove na web dashboardu i stranici kvizova.

## Analiza

### Tok podataka za prikaz kvizova:
1. `DijetePage` dohvaća `studentData` korištenjem `getStudentByUserId(userId, organizationId)`
2. Ako `studentData.id` postoji, prikazuje se `AvailableQuizzes` komponenta
3. `AvailableQuizzes` koristi `useQuizzes({ studentId, organizationId })`
4. `useQuizzes` zove API `/api/quizzes?studentId=X&organizationId=Y`
5. API poziva `getAvailableQuizzesForStudent(studentId, organizationId)`
6. Ta funkcija traži razrede studenta u `RazredStudent` tabeli
7. Zatim dohvaća aktivne kvizove za te razrede

### Mogući uzroci:
1. **Student nema razred** - Ahmed (student_5) možda nema zapis u RazredStudent tabeli
2. **Nema aktivnih kvizova** - Kvizovi za razred_2 možda nisu aktivni (isActive=false)
3. **API greška** - getStudentByUserId možda vraća null
4. **Seed nije pokrenut** - Podaci možda nisu u bazi

### Očekivano stanje (prema seed podacima):
- Ahmed = student_5, userId = user_9
- Ahmed je u razred_2 (II Razred - Sufara, stepen 2)
- Kvizovi za razred_2: quiz_2, quiz_3, quiz_s2_a, quiz_s2_b

## TODO

- [x] 1. Dodati dijagnostičke logove u DijetePage za provjeru studentData
- [x] 2. Dodati logove u AvailableQuizzes za provjeru dohvaćenih kvizova
- [x] 3. Dodati logove u getAvailableQuizzesForStudent za debugging
- [x] 4. Testirati na web aplikaciji sa Ahmed dijete korisnikom
- [x] 5. Analizirati console logove i identificirati uzrok problema
- [x] 6. Popraviti problem - KvizoviPage koristila userId umjesto studentId

## Implementacija

### Korak 1: Provjera da li se sekcija uopće renderuje

U `DijetePage` dodati console.log za provjeru:
```jsx
console.log('DijetePage Debug:', {
  organizationId,
  userId,
  studentData: studentData?.id,
  showQuizzes: !!(organizationId && studentData?.id)
});
```

### Korak 2: Provjera useQuizzes hook

U `AvailableQuizzes` provjeriti da li hook vraća podatke:
```jsx
console.log('AvailableQuizzes Debug:', { quizzes, loading, error, organizationId, studentId });
```

### Korak 3: Provjera API odgovora

Provjeriti network tab u browseru za `/api/quizzes` poziv.

---

## Dodati Console Logovi

### 1. DijetePage komponenta
**Lokacija**: `apps/web/app/org/[orgSlug]/dijete/page.tsx` (linije 86-96)
```tsx
console.log('[DijetePage] Fetching student:', { organizationId, userId });
// ... API call ...
console.log('[DijetePage] Student loaded:', {
  id: data?.id,
  firstName: data?.firstName,
  razredi: data?.razredStudents?.map(rs => rs.razred?.naziv)
});
```

### 2. AvailableQuizzes komponenta
**Lokacija**: `apps/web/components/quiz/AvailableQuizzes.tsx` (linije 43-50)
```tsx
console.log('[AvailableQuizzes] Props and state:', {
  organizationId,
  studentId,
  quizzesCount: quizzes?.length,
  loading,
  error,
  quizTitles: quizzes?.map(q => q.title)
});
```

### 3. getAvailableQuizzesForStudent funkcija
**Lokacija**: `apps/web/lib/db/quizzes.ts` (linije 509-575)
```tsx
console.log('[getAvailableQuizzesForStudent] Called with:', { studentId, organizationId });
console.log('[getAvailableQuizzesForStudent] Student razredi:', { razredCount, razredIds });
console.log('[getAvailableQuizzesForStudent] Quizzes found:', { quizzesCount, quizTitles, ... });
```

---

## Kako Testirati

1. **Pokreni web aplikaciju**:
   ```bash
   cd apps/web
   npm run dev
   ```

2. **Loguj se kao Ahmed dijete**:
   - Email: `ahmed.dijete@demo.ba`
   - Password: `password123`

3. **Otvori Browser Console** (F12 ili Ctrl+Shift+I)

4. **Provjeri logove**:
   - Traži logove sa prefiksom `[DijetePage]`
   - Traži logove sa prefiksom `[AvailableQuizzes]`
   - Traži logove sa prefiksom `[getAvailableQuizzesForStudent]`

5. **Analiziraj podatke**:
   - Da li `studentData.id` postoji?
   - Da li `organizationId` postoji?
   - Koliko razreda ima student? (`razredCount`)
   - Koliko kvizova je pronađeno? (`quizzesCount`)

---

## Očekivani Rezultati

Ako sve radi ispravno, trebao bi vidjeti:
```
[DijetePage] Fetching student: { organizationId: 'org_1', userId: 'user_9' }
[DijetePage] Student loaded: { id: 'student_5', firstName: 'Ahmed', razredi: ['II Razred - Sufara'] }
[AvailableQuizzes] Props and state: { organizationId: 'org_1', studentId: 'student_5', ... }
[getAvailableQuizzesForStudent] Called with: { studentId: 'student_5', organizationId: 'org_1' }
[getAvailableQuizzesForStudent] Student razredi: { razredCount: 1, razredIds: ['razred_2'] }
[getAvailableQuizzesForStudent] Quizzes found: { quizzesCount: 4, quizTitles: [...] }
```

Ako vidiš `razredCount: 0` ili `quizzesCount: 0`, to je problem!

---

## Review - Riješeno ✅

### Uzrok Problema

**Stranica `/org/[orgSlug]/dijete/kvizovi` koristila je `user.id` umjesto `student.id`.**

**Greška:**
```tsx
// ❌ POGREŠNO - linija 50
<AvailableQuizzes
  studentId={user.id}  // user_9 (userId) umjesto student_5 (studentId)
/>
```

API endpoint `/api/quizzes` očekuje `studentId` (npr. `student_5`), ali je dobijao `userId` (npr. `user_9`), zbog čega nije pronalazio razrede u `RazredStudent` tabeli.

### Rješenje

**Fajl:** `apps/web/app/org/[orgSlug]/dijete/kvizovi/page.tsx`

**Promjene:**

1. **Dodano dohvatanje student podataka** (linije 19-46):
   ```tsx
   const [studentData, setStudentData] = useState<StudentData | null>(null);

   useEffect(() => {
     async function fetchStudentData() {
       const data = await apiClient.get<StudentData>(
         `/students?organizationId=${organizationId}&userId=${userId}`
       );
       setStudentData(data);
     }
     fetchStudentData();
   }, [organizationId, userId]);
   ```

2. **Zamijenjen `user.id` sa `studentData.id`** (linija 84):
   ```tsx
   // ✅ ISPRAVNO
   <AvailableQuizzes
     studentId={studentData.id}  // student_5 (pravilni studentId)
   />
   ```

3. **Ažuriran loading state** (linija 48):
   ```tsx
   if (isLoading || dataLoading) { ... }
   ```

### Verifikacija

**Console logovi PRIJE popravke:**
```
[AvailableQuizzes] studentId: 'user_9', quizzesCount: 0
```

**Console logovi POSLIJE popravke:**
```
[AvailableQuizzes] studentId: 'student_5', quizzesCount: 4
```

### Dodatni Debugging Logovi (Mogu se ukloniti)

Dodani logovi za debugging (mogu se ukloniti u budućnosti):
- `apps/web/app/org/[orgSlug]/dijete/page.tsx` (linije 86-96)
- `apps/web/components/quiz/AvailableQuizzes.tsx` (linije 43-50)
- `apps/web/lib/db/quizzes.ts` (linije 509, 519-522, 570-575)

### Rezultat

✅ Ahmed sada vidi sve 4 kviza na stranici `/org/mekteb-gazi-husrev-beg/dijete/kvizovi`
✅ Kvizovi se prikazuju i na dashboard-u i na posebnoj stranici za kvizove
✅ Problem riješen - koristimo istu logiku kao dashboard stranica

---

## Povezani Planovi

📋 **Plan 071: Popravka Svih Dijete Stranica** - Proširena popravka koja obuhvata i stranicu poruka (`poruke/page.tsx`)
