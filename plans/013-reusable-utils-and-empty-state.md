# Plan: Kreiranje Reusable Utility Funkcija i EmptyState Komponente

## Cilj
Eliminisati ponavljajući kod kroz aplikaciju kreiranjem reusable utility funkcija i EmptyState komponente.

## Identifikovani problemi

### 1. `calculateProgressPercentage()` - duplikacija u 3 fajla
- `components/shared/StudentCard.tsx` (linija 28-46)
- `components/dashboard/mualim/ClassStudentsTab.tsx` (linija 42-60)
- `components/dashboard/mualim/ClassesTab.tsx` (linija 43-61)

### 2. Stepen Names mapping - duplikacija u 4+ fajla
- `components/shared/StudentCard.tsx` (linija 72-80) - kratki nazivi
- `components/dashboard/mualim/AddStudentsToClassDialog.tsx` (linija 21-27) - kratki nazivi
- `components/dashboard/mualim/SubjectsTab.tsx` (linija 18-24) - detaljni nazivi
- `components/dashboard/mualim/ClassesTab.tsx` (linija 268-273) - inline mapping

### 3. Empty State UI - ponavljanje u 6+ fajlova
- `AddStudentsToClassDialog.tsx` (linija 109-122)
- `ClassStudentsTab.tsx` (linija 227-237)
- `ClassesTab.tsx` (linija 231-240)
- `SubjectsTab.tsx` (linija 213-221)

---

## TODO Lista

- [x] **1. Kreirati `lib/constants.ts`**
  - Definisati `STEPEN_NAMES_SHORT` za kratke nazive ("I Stepen", "II Stepen"...)
  - Definisati `STEPEN_NAMES_DETAILED` za detaljne nazive ("I Stepen - Osnove"...)
  - Dodati helper funkciju `getStepenLabel(stepen, detailed?)`

- [x] **2. Kreirati `lib/utils/progress.ts`**
  - Izvući `calculateProgressPercentage()` funkciju
  - Export kao reusable utility

- [x] **3. Ažurirati `StudentCard.tsx`**
  - Ukloniti lokalne helper funkcije
  - Importovati iz `lib/constants.ts` i `lib/utils/progress.ts`

- [x] **4. Ažurirati `ClassStudentsTab.tsx`**
  - Ukloniti lokalni `calculateProgressPercentage`
  - Importovati iz `lib/utils/progress.ts`

- [x] **5. Ažurirati `ClassesTab.tsx`**
  - Ukloniti lokalni `calculateProgressPercentage`
  - Ukloniti inline stepen mapping
  - Importovati iz odgovarajućih lib fajlova

- [x] **6. Ažurirati `AddStudentsToClassDialog.tsx`**
  - Ukloniti lokalni `stepenNames`
  - Importovati iz `lib/constants.ts`

- [x] **7. Ažurirati `SubjectsTab.tsx`**
  - Ukloniti lokalni `STEPEN_NAMES`
  - Importovati iz `lib/constants.ts`

- [x] **8. Kreirati `components/shared/EmptyState.tsx`**
  - Props: icon, title, description, action (optional button)
  - Reusable za sve prazne state situacije

- [x] **9. Ažurirati komponente da koriste `EmptyState`**
  - `AddStudentsToClassDialog.tsx`
  - `ClassStudentsTab.tsx`
  - `ClassesTab.tsx`
  - `SubjectsTab.tsx`

---

## Review sekcija

### Kreirani fajlovi:

1. **`lib/constants.ts`** - Centralizovane konstante za stepen nazive
   - `STEPEN_NAMES_SHORT` - kratki nazivi ("I Stepen", "II Stepen"...)
   - `STEPEN_NAMES_DETAILED` - detaljni nazivi ("I Stepen - Osnove"...)
   - `getStepenLabel(stepen, detailed?)` - helper funkcija

2. **`lib/utils/progress.ts`** - Progress utility
   - `calculateProgressPercentage(progress)` - izračunava procenat napretka

3. **`components/shared/EmptyState.tsx`** - Reusable empty state komponenta
   - Props: `icon`, `title`, `description`, `action`, `variant`
   - Varijante: `default`, `card`, `dashed`

### Ažurirani fajlovi:

| Fajl | Promjene |
|------|----------|
| `StudentCard.tsx` | Uklonjen lokalni `calculateProgressPercentage` i `getStepenLabel` |
| `ClassStudentsTab.tsx` | Uklonjen lokalni `calculateProgressPercentage`, dodan `EmptyState` |
| `ClassesTab.tsx` | Uklonjen lokalni `calculateProgressPercentage`, inline stepen mapping, dodan `EmptyState` |
| `AddStudentsToClassDialog.tsx` | Uklonjen lokalni `stepenNames`, dodan `EmptyState` |
| `SubjectsTab.tsx` | Uklonjen lokalni `STEPEN_NAMES`, dodan `EmptyState` |

### Rezultat:
- Eliminisana duplikacija ~80 linija koda
- Centralizovane konstante za lakše održavanje
- Konzistentan empty state prikaz kroz aplikaciju
