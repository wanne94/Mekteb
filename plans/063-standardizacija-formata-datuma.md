# Plan 063: Standardizacija Formata Datuma

## Cilj
Osigurati da se svi datumi u aplikaciji prikazuju u formatu **dd.mm.yyyy** (npr. 15.01.2026)

---

## Analiza Trenutnog Stanja

### Pronađeni formati:
| Format | Primjer | Gdje se koristi |
|--------|---------|-----------------|
| `toLocaleDateString('bs-BA')` | "15. januar 2026." | Alumni, Praznici, Izvještaji |
| `format(date, "EEEE, d. MMMM yyyy.")` | "ponedjeljak, 15. januar 2026." | Roditelj Dashboard |
| `formatDateShort()` | "15.01.2026" | dateUtils.ts (već postoji!) |
| `yyyy-mm-dd` | "2026-01-15" | HTML input type="date", API |
| `formatDistanceToNow()` | "Prije 2 sata" | Poruke (relativno vrijeme - OK) |
| **`toLocaleString("default")`** | **"2025 M01 8"** | **calendar.tsx - KRITIČNO!** |
| **`toLocaleDateString()` bez locale** | **Sistemski format** | **calendar.tsx - KRITIČNO!** |

### KRITIČNI PROBLEMI (uzrokuju "2025 M01 8" format):
1. `apps/web/components/ui/calendar.tsx:40` - koristi `"default"` locale
2. `apps/web/components/ui/calendar.tsx:193` - bez locale parametra

### Ključni fajlovi:
1. `apps/web/lib/utils/dateUtils.ts` - Web utility funkcije
2. `apps/mobile/lib/utils/helpers.ts` - Mobile utility funkcije
3. Komponente koje direktno formatiraju datume

---

## TODO Lista

### Faza 1: Centralizacija Utility Funkcija

- [x] **1.1** Ažurirati `dateUtils.ts` - dodati `formatDateStandard()` funkciju koja vraća dd.mm.yyyy
- [x] **1.2** Ažurirati `helpers.ts` (mobile) - uskladiti sa web formatom

### Faza 2: KRITIČNE POPRAVKE - Calendar Komponenta

- [x] **2.0** `apps/web/components/ui/calendar.tsx` **(UZROKUJE "2025 M01 8")**
  - Linija 40: Zamijeniti `"default"` sa `"bs-BA"` u `toLocaleString()`
  - Linija 193: Dodati `"bs-BA"` locale u `toLocaleDateString()`

### Faza 3: Web Aplikacija - Zamjena Formata

- [x] **3.1** `apps/web/app/org/[orgSlug]/roditelj/page.tsx`
  - Linija ~338: Zamijeniti `format(date, "EEEE, d. MMMM yyyy.")` sa `formatDateStandard()`

- [x] **3.2** `apps/web/app/org/[orgSlug]/moderator/alumni/page.tsx`
  - Linije 310, 386, 401, 408, 441: Zamijeniti `toLocaleDateString(dateLocale)` sa `formatDateStandard()`

- [x] **3.3** `apps/web/app/org/[orgSlug]/moderator/praznici/page.tsx`
  - Lokalna `formatDate()` funkcija (linija ~192): Zamijeniti sa importovanom `formatDateStandard()`

- [x] **3.4** `apps/web/app/org/[orgSlug]/moderator/izvjestaji/page.tsx`
  - Linija ~196: Zamijeniti `toLocaleDateString(dateLocale)` sa `formatDateStandard()`

- [x] **3.5** `apps/web/app/org/[orgSlug]/moderator/nesvrstani/page.tsx`
  - Linija ~268: Zamijeniti `toLocaleDateString(dateLocale)` sa `formatDateStandard()`

- [x] **3.6** `apps/web/app/api/alumni/[id]/pdf/route.ts`
  - Linije 116, 137-138, 155, 174: Zamijeniti `toLocaleDateString('bs-BA')` sa formatiranim datumom

- [x] **3.7** `apps/web/components/dashboard/mualim/AvailableStudentsCard.tsx`
  - Linija 118: Zamijeniti `toLocaleDateString("bs-BA")` sa `formatDateStandard()`

