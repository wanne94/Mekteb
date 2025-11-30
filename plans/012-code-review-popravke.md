# Plan 012 - Code Review Popravke

## Zadatak
Popraviti probleme identifikovane tokom code review-a koji mogu uticati na rad aplikacije.

## Završeni zadaci

- [x] Popraviti Prisma import u users.ts (koristi ../prisma umjesto ./index)
- [x] Popraviti Prisma import u materials.ts
- [x] Popraviti Prisma import u statistics.ts
- [x] Ujednačiti type importe sa ../generated/prisma
- [x] Popraviti any tipove u useStudents.ts hooku
- [x] Popraviti err: any u svim hook-ovima

## Review - Sažetak promjena

### 1. Prisma Import Paths (lib/db/)

**Problem:** Neki fajlovi su koristili `import { prisma } from "./index"` i `@prisma/client`, dok su drugi koristili ispravne importe `../prisma` i `../generated/prisma`.

**Popravljeni fajlovi:**
- `apps/web/lib/db/users.ts` - zamijenjeno `./index` sa `../prisma` i `@prisma/client` sa `../generated/prisma`
- `apps/web/lib/db/materials.ts` - iste izmjene
- `apps/web/lib/db/statistics.ts` - zamijenjeno `./index` sa `../prisma`

### 2. Type Safety u Hook-ovima

**Problem:** Korištenje `any` tipova umjesto pravilnih TypeScript tipova.

**Popravljeni fajlovi:**

#### useStudents.ts
- `progress: any` → `progress: Record<string, unknown>`
- `badges: any` → `badges: Array<{ id: string; name: string; earnedAt?: string }>`

#### useStatistics.ts
- `recentCompletions: any[]` → pravilno tipiziran array sa student/subject info
- `razrediWithCounts: any[]` → pravilno tipiziran array
- `currentRazredi: any[]` → pravilno tipiziran array
- `recentNotes: any[]` → pravilno tipiziran array

#### useOrganizations.ts
- `settings: any` → `settings: Record<string, unknown>`

#### useMaterials.ts
- `subject?: any` → `subject?: { id: string; name: string; icon?: string | null }`

### 3. Error Handling u Hook-ovima

**Problem:** Svi catch blokovi su koristili `err: any` što nije type-safe.

**Rješenje:** Zamijenjeno sa:
```typescript
} catch (err) {
  setError(err instanceof Error ? err.message : 'Failed to...');
}
```

**Popravljeni fajlovi:**
- useStudents.ts (5 catch blokova)
- useStatistics.ts (3 catch bloka)
- useRazredi.ts (5 catch blokova)
- useParents.ts (2 catch bloka)
- useOrganizations.ts (2 catch bloka)
- useUsers.ts (2 catch bloka)
- useMualims.ts (2 catch bloka)
- useMaterials.ts (5 catch blokova)

## Rezultat

Sve promjene poboljšavaju type safety i konzistentnost koda bez promjene funkcionalnosti. Aplikacija bi sada trebala imati:
- Konzistentne Prisma importe kroz cijeli lib/db folder
- Bolje TypeScript tipove umjesto `any`
- Pravilno error handling bez `any` tipova
