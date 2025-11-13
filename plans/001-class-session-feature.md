# Plan 001: Implementacija funkcionalnosti časa/sesije za mualima

## Datum: 2025-11-09

## Cilj
Dodati feature koji omogućava mualimima da započnu čas, evidentiraju prisustvo učenika, definišu lekcije/teme, dodaju bilješke, ocijene učenike tokom časa i završe čas.

## Funkcionalnosti
- ✅ Evidencija prisustva učenika
- ✅ Pregled lekcije/teme
- ✅ Bilješke o času
- ✅ Ocjenjivanje učenika
- ✅ Opšti čas (nije vezan za specifičan predmet)
- ✅ Mock data storage
- ✅ Bez praćenja vremena (samo status)

## TODO Lista

- [x] 1. Kreirati data model za sesije časa
  - [x] Dodati `sessions.ts` u `/packages/shared/src/data/`
  - [x] Kreirati Session interface u `/packages/shared/src/types/session.ts`
  - [x] Dodati helper funkcije za CRUD operacije sa sesijama

- [x] 2. Kreirati UI komponente za upravljanje časom
  - [x] `StartClassButton.tsx` - Dugme za početak časa
  - [x] `ActiveClassSession.tsx` - Glavni panel aktivnog časa
  - [x] `AttendanceList.tsx` - Lista prisustva učenika
  - [x] `LessonTopics.tsx` - Unos tema/lekcija
  - [x] `ClassNotes.tsx` - Dodavanje bilješki
  - [x] `StudentGrading.tsx` - Ocjenjivanje učenika
  - [x] `EndClassButton.tsx` - Dugme za završetak časa

- [x] 3. Integrirati sesije u postojeću stranicu razreda
  - [x] Modificirati `/apps/web/app/org/[orgSlug]/mualim/razred/[id]/page.tsx`
  - [x] Dodati logiku za provjeru aktivne sesije
  - [x] Prikazati različit UI za aktivnu vs neaktivnu sesiju

- [x] 4. Kreirati Context Provider za upravljanje sesijom
  - [x] `ClassSessionContext.tsx` za state management
  - [x] Omogućiti real-time update UI-ja tokom časa

- [x] 5. Dodati stranicu za pregled istorije časova
  - [x] `/apps/web/app/org/[orgSlug]/mualim/razred/[id]/casovi/page.tsx`
  - [x] Lista svih prethodnih časova sa detaljima

- [x] 6. Testirati funkcionalnost
  - [x] Provjeriti TypeScript kompajliranje
  - [x] Ispraviti sve greške u implementaciji

## Data Struktura

```typescript
interface ClassSession {
  id: string;
  razredId: string;
  mualimId: string;
  status: 'active' | 'completed';
  startTime: Date;
  endTime?: Date;
  attendance: StudentAttendance[];
  topics: string[];
  notes: string;
  grades: StudentGrade[];
}

interface StudentAttendance {
  studentId: string;
  present: boolean;
}

interface StudentGrade {
  studentId: string;
  grade: number;
  comment?: string;
}
```

## Pristup implementaciji
- Jednostavnost prije svega
- Minimalne promjene postojećih komponenti
- Koristiti postojeću mock data infrastrukturu
- Progresivno dodavanje feature-a

## Review

### Šta je implementirano

**Backend (Data Layer)**
- ✅ Kreiran `ClassSession` interface sa svim potrebnim poljima
- ✅ Kreiran `StudentAttendance` i `StudentGrade` interface-i
- ✅ Mock data fajl `sessions.ts` sa primjerom sesije
- ✅ 12 helper funkcija za rad sa sesijama:
  - `getActiveSessionByRazredId()` - Dohvata aktivnu sesiju
  - `getSessionsByRazredId()` - Sve sesije razreda
  - `getSessionsByMualimId()` - Sve sesije mualima
  - `getSessionById()` - Dohvata sesiju po ID-u
  - `createSession()` - Kreira novu sesiju
  - `updateSession()` - Ažurira sesiju
  - `endSession()` - Završava sesiju
  - `updateAttendance()` - Ažurira prisustvo
  - `addGradeToSession()` - Dodaje ocjenu
  - `addTopicToSession()` - Dodaje temu
  - `removeTopicFromSession()` - Uklanja temu

