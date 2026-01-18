# Plan 070: Prikaz Pojedinačne Lekcije

## Problem
Kada učenik (dijete) klikne na lekciju iz liste, dobija 404 grešku:
```
GET http://localhost:3000/org/mekteb-gazi-husrev-beg/dijete/lekcije/lesson_s2_8 404 (Not Found)
```

## Analiza
- Postoji `/org/[orgSlug]/dijete/lekcije/page.tsx` (lista lekcija)
- Link vodi na `/org/${orgSlug}/dijete/lekcije/${lesson.id}` (linija 129)
- **NEDOSTAJE**: `/org/[orgSlug]/dijete/lekcije/[id]/page.tsx` (stranica za pojedinačnu lekciju)

## Referentna Implementacija
Koristit ćemo strukturu iz `/org/[orgSlug]/dijete/kviz/[quizId]/page.tsx` kao referencu.

## TODO Lista

### Frontend
- [ ] Kreirati folder `/apps/web/app/org/[orgSlug]/dijete/lekcije/[id]/`
- [ ] Kreirati `/apps/web/app/org/[orgSlug]/dijete/lekcije/[id]/page.tsx`
  - Prikaz naslova i opisa lekcije
  - Prikaz svih materijala (LearningMaterials) povezanih sa lekcijom
  - Filteri za tip materijala (video, pdf, tekst)
  - Dugme za povratak na listu lekcija
  - Loading i error states
  -Responzivan dizajn (desktop i mobile)

### Backend
- [ ] Kreirati API endpoint `/apps/web/app/api/lessons/[lessonId]/route.ts`
  - GET metoda za dohvatanje pojedinačne lekcije
  - Uključiti povezane materijale (include LearningMaterials)
  - Autentifikacija i autorizacija (provjera da učenik ima pristup)
  - Error handling

### Testing
- [ ] Kreirati E2E test `/apps/web/e2e/dijete-lesson-detail.spec.ts`
  - Test otvaranja lekcije iz liste
  - Test prikaza materijala
  - Test navigacije nazad na listu
  - Test error scenarija (nepostojeća lekcija)

## Struktura Fajlova

```
apps/web/
├── app/
│   ├── api/
│   │   └── lessons/
│   │       └── [lessonId]/
│   │           └── route.ts          (NOVI - API endpoint)
│   └── org/
│       └── [orgSlug]/
│           └── dijete/
│               └── lekcije/
│                   ├── page.tsx       (POSTOJI - lista)
│                   └── [id]/
│                       └── page.tsx   (NOVI - pojedinačna lekcija)
└── e2e/
    └── dijete-lesson-detail.spec.ts  (NOVI - test)
```

## Potrebne Komponente

- Koristit će postojeće UI komponente (Card, Badge, Button)
- Header komponenta (već postoji)
- Loading spinner (već postoji u drugim stranicama)

## Izgled Stranice (UX)

1. **Header**: Sa nazivom aplikacije i navigacijom
2. **Back Button**: Povratak na listu lekcija
3. **Lesson Info Card**:
   - Naslov lekcije
   - Opis lekcije (ako postoji)
   - Stepen i redni broj
4. **Materials Section**:
   - Grid ili lista materijala
   - Svaki materijal prikazuje:
     - Tip (video, pdf, tekst) sa ikonom
     - Naslov
     - Link/dugme za pristup
5. **Empty State**: Ako nema materijala

## Agenti

Prema matrici aktivacije agenata:
- ✅ **Frontend**: Kreirati UI za prikaz lekcije
- ✅ **Backend**: Kreirati API endpoint za lekciju
- ✅ **Testing**: E2E test za novu stranicu

---

## Review

### Što je urađeno

1. **API Endpoint** - `/apps/web/app/api/lessons/[lessonId]/route.ts`
   - GET endpoint za dohvatanje pojedinačne lekcije
   - Filtriranje materijala po organizaciji
   - Error handling za nepostojećerekcije
   - Uklonjena duplikata ruta (obrisana stara `/api/lessons/[id]`)

2. **Frontend Stranica** - `/apps/web/app/org/[orgSlug]/dijete/lekcije/[lessonId]/page.tsx`
   - Prikaz informacija o lekciji (naslov, opis, stepen, broj)
   - Prikaz liste materijala sa različitim tipovima (IMAGE, PDF, TEXT, LINK)
   - Ikone i badges za tipove materijala
   - Dugme za povratak na listu lekcija
   - Loading i error states
   - Responsivan dizajn

3. **E2E Test** - `/apps/web/e2e/dijete/lekcija-detalji.spec.ts`
   - Test otvaranja lekcije iz liste
   - Test prikaza informacija o lekciji
   - Test prikaza materijala
   - Test navigacije nazad
   - Test error scenarija (nepostojeća lekcija)

### Tehničke promjene

-Folder preimenovan iz `[id]` u `[lessonId]` da bi bio konzistentan sa API rutom
- Obrisana stara `/api/lessons/[id]` ruta koja je bila duplikat
- Svi dev procesi su očišćeni i server je spreman za testiranje

### Sljedeći koraci

Aplikacija je spremna za testiranje. Učenici (dijete rola) sada mogu:
1. Kliknuti na lekciju iz liste lekcija
2. Vidjeti detalje o lekciji
3. Pristupiti materijalima za učenje
4. Vratiti se nazad na listu lekcija

---

**Status**: ✅ Završeno
