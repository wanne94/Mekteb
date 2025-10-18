# Plan: Reorganizacija sistema - Razredi > Oblasti > Predmeti > Položeni učenici

## Datum: 2025-10-18

## Cilj
Reorganizovati sistem evidentiranja položenih predmeta kroz hijerarhiju:
1. Mualim ulazi u svoj razred
2. Razred ima oblasti koje mualim može dodavati i mijenjati
3. Svaka oblast sadrži predmete
4. Kada mualim ude u predmet, može označiti učenike iz tog razreda koji su položili predmet

## Analiza trenutnog stanja

### Što već postoji:
- ✅ `Razred` interface sa poljima `oblasti: string[]` i `subjectIds: number[]`
- ✅ Stranica `/app/mualim/razred/[id]/page.tsx` za pregled razreda
- ✅ `SubjectCompletion` sistem za evidentiranje položenih predmeta
- ✅ Helper funkcije za rad sa položenim predmetima

### Što nedostaje:
- ❌ UI za dodavanje i izmjenu oblasti u razredu
- ❌ Jasna struktura koja povezuje oblast sa predmetima
- ❌ Stranica za pregled oblasti unutar razreda
- ❌ Stranica za pregled predmeta unutar oblasti
- ❌ Stranica za označavanje položenih učenika specifično za razred/predmet

## Novi koncept

### Struktura podataka:

```
Razred "Razred A - Početnici"
├── Oblast 1: "Teuhid"
│   ├── Predmet: Akida
│   └── Učenici koji su položili Akidu u ovoj oblasti
├── Oblast 2: "Abdest i namaz"
│   ├── Predmet: Fikh
│   └── Učenici koji su položili Fikh u ovoj oblasti
├── Oblast 3: "Lijepo ponašanje"
│   └── Predmet: Ahlak
└── Oblast 4: "Život Poslanika ﷺ"
    └── Predmet: Sira
```

### User Flow:

1. **Mualim** otvara `/mualim/razred/1` (svoj razred)
2. Vidi listu **oblasti** koje postoje u razredu
3. Može **dodati novu oblast** ili **urediti postojeću**
4. Klikne na oblast "Teuhid" → otvara se `/mualim/razred/1/oblast/teuhid`
5. Vidi **predmete** koji se predaju u toj oblasti (npr. Akida)
6. Klikne na predmet "Akida" → otvara se `/mualim/razred/1/oblast/teuhid/predmet/1`
7. Vidi listu **učenika iz razreda** sa checkboxima
8. Označava učenike koji su **položili Akidu** u okviru oblasti "Teuhid"
9. Klikne "Sačuvaj" → učenici se označavaju kao da su položili predmet

## To-Do Lista

### 1. Ažurirati data model za oblasti i predmete
**Status:** ⏳ Pending
**Detalji:**
- [ ] Kreirati `OblastPredmet` interface:
  - `oblastNaziv: string` - naziv oblasti (npr. "Teuhid")
  - `subjectId: number` - ID predmeta koji se predaje u toj oblasti
  - `opis?: string` - opis oblasti (opcionalno)

- [ ] Ažurirati `Razred` interface:
  - Zamijeniti `oblasti: string[]` sa `oblastiPredmeti: OblastPredmet[]`
  - Ili zadržati `oblasti: string[]` i dodati mapu koja povezuje oblast sa predmetima

- [ ] Ažurirati mock podatke u `razredi` array-u sa novom strukturom

### 2. Dodati UI za upravljanje oblastima u razredu
**Status:** ⏳ Pending
**Fajl:** `/app/mualim/razred/[id]/page.tsx`
**Detalji:**
- [ ] Prikazati listu oblasti u razredu
- [ ] Dugme "➕ Dodaj oblast" koje otvara dialog
- [ ] Dialog za dodavanje oblasti:
  - Input za naziv oblasti
  - Dropdown za odabir predmeta koji se predaje u toj oblasti
  - Textarea za opis (opcionalno)

- [ ] Za svaku oblast prikazati:
  - Naziv oblasti
  - Predmet koji se predaje
  - Broj učenika koji su položili
  - Dugme "Uredi" i "Obriši"

- [ ] Dialog za uređivanje oblasti (isti kao dodavanje)

- [ ] Funkcionalnost brisanja oblasti sa potvrdom

### 3. Kreirati stranicu za pregled oblasti
**Status:** ⏳ Pending
**Fajl:** `/app/mualim/razred/[id]/oblast/[oblastNaziv]/page.tsx`
**Detalji:**
- [ ] Header sa nazivom oblasti i razreda
- [ ] Opis oblasti (ako postoji)
- [ ] Lista predmeta koji se predaju u toj oblasti
- [ ] Za svaki predmet prikazati:
  - Ikona i naziv predmeta
  - Broj učenika koji su položili
  - Procenat učenika koji su položili (od ukupno u razredu)
  - Dugme "Označi položene učenike"

