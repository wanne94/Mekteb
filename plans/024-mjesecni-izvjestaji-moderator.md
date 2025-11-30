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

- [ ] **1. Kreirati API endpoint za godišnje izvještaje**
  - Endpoint: `/api/reports/yearly`
  - Query params: `organizationId`, `year`

- [ ] **2. Dodati report funkcije u lib/db/statistics.ts**
  - `getYearlyAttendanceStats()` - posjećenost
  - `getYearlyCompletionStats()` - položene lekcije
  - `getYearlyOrganizationStats()` - nova djeca, aktivnost mualima
  - `getMonthlyTrends()` - trendovi po mjesecima

- [ ] **3. Kreirati useReports hook**

- [ ] **4. Kreirati stranicu za izvještaje**
  - Putanja: `/org/[orgSlug]/moderator/izvjestaji`
  - Year picker za izbor godine

- [ ] **5. Kreirati komponente za prikaz**
  - Kartice sa statistikama
  - Tabele za trendove

- [ ] **6. Implementirati Excel export**
  - Biblioteka: `xlsx` ili `exceljs`
  - Sheet-ovi: Posjećenost, Akademski, Organizacija, Trendovi

- [ ] **7. Dodati link u moderator dashboard**

---

## Logika posjećenosti

Nema najave odsustva = prisutan

```
Posjećenost = (Ukupno učenika - Najavljena odsustva) / Ukupno učenika × 100%
```

---

## Review

*Biće popunjeno nakon implementacije*
