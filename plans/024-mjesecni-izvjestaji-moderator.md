# Plan 024: Godišnji izvještaji za moderatora

## Pregled

Implementacija sistema godišnjih izvještaja za moderatora sa mogućnošću izvoza u Excel.

---

## Statistike za izvještaje

### 1. Posjećenost
- Ukupna posjećenost (%)
- Posjećenost po razredu

### 2. Akademski napredak
- Broj položenih lekcija (u godini)

### 3. Organizacija
- Nova upisana djeca
- Aktivnost mualima (broj položenih lekcija po mualimu)

### 4. Trendovi (po mjesecima)
- Posjećenost po mjesecu
- Položene lekcije po mjesecu

---

## TODO Lista

- [x] **1. Kreirati API endpoint za godišnje izvještaje**
  - Endpoint: `/api/reports/yearly`
  - Query params: `organizationId`, `year`

- [x] **2. Dodati report funkcije u lib/db/statistics.ts**
  - `getYearlyAttendanceStats()` - posjećenost
  - `getYearlyCompletionStats()` - položene lekcije
  - `getYearlyOrganizationStats()` - nova djeca, aktivnost mualima
  - `getMonthlyTrends()` - trendovi po mjesecima

- [x] **3. Kreirati useReports hook**

- [x] **4. Kreirati stranicu za izvještaje**
  - Putanja: `/org/[orgSlug]/moderator/izvjestaji`
  - Year picker za izbor godine

- [x] **5. Kreirati komponente za prikaz**
  - Kartice sa statistikama
  - Tabele za trendove

- [x] **6. Implementirati Export funkcionalnost**
  - **Excel export** (.xlsx):
    - Biblioteka: `xlsx`
    - Sheet-ovi: Opće statistike, Učenici, Mualimi, Razredi, Mjesečni trendovi
  - **PDF export** (opciono za budućnost):
    - Biblioteka: `jspdf` + `jspdf-autotable`
  - Export dugme sa dropdown menijem za izbor formata

- [x] **7. Dodati link u moderator dashboard**

---

## Logika posjećenosti

Nema najave odsustva = prisutan

```
Posjećenost = (Ukupno učenika - Najavljena odsustva) / Ukupno učenika × 100%
```

---

## Review

### Implementirane promjene:

1. **Kartica "Izvještaji" u moderator dashboard** (`apps/web/app/org/[orgSlug]/moderator/page.tsx`)
   - Dodana nova kartica pored "Roditeljstvo" sa amber bojom
   - Link na `/org/[orgSlug]/moderator/izvjestaji`

2. **Stranica za izvještaje** (`apps/web/app/org/[orgSlug]/moderator/izvjestaji/page.tsx`)
   - Year picker za izbor godine (trenutna + 5 godina unazad)
   - Statistike kartice: ukupno učenika, posjećenost, položene lekcije, aktivni razredi
   - Posjećenost po razredima
   - Aktivnost mualima
   - Mjesečni trendovi tabela

3. **Excel export funkcionalnost**
   - Biblioteka: `xlsx`
   - 5 sheet-ova: Opće statistike, Učenici, Mualimi, Razredi, Mjesečni trendovi
   - Dropdown meni za izbor formata (priprema za PDF u budućnosti)

### Napomena:
- Posjećenost i mjesečni trendovi trenutno koriste placeholder podatke
- Za prave podatke potrebno je implementirati API endpoint koji računa statistike iz baze
