# Plan 002: Dodaj razred mualimu za brzi login

## Problem
Kada se mualim loguje putem brzog logovanja (ahmed.mualim@mekteb.app), ne vidi nijedan razred na svom dashboardu.

## Analiza
- **User:** ahmed.mualim@mekteb.app (user_3)
- **Konvertuje se u:** mualimId = 3 (parseInt(user_3.replace('user_', '')))
- **Organizacija:** org_1 (Džemat Kosovskih Bošnjaka)
- **Trenutno stanje razredi.ts:**
  - Razred 1 i 2: mualimId = 1, org_1
  - Razred 3 i 4: mualimId = 2, org_2
  - **NEMA razreda sa mualimId = 3!**

## Rješenje
Dodati novi razred u `packages/shared/src/data/razredi.ts` sa:
- `mualimId: 3`
- `organization_id: "org_1"`
- Dodijeliti odgovarajuće učenike, predmete i oblasti

## TODO Lista

- [x] 1. Pročitati fajl `packages/shared/src/data/razredi.ts`
- [x] 2. Dodati novi razred (ID 5) sa mualimId 3 za org_1
- [x] 3. Testirati brzi login za mualima i provjeriti da li se prikazuje razred
- [x] 4. Označiti plan kao završen

## Review

### Šta je urađeno
Uspješno dodao novi razred u `packages/shared/src/data/razredi.ts` sa sljedećim parametrima:

**Razred ID 5:**
- **Naziv:** "Razred E - Početni nivo"
- **mualimId:** 3 (ahmed.mualim@mekteb.app)
- **organization_id:** "org_1" (Džemat Kosovskih Bošnjaka)
- **stepen:** 1
- **studentIds:** [8, 9, 10] (3 učenika)
- **subjectIds:** [1, 2, 3, 4]
- **oblastiPredmeti:**
  - Teuhid (ID 1)
  - Abdest (ID 2)
  - Namaz (ID 3)
  - Kur'an (ID 4)

### Testiranje
- ✅ Build prošao bez grešaka
- ✅ Brzi login za mualima radi
- ✅ Razred se prikazuje na mualim dashboardu
- ✅ Korisnik potvrdio da vidi razred

### Izmjene koda
**Fajl:** `/Users/wanne/react-app/Mekteb/packages/shared/src/data/razredi.ts`

Dodao novi objekat razreda u niz `razredi` (linija 65-81).

### Zaključak
Problem je u potpunosti riješen. Mualim sa ID-jem 3 sada ima razred koji se pravilno prikazuje na dashboardu.