- [ ] Link nazad na razred

### 4. Kreirati stranicu za označavanje položenih učenika po razredu/oblasti/predmetu
**Status:** ⏳ Pending
**Fajl:** `/app/mualim/razred/[id]/oblast/[oblastNaziv]/predmet/[subjectId]/page.tsx`
**Detalji:**
- [ ] Breadcrumb: Razred → Oblast → Predmet
- [ ] Header sa nazivom predmeta i oblasti
- [ ] Lista učenika iz razreda sa:
  - Checkbox za svaki učenik
  - Ime i prezime
  - Status indikator:
    - ✓ Položio (zeleno) - već označen
    - ⚠️ Može polagati (žuto) - ispunjava uslove
    - ✗ Ne može još (crveno) - ne ispunjava uslove

- [ ] Dugmad "Označi sve dostupne" i "Poništi sve"

- [ ] Forma za unos rezultata (opciono za sve odjednom):
  - Ocjena (dropdown)
  - Konačan rezultat (%)
  - Napomene

- [ ] Dugme "Sačuvaj" koje:
  - Označava odabrane učenike kao da su položili predmet
  - Kreira notifikacije za učenike i roditelje
  - Automatski provjera da li mogu biti promovisani

### 5. Ažurirati mualim razred dashboard
**Status:** ⏳ Pending
**Fajl:** `/app/mualim/razred/[id]/page.tsx`
**Detalji:**
- [ ] Dodati sekciju "Oblasti i predmeti"
- [ ] Grid prikaz oblasti kao kartice
- [ ] Svaka kartica prikazuje:
  - Naziv oblasti
  - Predmet(i) koji se predaju
  - Progress bar (koliko učenika položilo)
  - Dugme "Otvori oblast"

- [ ] Dugme "➕ Dodaj novu oblast" na vrhu sekcije

- [ ] Empty state ako nema oblasti

### 6. Kreirati helper funkcije za rad sa oblastima
**Status:** ⏳ Pending
**Fajl:** `lib/mockData.ts`
**Detalji:**
- [ ] `addOblastToClass(classId, oblastNaziv, subjectId, opis?)` - dodaje oblast u razred
- [ ] `updateOblast(classId, oldNaziv, newNaziv, subjectId, opis?)` - ažurira oblast
- [ ] `deleteOblast(classId, oblastNaziv)` - briše oblast iz razreda
- [ ] `getOblastiByClass(classId)` - vraća sve oblasti razreda
- [ ] `getOblastDetails(classId, oblastNaziv)` - vraća detalje oblasti
- [ ] `getStudentsWhoCompletedInOblast(classId, oblastNaziv, subjectId)` - učenici koji su položili predmet u toj oblasti
- [ ] `markStudentCompletedInOblast(studentId, classId, oblastNaziv, subjectId, grade, finalScore)` - označava učenika kao položenog

### 7. Povezati SubjectCompletion sa oblastima i razredima
**Status:** ⏳ Pending
**Detalji:**
- [ ] Dodati polja u `SubjectCompletion` interface:
  - `classId?: number` - ID razreda u kom je položen predmet
  - `oblastNaziv?: string` - naziv oblasti u kojoj je položen predmet

- [ ] Ažurirati `markSubjectAsCompleted()` da prima i `classId` i `oblastNaziv` kao opcione parametre

- [ ] Ažurirati UI da prikazuje oblast i razred gdje je predmet položen

### 8. Navigacija i breadcrumbs
**Status:** ⏳ Pending
**Detalji:**
- [ ] Dodati breadcrumb navigaciju na sve stranice:
  - `/mualim/razred/[id]`: Dashboard → Razred A
  - `/mualim/razred/[id]/oblast/[oblastNaziv]`: Dashboard → Razred A → Teuhid
  - `/mualim/razred/[id]/oblast/[oblastNaziv]/predmet/[subjectId]`: Dashboard → Razred A → Teuhid → Akida

- [ ] Linkovi nazad na svim stranicama

### 9. Statistika i pregledi
**Status:** ⏳ Pending
**Detalji:**
- [ ] Na razred dashboardu prikazati:
  - Ukupno oblasti u razredu
  - Ukupno predmeta koji se predaju
  - Prosječan procenat položenih učenika

- [ ] Na oblast stranici prikazati:
  - Broj učenika koji su položili predmet u toj oblasti
  - Raspodjela ocjena
  - Prosječan rezultat

