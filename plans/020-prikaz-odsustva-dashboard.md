# Plan: Prikaz najavljenih odsustva na dashboardu za Mualima i Moderatora

## Cilj
Omogućiti mualimima i moderatorima da vide koliko djece dolazi na naredni termin (nedjelju) i pregled najavljenih odsustva.

## Ključna logika
- **Naredni termin** = sljedeća nedjelja (ako je danas nedjelja, onda danas)
- **Osnova**: Sva djeca dolaze na čas, osim onih koji su najavili odsustvo
- **Mualim**: Vidi samo odsustva za učenike u SVOJIM razredima
- **Moderator**: Vidi odsustva za CIJELI mekteb (organizaciju)

## Analiza postojećeg koda

### Već implementirano:
- ✅ Prisma model za Odsustvo (datum, studentId, status)
- ✅ API rute `/api/odsustva` sa filterima (organizationId, datum, datumOd/datumDo)
- ✅ useOdsustva hook
- ✅ NajaviOdsustvoDialog (roditelj najavljuje odsustvo)
- ✅ Prikaz odsustva na roditelj dashboardu

### Potrebno implementirati:
- Statistika za naredni termin (ukupno djece, odsutno, dolazi)
- Prikaz na Mualim dashboardu
- Prikaz na Moderator dashboardu

---

## TODO Lista

### 1. Kreirati helper funkciju za određivanje narednog termina
- [ ] Kreirati `getNextClassDate()` funkciju u `lib/utils/index.ts`
- [ ] Vraća sljedeću nedjelju (ili danas ako je nedjelja)

### 2. Proširiti statistiku API za odsustva
- [ ] Dodati endpoint `/api/stats/odsustva` koji vraća:
  - Za mualima: statistiku po razredima (ukupno učenika, odsutnih, dolazi)
  - Za moderatora: statistiku za cijelu organizaciju

### 3. Kreirati hook za statistiku odsustva
- [ ] Kreirati `useOdsustvaStats` hook koji koristi novi API

### 4. Dodati sekciju na Mualim dashboard
- [ ] Prikazati karticu "Naredni termin" sa:
  - Datum naredne nedjelje
  - Broj učenika koji dolaze / ukupno (za sve razrede mualima)
  - Lista najavljenih odsustva po razredima

### 5. Dodati sekciju na Moderator dashboard
- [ ] Prikazati karticu "Naredni termin" sa:
  - Datum naredne nedjelje
  - Ukupan broj učenika koji dolaze / ukupno (cijeli mekteb)
  - Breakdown po razredima (opciono)
  - Lista svih najavljenih odsustva

### 6. Testiranje
- [ ] Provjeriti da mualim vidi samo svoje razrede
- [ ] Provjeriti da moderator vidi cijeli mekteb
- [ ] Provjeriti prikaz kada nema odsustva

---

## Detalji implementacije

### Helper funkcija (getNextClassDate)
```typescript
import { isSunday, nextSunday } from "date-fns";

export function getNextClassDate(): Date {
  const today = new Date();
  return isSunday(today) ? today : nextSunday(today);
}
```

### API Response struktura
```typescript
interface OdsustvaStatsResponse {
  nextClassDate: string; // ISO date
  total: {
    ukupnoUcenika: number;
    odsutnih: number;
    dolazi: number;
  };
  poRazredima?: {
    razredId: string;
    razredNaziv: string;
    ukupnoUcenika: number;
    odsutnih: number;
    dolazi: number;
    odsustva: Array<{
      studentId: string;
      studentName: string;
      razlog?: string;
    }>;
  }[];
}
```

### UI Komponenta
Jednostavna kartica sa:
- Naslov: "Naredni termin - nedjelja, 1. decembar"
- Statistika: "45/50 učenika dolazi" (zeleno) ili "5 najavljenih odsustva" (narandžasto)
- Expandable lista odsustva

---

## Review sekcija
_(Popuniti nakon implementacije)_

