# Plan 018: Refaktorisanje i Optimizacija Projekta

## Sažetak Analize

Projekat **Mekteb** ima dobru arhitekturu i solidne temelje, ali postoji značajna dupliciranost koda koja utiče na održivost. Evo prioritetiziranih prijedloga za poboljšanje:

---

## TIER 1: KRITIČNO (Uraditi Odmah)

### 1.1 Ukloniti backup fajlove
- [x] Obrisati sve `*.backup` fajlove (~15 fajlova)
- **Razlog**: Zbunjuju, povećavaju veličinu repozitorijuma
- **Vrijeme**: 5 minuta
- **Fajlovi**:
  - `apps/web/app/login/page-old.tsx.backup`
  - `apps/web/app/org/[orgSlug]/mualim/page.tsx.backup`
  - `apps/web/components/dashboard/mualim/*.backup` (8+ fajlova)

### 1.2 Ukloniti console.log/console.error iz produkcijskog koda
- [x] `apps/web/middleware.ts` - linija 16
- [x] `apps/web/lib/db/statistics.ts` - linija 58
- [x] `apps/web/app/api/auth/session/route.ts` - linija 19
- [x] `apps/web/lib/db/users.ts` - 5 lokacija
- [x] `apps/web/lib/db/materials.ts` - 6 lokacija
- **Razlog**: Performanse, sigurnost (moguće curenje podataka)
- **Vrijeme**: 1 sat

### 1.3 Zamijeniti `any` tipove pravim TypeScript tipovima
- [x] `apps/web/auth.config.ts` - linija 102: `token.memberships as any` → uklonjen cast
- [x] API route error handleri: `catch (error: any)` → `catch (error)` sa `error instanceof Error`
- [x] `apps/web/app/org/[orgSlug]/mualim/razred/[id]/page.tsx`: `students as any` → uklonjen cast
- [x] `apps/web/lib/db/materials.ts`: `where: any` → `Prisma.LearningMaterialWhereInput`
- [x] `apps/web/lib/db/statistics.ts`: `completions: any[]` → proper type
- [x] `apps/web/components/class-session/*.tsx`: Kreiran generički `StudentBase` tip
- **Razlog**: Type safety, prevencija runtime grešaka
- **Vrijeme**: 2-3 sata
- **Lokacije**: 14+ mjesta - **SVE POPRAVLJENO**

---

## TIER 2: VISOKI PRIORITET (Uraditi Ove Sedmice)

### 2.1 Razbiti velike komponente na manje
- [ ] `apps/web/app/org/[orgSlug]/moderator/razredi/[id]/page.tsx` - **900 linija** (KRITIČNO)
  - Izdvojiti: RazredHeader, RazredStudentsList, RazredSubjects, RazredStatistics
- [ ] `apps/web/components/forms/EnrollStudentForm.tsx` - **679 linija**
  - Izdvojiti: PersonalInfoStep, ParentInfoStep, ClassSelectionStep, FormNavigation
- [ ] `apps/web/components/dashboard/mualim/MessagesTab.tsx` - 459 linija
- [ ] `apps/web/components/dashboard/mualim/ClassStudentsTab.tsx` - 428 linija
- **Razlog**: Single Responsibility Principle, lakše testiranje i održavanje
- **Vrijeme**: 8-10 sati

### 2.2 Kreirati Hook Factory za smanjenje duplikacije
- [ ] Kreirati `apps/web/hooks/useGenericFetch.ts`
- [ ] Refaktorisati 16 hookova da koriste factory
- **Trenutno**: ~1,400 linija koda u hookovima
- **Poslije**: ~500 linija + 16 tankih wrapper hookova
- **Ušteda**: ~60% koda
- **Vrijeme**: 4-6 sati

**Primjer implementacije:**
```typescript
// hooks/useGenericFetch.ts
export function useGenericFetch<T>(endpoint: string, options?: Options) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // ... zajednička logika
}

// hooks/useStudents.ts - sada samo 5 linija
export function useStudents(options) {
  return useGenericFetch<Student>('/students', options);
}
```

### 2.3 Kreirati Database Helper funkcije
- [ ] Kreirati `apps/web/lib/db/helpers.ts` sa generičkim CRUD funkcijama
- [ ] Refaktorisati 8 db fajlova da koriste helpere
- **Trenutno**: ~1,761 linija u `/lib/db/`
- **Poslije**: ~800 linija
- **Ušteda**: ~40% koda
- **Vrijeme**: 6-8 sati

**Primjer implementacije:**
```typescript
// lib/db/helpers.ts
export function createCrudFunctions<T>(model: any, modelName: string) {
  return {
    getById: async (id: string, orgId: string) => { /* generic */ },
    update: async (id: string, orgId: string, data: any) => { /* generic */ },
    delete: async (id: string, orgId: string) => { /* generic */ },
  };
}
```

---

## TIER 3: SREDNJI PRIORITET (Uraditi Ovaj Sprint)