### 10. Migracija postojećih podataka
**Status:** ⏳ Pending
**Detalji:**
- [ ] Ažurirati postojeće razrede u mockData.ts sa novom strukturom oblasti
- [ ] Ažurirati postojeće SubjectCompletion zapise da imaju classId i oblastNaziv
- [ ] Provjeriti da li su svi linkovi i navigacija ažurirani

### 11. Testiranje
**Status:** ⏳ Pending
**Detalji:**
- [ ] Testirati dodavanje oblasti u razred
- [ ] Testirati uređivanje i brisanje oblasti
- [ ] Testirati označavanje položenih učenika kroz oblast/predmet flow
- [ ] Testirati navigaciju između stranica
- [ ] Testirati responsive design
- [ ] TypeScript kompajliranje
- [ ] Build test

## Relevantni fajlovi

### Postojeći fajlovi za izmjenu:
- `lib/mockData.ts` - data model i helper funkcije
- `app/mualim/razred/[id]/page.tsx` - dodavanje sekcije za oblasti

### Novi fajlovi za kreiranje:
- `/app/mualim/razred/[id]/oblast/[oblastNaziv]/page.tsx` - pregled oblasti
- `/app/mualim/razred/[id]/oblast/[oblastNaziv]/predmet/[subjectId]/page.tsx` - označavanje položenih

### Postojeći fajlovi koji se koriste:
- `components/ui/*` - sve shadcn/ui komponente

## Mockup UI Flow

### 1. Razred Dashboard (`/mualim/razred/1`)
```
┌─────────────────────────────────────────────┐
│ Razred A - Početnici           [➕ Dodaj]   │
├─────────────────────────────────────────────┤
│                                             │
│ 📚 Oblasti i predmeti                       │
│                                             │
│ ┌──────────────┐  ┌──────────────┐         │
│ │ Teuhid       │  │ Abdest i     │         │
│ │ Predmet:     │  │ namaz        │         │
│ │ • Akida      │  │ Predmet:     │         │
│ │              │  │ • Fikh       │         │
│ │ 3/7 položilo │  │ 2/7 položilo │         │
│ │ [Otvori]     │  │ [Otvori]     │         │
│ └──────────────┘  └──────────────┘         │
│                                             │
└─────────────────────────────────────────────┘
```

### 2. Oblast Stranica (`/mualim/razred/1/oblast/teuhid`)
```
┌─────────────────────────────────────────────┐
│ ← Nazad na razred                           │
│ Dashboard > Razred A > Teuhid               │
├─────────────────────────────────────────────┤
│ Oblast: Teuhid                              │
│ Opis: Osnove islamskog vjerovanja          │
│                                             │
│ 📖 Predmeti u ovoj oblasti:                 │
│                                             │
│ ┌──────────────────────────────┐           │
│ │ 📿 Akida                      │           │
│ │ 3 od 7 učenika položilo (43%) │           │
│ │ Prosječna ocjena: Odličan     │           │
│ │ [Označi položene učenike]     │           │
│ └──────────────────────────────┘           │
│                                             │
└─────────────────────────────────────────────┘
```

### 3. Označavanje Položenih (`/mualim/razred/1/oblast/teuhid/predmet/1`)
```
┌─────────────────────────────────────────────┐
│ ← Nazad                                     │
│ Dashboard > Razred A > Teuhid > Akida       │
├─────────────────────────────────────────────┤
│ Označi učenike koji su položili Akidu       │
│ u okviru oblasti "Teuhid"                   │
│                                             │
│ [Označi sve] [Poništi sve]                  │
│                                             │
│ ☑ Ahmed Mahmutović      ⚠️ Može polagati   │
│ ☐ Aisha Mahmutović      ✗ Ne može još      │
│ ☑ Emir Softić           ⚠️ Može polagati   │
│ ☐ Amina Hodžić          ✓ Položio/la       │
│                                             │
│ Ocjena: [Odličan ▾]                         │
│ Rezultat: [95%  ─────●──]                   │
│ Napomene: [____________]                    │
│                                             │
│ [Sačuvaj]                                   │
└─────────────────────────────────────────────┘
```

## Napomene

- **Oblast** je organizacijska jedinica unutar razreda koja grupira predmete po tematskim cjelinama
- **Jedan predmet** može biti u više oblasti (npr. Akida i u "Teuhid" i u "Šest temelja imana")
- **SubjectCompletion** sada prati gdje je predmet položen (razred + oblast)
- **Mualim** može vidjeti koji učenici su položili koji predmet u kojoj oblasti
- **Automatska promocija** ostaje ista - kada učenik završi sve obavezne predmete stepena

## Review Sekcija

### ✅ Implementacija završena!

**Datum implementacije:** 2025-10-18

**Šta je urađeno:**