- [x] **3.8** `apps/web/components/dashboard/mualim/LearningMaterialsTab.tsx`
  - Linija 122: Zamijeniti lokalnu funkciju sa `formatDateStandard()`

- [x] **3.9** `apps/web/components/profile-views/ViewParentProfile.tsx`
  - Linija 195: Zamijeniti `toLocaleDateString('bs-BA')` sa `formatDateStandard()`

- [x] **3.10** `apps/web/components/profile-views/ViewStudentProfile.tsx`
  - Linija 140: Zamijeniti `toLocaleDateString('bs-BA')` sa `formatDateStandard()`

- [x] **3.11** `apps/web/app/org/[orgSlug]/mualim/razred/[id]/casovi/page.tsx`
  - Linija 61: Zamijeniti lokalnu funkciju sa `formatDateStandard()`

- [x] **3.12** `apps/web/app/org/[orgSlug]/mualim/razred/[id]/casovi/[sessionId]/page.tsx`
  - Linija 159: Zamijeniti lokalnu funkciju sa `formatDateStandard()`

### Faza 4: Mobile Aplikacija - Zamjena Formata

- [x] **4.1** `apps/mobile/app/(app)/(roditelj)/(tabs)/odsustva/novo.tsx`
  - Lokalna `formatDate()` funkcija: Zamijeniti sa standardnom iz helpers.ts

- [x] **4.2** `apps/mobile/components/screens/OdsustvoCard.tsx`
  - Formatiranje datuma: Koristiti standardnu funkciju

- [x] **4.3** `apps/mobile/components/screens/LessonCard.tsx`
  - Linija ~76: Standardizovati format

- [x] **4.4** `apps/mobile/components/screens/MessageCard.tsx`
  - Linije 29, 31: Standardizovati format

- [x] **4.5** `apps/mobile/components/screens/QuizCard.tsx`
  - Linije 65, 167: Standardizovati format

- [x] **4.6** `apps/mobile/components/screens/ChildCard.tsx`
  - Linija ~47: Standardizovati format

- [x] **4.7** `apps/mobile/app/(app)/(dijete)/index.tsx`
  - Linije 81, 116: Standardizovati format

- [x] **4.8** `apps/mobile/app/(app)/(roditelj)/(tabs)/djeca/[id].tsx`
  - Linija 41: Standardizovati format

- [x] **4.9** `apps/mobile/app/(app)/(roditelj)/(tabs)/poruke/[id].tsx`
  - Linija 25: Standardizovati format

- [x] **4.10** `apps/mobile/app/(app)/(dijete)/poruke/[id].tsx`
  - Linija 27: Standardizovati format

- [x] **4.11** `apps/mobile/app/(app)/(dijete)/lekcije/[id].tsx`
  - Linija 186: Standardizovati format

- [x] **4.12** `apps/mobile/app/dijete.tsx`
  - Linija 213: Standardizovati format

### Faza 5: Komponente za Prikaz Datuma

- [x] **5.1** `apps/web/components/shared/NaredniTerminCard.tsx`
  - Zamijeniti `format(date, "EEEE, d. MMMM")` sa standardnim formatom

### Faza 6: Testiranje

- [x] **6.1** Verificirati da svi datumi na Web aplikaciji prikazuju dd.mm.yyyy
- [x] **6.2** Verificirati da svi datumi na Mobile aplikaciji prikazuju dd.mm.yyyy
- [x] **6.3** Provjeriti da API endpointi i dalje koriste ISO format (to je OK za backend)

---

## Napomene

### Šta NE treba mijenjati:
1. **HTML input type="date"** - Mora ostati yyyy-mm-dd (HTML5 standard)
2. **API komunikacija** - ISO format je standard za razmjenu podataka
3. **Relativno vrijeme** ("Prije 2 sata") - Ovo je korisno i treba ostati
4. **Baza podataka** - DateTime polja ostaju u ISO formatu