### 3.1 Dodati Zod validaciju na sve API rute
- [ ] Kreirati `apps/web/lib/validation/schemas/` folder
- [ ] Dodati schema za svaki entitet (student, parent, mualim, etc.)
- [ ] Validirati sve request body-je u API rutama
- **Razlog**: Sigurnost, konzistentnost podataka
- **Vrijeme**: 6-8 sati
- **Fajlovi**: 30+ API ruta

### 3.2 Riješiti TODO komentare
- [ ] `apps/web/app/org/[orgSlug]/mualim/razred/[id]/oblast/[oblastNaziv]/predmet/[subjectId]/page.tsx`
  - `mualimId={1} // TODO: Get from auth context` → Dohvatiti iz auth konteksta
- [ ] `apps/web/app/org/[orgSlug]/mualim/razred/[id]/page.tsx`
  - `// TODO: Implement filtering` → Implementirati filtriranje
- [ ] `apps/web/app/org/[orgSlug]/mualim/page.tsx`
  - `// TODO: Properly fetch mualim record` → Pravilno dohvatiti mualim zapis
- [ ] `apps/web/app/super-admin/organizations/new/page.tsx`
  - `// TODO: Add actual API call` → Dodati pravi API poziv
- **Vrijeme**: 4-6 sati

### 3.3 Dodati sanitizaciju unosa
- [ ] Kreirati `apps/web/lib/utils/sanitize.ts`
- [ ] Sanitizirati sve korisničke unose prije upisa u bazu
- **Razlog**: Zaštita od XSS i injection napada
- **Vrijeme**: 3-4 sata

### 3.4 Standardizirati error handling u API rutama
- [ ] Kreirati wrapper funkciju za API rute
- [ ] Konzistentno logiranje grešaka
- [ ] Standardni format error response-a
- **Vrijeme**: 3-4 sata

---

## TIER 4: NISKI PRIORITET (Nice to Have)

### 4.1 Implementirati Logger konzistentno
- [ ] Zamijeniti sve console.log sa logger utility-jem
- [ ] Centralizirano logiranje
- **Vrijeme**: 2-3 sata

### 4.2 Dodati validaciju environment varijabli
- [ ] Kreirati `apps/web/lib/validation/env.ts`
- [ ] Validirati env varijable pri pokretanju aplikacije
- **Vrijeme**: 1-2 sata

### 4.3 Konfigurabilan API timeout
- [ ] `apps/web/lib/api/client.ts` - Dozvoliti timeout po request-u
- **Vrijeme**: 1 sat

### 4.4 Dodati paginaciju na liste
- [ ] `/api/students`, `/api/parents`, etc.
- **Razlog**: Performanse sa većim datasetovima
- **Vrijeme**: 4-6 sati

---

## Procjena Uštede Koda

| Kategorija | Trenutno | Poslije | Ušteda |
|------------|----------|---------|--------|
| Hooks | ~1,400 linija | ~500 linija | 64% |
| Database | ~1,761 linija | ~800 linija | 55% |
| Komponente | ~2,500 linija | ~2,000 linija | 20% |
| **UKUPNO** | ~5,661 linija | ~3,300 linija | **42%** |

---

## Preporučeni Redoslijed Izvršenja

1. **Dan 1**: Tier 1 (Kritično) - ~4 sata
2. **Dan 2-3**: Tier 2.2 Hook Factory - ~6 sati
3. **Dan 4-5**: Tier 2.3 Database Helpers - ~6 sati
4. **Dan 6-7**: Tier 2.1 Razbijanje velikih komponenti - ~10 sati
5. **Dan 8-9**: Tier 3 (Validacija, TODO-ovi) - ~12 sati
6. **Dan 10+**: Tier 4 (Po potrebi)

---

## Review Sekcija

### Tier 1 - ZAVRŠENO (27.11.2024)

**1.1 Backup fajlovi:**
- Obrisano 12 `.backup` fajlova iz repozitorijuma
- Lokacije: `.claude/`, `packages/shared/`, `apps/web/app/`, `apps/web/components/`

**1.2 Console statements:**
- Uklonjeno 14+ `console.log`/`console.error` iz produkcijskog koda
- Fajlovi: `middleware.ts`, `statistics.ts`, `session/route.ts`, `users.ts`, `materials.ts`

**1.3 TypeScript `any` tipovi:**
- Popravljeno 20+ lokacija sa `any` tipovima
- Promjene:
  - API rute: `catch (error: any)` → `catch (error)` + `error instanceof Error` type guard
  - `auth.config.ts`: Uklonjen `as any` cast za memberships
  - `materials.ts`: `any` → `Prisma.LearningMaterialWhereInput`
  - `statistics.ts`: `any[]` → `CompletionWithSubject[]`
  - Class session komponente: Kreiran generički `StudentBase` interfejs za kompatibilnost između tipova
  - Komponente: 6 fajlova sa `error: any` → proper error handling

**Ukupan uticaj:**
- Poboljšana type safety kroz cijeli projekat
- Uklonjena konfuzija sa backup fajlovima
- Eliminisan potencijalni sigurnosni rizik od console logiranja

---

**Napomena**: Ovaj plan je baziran na detaljnoj analizi cjelokupnog projekta. Svaka stavka može biti prilagođena prema prioritetima tima.
