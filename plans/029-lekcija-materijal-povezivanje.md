# Plan: Povezivanje Lekcija sa Materijalima

## Cilj
Omogućiti da lekcije budu klikabilne ako imaju povezan materijal (link, slika, PDF, tekst) tako da učenik može pogledati materijal direktno iz prikaza napretka.

## Trenutno Stanje

### Postojeća infrastruktura:
1. **LearningMaterial model** (Prisma) - već postoji sa tipovima: IMAGE, PDF, TEXT, LINK
2. **getMaterialsByLesson()** funkcija u `lib/db/materials.ts` - dohvaća materijale po lessonId
3. **ProgressByStepen komponenta** - prikazuje lekcije kao checkbox-e, bez podrške za materijale
4. **useMaterials hook** - za CRUD operacije sa materijalima

### Problem:
- Lekcije se prikazuju samo kao checkbox-i bez mogućnosti pregleda materijala
- Nema vizualne indikacije da lekcija ima povezan materijal
- Učenici ne mogu pristupiti materijalima iz prikaza napretka

## TODO Lista

- [ ] **1. Kreirati API endpoint za dohvatanje materijala po lekciji**
  - GET `/api/lessons/[id]/materials` - vraća materijale za specifičnu lekciju
  - Koristiti postojeću `getMaterialsByLesson` funkciju

- [ ] **2. Kreirati komponentu LessonMaterialViewer**
  - Dialog/Modal za prikaz materijala
  - Podrška za sve tipove: LINK (otvara u novom tabu), IMAGE (prikazuje sliku), PDF (prikazuje/download), TEXT (prikazuje tekst)
  - Prikazuje listu svih materijala ako ih ima više

- [ ] **3. Proširiti API za dohvat lekcija da uključi informaciju o materijalima**
  - Dodati polje `hasMaterials` ili `materialsCount` u response
  - Omogućiti frontend-u da zna koje lekcije imaju materijale

- [ ] **4. Ažurirati ProgressByStepen komponentu**
  - Dodati ikonu/indikator pored lekcija koje imaju materijale
  - Napraviti naziv lekcije klikabilnim ako ima materijale
  - Otvoriti LessonMaterialViewer na klik

- [ ] **5. Testiranje**
  - Provjeriti da se materijali ispravno prikazuju za sve tipove
  - Provjeriti da lekcije bez materijala nisu klikabilne
  - Testirati na dijete dashboardu

## Tehnički Detalji

### API Endpoint (GET /api/lessons/[id]/materials)
```typescript
// Response struktura
{
  lessonId: string;
  lessonTitle: string;
  materials: Array<{
    id: string;
    type: "IMAGE" | "PDF" | "TEXT" | "LINK";
    title: string;
    description?: string;
    content?: string;  // za TEXT ili LINK
    fileUrl?: string;  // za IMAGE ili PDF
  }>;
}
```

### Vizualni Indikator
- Ikona 📎 ili 📚 pored lekcija sa materijalima
- Hover efekat na klikabilnim lekcijama
- Različite boje za različite tipove materijala

### LessonMaterialViewer Props
```typescript
interface LessonMaterialViewerProps {
  lessonId: string;
  lessonTitle: string;
  isOpen: boolean;
  onClose: () => void;
  organizationId: string;
}
```

## Napomena
- Ne mijenjamo postojeću strukturu baze podataka
- Koristimo postojeće funkcije i hookove gdje je moguće
- Minimalne izmjene, fokus na jednostavnosti

## Review

### Implementirane promjene:

1. **API endpoint `/api/lessons/[id]/materials`** (`apps/web/app/api/lessons/[id]/materials/route.ts`)
   - Vraća sve materijale za specifičnu lekciju
   - Podržava filtriranje po organizationId

2. **LessonMaterialViewer komponenta** (`apps/web/components/shared/LessonMaterialViewer.tsx`)
   - Dialog za prikaz liste materijala lekcije
   - Podržava sve tipove: LINK (otvara u novom tabu), IMAGE (prikazuje sliku), PDF (download), TEXT (prikaz teksta)
   - Nested dialog za detaljan prikaz pojedinačnog materijala

3. **Prošireni API za lekcije** (`apps/web/app/api/lessons/route.ts`, `apps/web/lib/db/lessons.ts`)
   - Dodane funkcije `getLessonsWithMaterialsCount()` i `getLessonsByStepenWithMaterialsCount()`
   - Novi query parametar `includeMaterialsCount=true` vraća broj materijala za svaku lekciju

4. **Ažurirana ProgressByStepen komponenta** (`apps/web/components/shared/ProgressByStepen.tsx`)
   - Dodani propovi `lessonsWithMaterials` i `organizationId`
   - Svaka lekcija sa materijalima ima ikonu dokumenta (FileText) koja prikazuje broj materijala
   - Klik na ikonu otvara LessonMaterialViewer

5. **Mapiranje progress ključeva** (`apps/web/lib/utils/progress.ts`)
   - Dodana mapa `PROGRESS_KEY_TO_LESSON_TITLE` za povezivanje frontend progress ključeva sa naslovima lekcija u bazi

6. **Dijete page ažuriran** (`apps/web/app/org/[orgSlug]/dijete/page.tsx`)
   - Dodano dohvatanje lekcija sa brojem materijala
   - Prosleđeni novi propovi u ProgressByStepen

### Kako funkcioniše:
- Kada se učita dijete dashboard, sistem automatski dohvata lekcije za učenikov stepen sa informacijom o broju materijala
- Pored svake lekcije koja ima uploadovane materijale prikazuje se mala ikona dokumenta sa brojem
- Klik na ikonu otvara modal sa listom svih materijala za tu lekciju
- Korisnik može otvoriti link u novom tabu, pogledati sliku, preuzeti PDF ili pročitati tekstualni sadržaj