#### 1. Data Model i Helper Funkcije
- ✅ Kreiran `OblastPredmet` interface za povezivanje oblasti sa predmetima
- ✅ Ažuriran `Razred` interface - zamijenjena `oblasti: string[]` sa `oblastiPredmeti: OblastPredmet[]`
- ✅ Dodati `classId` i `oblastNaziv` u `SubjectCompletion` interface
- ✅ Sva 4 razreda u mock podacima ažurirana sa novom strukturom
- ✅ Kreirano 7 helper funkcija:
  - `addOblastToClass()` - dodavanje oblasti u razred
  - `updateOblast()` - ažuriranje oblasti
  - `deleteOblast()` - brisanje oblasti
  - `getOblastiByClass()` - dobijanje svih oblasti razreda
  - `getOblastDetails()` - detalji specifične oblasti
  - `getStudentsWhoCompletedInOblast()` - učenici koji su položili u oblasti
  - `markStudentCompletedInOblast()` - označavanje učenika kao položenog u oblasti

#### 2. Stranice - Mualim Flow
- ✅ **Razred Dashboard** (`/mualim/razred/[id]/page.tsx`):
  - Grid prikaz oblasti sa karticama
  - Svaka kartica prikazuje: naziv, opis, predmete, progress bar
  - Dugme "Dodaj oblast"
  - Empty state ako nema oblasti

- ✅ **Oblast Stranica** (`/mualim/razred/[id]/oblast/[oblastNaziv]/page.tsx`):
  - Breadcrumb navigacija
  - 3 statistike kartice (broj predmeta, učenika, položenih)
  - Grid predmeta sa detaljima (položeno, prosječna ocjena, progress)
  - Dugme "Označi položene učenike" za svaki predmet

- ✅ **Označavanje Položenih** (`/mualim/razred/[id]/oblast/[oblastNaziv]/predmet/[subjectId]/page.tsx`):
  - Lista učenika sa checkboxovima
  - Status indikatori (✓ Položio, ⚠️ Može polagati)
  - Forma za unos ocjene, rezultata i napomena
  - Dugmad "Označi sve dostupne" i "Poništi sve"
  - Automatsko kreiranje notifikacija
  - Automatska provjera promocije

#### 3. UI Ažuriranja
- ✅ **Dijete Dashboard** (`/app/dijete/page.tsx`):
  - Prikazuje oblast i razred za svaki položen predmet

- ✅ **Roditelj Dijete Detalji** (`/app/roditelj/dijete/[id]/page.tsx`):
  - Dodana sekcija "Položeni predmeti"
  - Prikazuje oblast i razred gdje je predmet položen

#### 4. Komponente i Integracija
- ✅ Instalirana `Slider` komponenta iz shadcn/ui
- ✅ Sve postojeće stranice ažurirane da koriste novi data model
- ✅ Breadcrumb navigacija na svim novim stranicama
- ✅ Notifikacije za učenike i roditelje pri označavanju

#### 5. Testiranje
- ✅ TypeScript kompajliranje - uspješno
- ✅ Build test - uspješno (sve stranice generirane)
- ✅ ESLint - samo upozorenja, nema grešaka
- ✅ Navigacijski flow testiran (Dashboard → Razred → Oblast → Predmet)

**Relevantni fajlovi kreirani/ažurirani:**
1. `/lib/mockData.ts` - dodati interfejsi i helper funkcije
2. `/app/mualim/razred/[id]/page.tsx` - ažuriran dashboard
3. `/app/mualim/razred/[id]/oblast/[oblastNaziv]/page.tsx` - nova stranica
4. `/app/mualim/razred/[id]/oblast/[oblastNaziv]/predmet/[subjectId]/page.tsx` - nova stranica
5. `/app/dijete/page.tsx` - ažuriran prikaz položenih predmeta
6. `/app/roditelj/dijete/[id]/page.tsx` - dodana sekcija položenih predmeta
7. `/components/ui/slider.tsx` - nova komponenta

**Tehnički detalji:**
- Korištena Next.js 15.5.5 sa App Router
- TypeScript za tip-sigurnost
- Shadcn/ui komponente za konzistentan UI
- Mock data arhitektura (bez backend-a)
- Responsive design na svim stranicama

**Workflow koji sada funkcioniše:**
1. Mualim ulazi u svoj razred
2. Vidi oblasti koje može dodavati/mijenjati
3. Klikne na oblast → vidi predmete u toj oblasti
4. Klikne na predmet → označava učenike koji su položili
5. Sistem automatski kreira notifikacije i provjerava promociju
6. Učenici i roditelji vide oblast i razred gdje je predmet položen

---

**Status:** ✅ Implementacija završena - sistem u potpunosti funkcionalan