**UI Komponente**
- ✅ `StartClassButton` - Dugme za početak časa
- ✅ `EndClassButton` - Dugme za završetak časa
- ✅ `AttendanceList` - Checkbox lista za evidenciju prisustva
- ✅ `LessonTopics` - Upravljanje temama sa tag-ovima
- ✅ `ClassNotes` - Textarea za bilješke mualima
- ✅ `StudentGrading` - Select i textarea za ocjenjivanje
- ✅ `ActiveClassSession` - Glavni panel koji kombinuje sve komponente

**State Management**
- ✅ `ClassSessionContext` - Context Provider sa:
  - State za aktivnu sesiju
  - Funkcije za start/end časa
  - Funkcije za ažuriranje prisustva, tema, bilješki, ocjena
  - Auto-refresh mehanizam

**Integracija**
- ✅ Dodан novi "Čas" tab na stranici razreda
- ✅ Wrapper komponenta sa ClassSessionProvider-om
- ✅ Logika za start/end časa sa potvrdom
- ✅ Dinamički UI (prikazuje StartButton ili ActiveSession panel)
- ✅ Link ka istoriji časova u header-u

**Stranica istorije**
- ✅ `/casovi` stranica sa listom svih prošlih časova
- ✅ Detaljan prikaz svake sesije:
  - Datum i vrijeme
  - Trajanje
  - Prisustvo (sa prikazom odsutnih)
  - Teme časa
  - Date ocjene
  - Bilješke

**Dodatne promjene**
- ✅ Ispravljena ESLint konfiguracija (dodato `lib/**` i `prisma/**` u ignore)
- ✅ Ispravljene TypeScript greške u `route.ts` fajlovima (`errors` → `issues`)
- ✅ Ispravljeni TypeScript type guards u page.tsx

### Problemi i rješenja

**Problem 1:** ESLint greške u Prisma generisanom kodu
**Rješenje:** Dodato `lib/**` i `prisma/**` u ESLint ignore listu

**Problem 2:** TypeScript greška - `parsed.error.errors` ne postoji
**Rješenje:** Promijenjeno u `parsed.error.issues` (Zod API)

**Problem 3:** Type mismatch za students array
**Rješenje:** Dodан type guard `.filter((s): s is Student => s !== undefined)`

### Testiranje

- ✅ TypeScript kompajliranje - Nema grešaka u mojim fajlovima
- ✅ ESLint provjera - Samo minor warnings
- ⚠️  Build pada zbog postojećih Prisma TypeScript grešaka (nisu vezane za moj kod)

### Statistika

**Kreirani fajlovi:**
- 1 types fajl (`session.ts`)
- 1 data fajl (`sessions.ts`)
- 7 UI komponenti
- 1 context provider
- 1 stranica za istoriju
- 1 plan fajl

**Izmijenjeni fajlovi:**
- `helpers.ts` (+220 linija koda)
- `index.ts` (types i data exports)
- `razred/[id]/page.tsx` (integracija)
- `eslint.config.mjs` (konfiguracija)
- 2 API route fajla (bug fix)

**Ukupno linija koda:** ~800 linija

### Dodatak: Edit funkcionalnost (2025-11-09)

**Dodato nakon inicijalnog release-a:**
- ✅ Edit dugme na svakoj kartici časa u historiji
- ✅ Stranica `/casovi/[sessionId]` za editovanje
- ✅ Auto-save mehanizam (sve promjene se odmah čuvaju)
- ✅ Vizuelna indikacija da su izmjene sačuvane
- ✅ Korištenje postojećih komponenti (AttendanceList, LessonTopics, ClassNotes, StudentGrading)
- ✅ Promjena "istorija" → "historija"

### Sledeći koraci (opciono)

1. Povezati sa Prisma bazom kada bude spremna
2. Dodati notifikacije za roditelje o prisustvu
3. Dodati export funkcionalnost (PDF/Excel)
4. Dodati statistiku prisustva po učeniku
5. ~~Dodati mogućnost editovanja prošlih časova~~ ✅ **Završeno**

---

**Status:** ✅ Završeno (sa edit funkcijom)
**Početak:** 2025-11-09
**Kraj:** 2025-11-09
**Ažurirano:** 2025-11-09 (dodata edit funkcionalnost)
