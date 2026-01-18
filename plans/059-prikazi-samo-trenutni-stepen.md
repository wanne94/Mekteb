# Plan 059: Prikaži samo trenutni stepen djeteta

## Problem

Na stranici detalja djeteta (Profil djeteta), sekcija "Napredak po stepenu" prikazuje svih 5 stepena horizontalno skrolovano. Međutim, dijete može biti samo u jednom stepenu, pa treba prikazati samo taj trenutni stepen.

## Rješenje

Korištenje `CurrentStepenCard` komponente umjesto `ProgressByStepen` komponente.

## TODO Lista

- [x] **1. Zamijeniti ProgressByStepen sa CurrentStepenCard**
  - Fajl: `apps/mobile/app/(app)/(roditelj)/(tabs)/djeca/[id].tsx`
  - Importati `CurrentStepenCard` umjesto `ProgressByStepen` i `createProgressData`
  - Ukloniti `progressData` kalkulaciju
  - Zamijeniti sekciju "Napredak po stepenu" sa `CurrentStepenCard` karticom

---

## Review

### Izvršene promjene

**Fajl:** `apps/mobile/app/(app)/(roditelj)/(tabs)/djeca/[id].tsx`

1. **Import** - Promijenjeno:
   ```typescript
   // Prije
   import { ProgressByStepen, createProgressData } from "@/components/screens/ProgressByStepen";

   // Poslije
   import { CurrentStepenCard } from "@/components/screens/ProgressByStepen";
   ```

2. **Uklonjena `progressData` kalkulacija** (linije 92-98)

3. **Zamijenjena sekcija za prikaz napretka**:
   ```tsx
   // Prije: Horizontalni scroll sa 5 kartica
   {progressData.length > 0 && (
     <View className="mb-4">
       <Text>Napredak po stepenu</Text>
       <ProgressByStepen progressData={progressData} />
     </View>
   )}

   // Poslije: Jedna veća kartica sa trenutnim stepenom
   <View className="px-4 mb-4">
     <CurrentStepenCard
       stepen={child.stepen as 1 | 2 | 3 | 4 | 5}
       completed={child.progress?.completedLessons ?? 0}
       total={child.progress?.totalLessons ?? 0}
     />
   </View>
   ```

   **Napomena:** Koristi se `child.progress.completedLessons` (broj) umjesto `child.completedLessons` (niz objekata lekcija).

### Rezultat

- Prikazuje se samo jedna kartica sa trenutnim stepenom djeteta
- Kartica prikazuje napredak (X/Y lekcija, procenat)
- Veći, pregledniji format
- Nema više horizontalnog scrolla sa 5 stepena

### Napomene

Postojeće TypeScript greške u fajlu (nisu vezane za ovaj task):
- `mualim` property ne postoji na `ChildDetails` tipu (linije 276, 280)
- Type mismatch na liniji 293

Ove greške su postojale prije ove izmjene i trebaju se adresirati u posebnom tasku.