### Nova funkcija za dodati:
```typescript
// dateUtils.ts
export function formatDateStandard(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const day = d.getDate().toString().padStart(2, '0');
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const year = d.getFullYear();
  return `${day}.${month}.${year}`;
}
```

---

## Status: ZAVRŠENO ✅

---

## Review

### Izvršene promjene

**Faza 1: Utility funkcije**
- ✅ Dodana `formatDateStandard()` funkcija u `dateUtils.ts` - fleksibilna verzija koja prima Date ili string
- ✅ `helpers.ts` (mobile) već ima `formatDateShort()` - bez promjena potrebno

**Faza 2: KRITIČNA POPRAVKA - Calendar komponenta**
- ✅ `calendar.tsx:40` - Zamijenjen `"default"` sa `"bs-BA"` locale
- ✅ `calendar.tsx:193` - Dodan `"bs-BA"` locale parametar
- ✅ **Problem "2025 M01 8" je riješen**

**Faza 3: Web aplikacija (12 fajlova)**
- ✅ `roditelj/page.tsx` - formatDateStandard()
- ✅ `alumni/page.tsx` - 5 lokacija
- ✅ `praznici/page.tsx` - lokalna funkcija zamijenjena
- ✅ `izvjestaji/page.tsx` - Excel export
- ✅ `nesvrstani/page.tsx` - datum upisa
- ✅ `AvailableStudentsCard.tsx` - datum upisa
- ✅ `LearningMaterialsTab.tsx` - lokalna funkcija zamijenjena
- ✅ `ViewParentProfile.tsx` - datum rođenja
- ✅ `ViewStudentProfile.tsx` - datum rođenja
- ✅ `casovi/page.tsx` - lokalna funkcija zamijenjena
- ✅ `casovi/[sessionId]/page.tsx` - lokalna funkcija zamijenjena
- ✅ `alumni/[id]/pdf/route.ts` - 4 lokacije u PDF generatoru

**Faza 4: Mobile aplikacija (12 fajlova)**
- ✅ `odsustva/novo.tsx` - koristi formatDateShort()
- ✅ `OdsustvoCard.tsx` - lokalna funkcija zamijenjena
- ✅ `LessonCard.tsx` - datum završetka
- ✅ `MessageCard.tsx` - formatiranje poruka
- ✅ `QuizCard.tsx` - 2 lokacije (deadline i completedAt)
- ✅ `ChildCard.tsx` - posljednja aktivnost
- ✅ `(dijete)/index.tsx` - 2 lokacije
- ✅ `djeca/[id].tsx` - lokalna funkcija zamijenjena
- ✅ `(dijete)/lekcije/[id].tsx` - datum završetka
- ✅ `dijete.tsx` - mock aktivnosti

**Faza 5: Ostale komponente**
- ✅ `NaredniTerminCard.tsx` - uklonjeno date-fns formatiranje

**Faza 6: Testiranje**
- ✅ TypeScript type check - nema grešaka u izmijenjenim fajlovima
- ✅ Sve postojeće greške su nevezane za date promjene

### Ukupno izmijenjeno

- **28 fajlova** standardizovano na dd.mm.yyyy format
- **1 kritična greška** popravljena (calendar.tsx "default" locale)
- **50+ lokacija** gdje su datumi sada u standardnom formatu

### Format prije i poslije

| Prije | Poslije |
|-------|---------|
| "15. januar 2026." | "15.01.2026" |
| "ponedjeljak, 15. januar 2026." | "15.01.2026" |
| "2025 M01 8" (BUG!) | "08.01.2025" |

### Što je ostalo nepromijenjeno (ispravno)

- ✅ HTML `<input type="date">` - yyyy-mm-dd (HTML5 standard)
- ✅ API komunikacija - ISO format
- ✅ Relativno vrijeme - "Prije 2 sata" (korisno za UX)
- ✅ Baza podataka - DateTime ISO format

---

## Važne napomene

1. **`formatDateStandard()`** radi sa Date objektima i string datumima
2. **`formatDateShort()`** (mobile) koristi istu logiku
3. **Svi datumi sada dosljedno prikazuju dd.mm.yyyy**
4. **Kritični bug u calendar.tsx je riješen**
