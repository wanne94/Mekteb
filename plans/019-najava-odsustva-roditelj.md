# Plan: Najava Odsustva Djeteta od Strane Roditelja

## Opis
Implementacija featurea koji omogućava roditeljima da najave odsustvo svog djeteta za određeni dan (nedjelja - dan kada su časovi).

## Analiza

### Trenutno stanje:
- Ne postoji model za praćenje odsustva u bazi
- Roditelj ima pristup svojoj djeci preko `Parent.children` relacije
- Časovi su samo nedjeljom
- Postoji sistem za praćenje prisustva tokom časa (`AttendanceList.tsx`) ali nije perzistiran u bazi

### Potrebne izmjene:

## TODO Lista

### 1. Database Schema
- [x] Kreirati novi `Odsustvo` model u Prisma schemi sa poljima:
  - `id` - UUID
  - `studentId` - veza na Student
  - `parentId` - veza na Parent
  - `organizationId` - veza na Organization
  - `datum` - DateTime (dan odsustva)
  - `razlog` - String (opcionalno, razlog odsustva)
  - `status` - Enum (NAJAVLJENO, EVIDENTIRANO)
  - `createdAt`, `updatedAt` - timestamps
- [x] Pokrenuti `npx prisma db push` za ažuriranje baze

### 2. Database Helpers
- [x] Kreirati `/apps/web/lib/db/odsustva.ts` sa funkcijama:
  - `getOdsustva(filter)` - dohvati odsustva sa filterima
  - `getOdsustvoById(id, organizationId)` - jedno odsustvo
  - `createOdsustvo(data)` - kreiraj najavu
  - `deleteOdsustvo(id, organizationId)` - otkaži najavu

### 3. API Routes
- [x] Kreirati `/apps/web/app/api/odsustva/route.ts`:
  - GET - lista odsustva (filtrirano po studentId, parentId, datum)
  - POST - kreiranje nove najave odsustva
- [x] Kreirati `/apps/web/app/api/odsustva/[id]/route.ts`:
  - GET - pojedinačno odsustvo
  - DELETE - brisanje/otkazivanje najave

### 4. React Hook
- [x] Kreirati `/apps/web/hooks/useOdsustva.ts`:
  - Funkcije za dohvat, kreiranje i brisanje odsustva
  - Pratiti pattern iz `useNotes.ts`

### 5. UI Komponente za Roditelja
- [x] Kreirati komponentu `NajaviOdsustvoDialog.tsx` u `/apps/web/components/shared/`:
  - Dropdown za odabir djeteta (ako ima više djece)
  - Date picker za odabir datuma (samo nedjelje)
  - Opciono polje za razlog
  - Dugme za potvrdu
- [x] Dodati sekciju na roditelj dashboard (`/apps/web/app/org/[orgSlug]/roditelj/page.tsx`):
  - Prikaz najavljenih odsustva
  - Dugme za novu najavu
  - Mogućnost otkazivanja postojeće najave

### 6. Prikaz za Mualima
- [x] Na stranici razreda prikazati najave odsustva za taj dan
  - Jednostavan indikator pored učenika koji ima najavljeno odsustvo

## Review

### Sažetak promjena:

**Dodani novi fajlovi:**
- `apps/web/prisma/schema.prisma` - Dodan `Odsustvo` model i `OdsustvoStatus` enum
- `apps/web/lib/db/odsustva.ts` - Database helper funkcije
- `apps/web/app/api/odsustva/route.ts` - API rute za GET i POST
- `apps/web/app/api/odsustva/[id]/route.ts` - API rute za GET i DELETE po ID-u
- `apps/web/hooks/useOdsustva.ts` - React hook za upravljanje odsustvi
- `apps/web/components/shared/NajaviOdsustvoDialog.tsx` - Dialog za najavu odsustva
- `apps/web/components/ui/tooltip.tsx` - Tooltip komponenta (shadcn)

**Izmijenjeni fajlovi:**
- `apps/web/hooks/index.ts` - Dodan export za useOdsustva
- `apps/web/app/org/[orgSlug]/roditelj/page.tsx` - Dodana sekcija za najavu odsustva
- `apps/web/components/dashboard/mualim/ClassStudentsTab.tsx` - Dodan indikator odsustva pored učenika

### Funkcionalnosti:
1. **Roditelj može:**
   - Vidjeti listu najavljenih odsustva za svoju djecu
   - Najaviti novo odsustvo (bira dijete, datum - samo nedjelje, opcioni razlog)
   - Otkazati postojeću najavu odsustva

2. **Mualim može:**
   - Vidjeti badge "Odsustvo" pored učenika koji ima najavljeno odsustvo
   - Hover tooltip prikazuje detalje (datum i razlog)

### Napomene:
- Calendar komponenta filtrira datume tako da se mogu birati samo nedjelje
- Maksimalno 4 nedjelje unaprijed za najavu
- Unique constraint na (studentId, datum) sprečava duplikate
- Status odsustva može biti NAJAVLJENO ili EVIDENTIRANO (za buduće korištenje)

---

**Datum kreiranja:** 2025-11-27
**Status:** Završeno
