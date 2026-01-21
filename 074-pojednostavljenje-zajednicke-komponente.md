# Plan: Pojednostavljenje Projekta - Zajedničke Komponente Web/Mobile

## Sažetak

Centralizacija utility funkcija i validation schemas u `/packages/shared` paket.
- **Date biblioteka:** `date-fns` (već korištena u web-u)
- **Scope:** Utilities + Zod validation schemas

---

## TODO Lista

- [x] Kreirati `packages/shared/src/utils/dateUtils.ts`
- [x] Kreirati `packages/shared/src/utils/stringUtils.ts`
- [x] Kreirati `packages/shared/src/utils/validators.ts`
- [x] Kreirati `packages/shared/src/utils/helpers.ts`
- [x] Ažurirati `packages/shared/src/utils/index.ts`
- [x] Kreirati `packages/shared/src/validation/schemas.ts`
- [x] Kreirati `packages/shared/src/validation/index.ts`
- [x] Ažurirati `packages/shared/src/index.ts`
- [x] Ažurirati `packages/shared/package.json`
- [x] Ažurirati `apps/mobile/package.json` (dodati date-fns)
- [x] Ažurirati importe u web aplikaciji
- [x] Ažurirati importe u mobile aplikaciji
- [x] Testirati build obje aplikacije

---

## Status: ✅ ZAVRŠENO

---

## Review

### Šta je urađeno

1. **Kreirani novi utility fajlovi u `/packages/shared/src/utils/`:**
   - `dateUtils.ts` - Date formatting funkcije sa date-fns podrškom
   - `stringUtils.ts` - String manipulation funkcije
   - `validators.ts` - Validation helper funkcije
   - `helpers.ts` - Opći helper funkcije

2. **Kreiran validation folder u `/packages/shared/src/validation/`:**
   - `schemas.ts` - Zod validation schemas za API endpoints
   - `index.ts` - Export barrel

3. **Ažurirani package.json fajlovi:**
   - `packages/shared/package.json` - Dodati `date-fns` i `zod`
   - `apps/mobile/package.json` - Dodati `date-fns`
   - `packages/shared/tsconfig.json` - Dodati DOM lib za window objekt

4. **Ažurirane web aplikacije:**
   - `apps/web/lib/utils/dateUtils.ts` - Re-export iz @mekteb/shared
   - `apps/web/lib/validation/schemas.ts` - Re-export iz @mekteb/shared

5. **Ažurirane mobile aplikacije:**
   - `apps/mobile/lib/utils/helpers.ts` - Re-export iz @mekteb/shared

### Promijenjeni fajlovi

**Novi fajlovi:**
- `packages/shared/src/utils/dateUtils.ts`
- `packages/shared/src/utils/stringUtils.ts`
- `packages/shared/src/utils/validators.ts`
- `packages/shared/src/utils/helpers.ts`
- `packages/shared/src/validation/schemas.ts`
- `packages/shared/src/validation/index.ts`

**Ažurirani fajlovi:**
- `packages/shared/src/utils/index.ts`
- `packages/shared/src/index.ts`
- `packages/shared/package.json`
- `packages/shared/tsconfig.json`
- `apps/mobile/package.json`
- `apps/web/lib/utils/dateUtils.ts`
- `apps/web/lib/validation/schemas.ts`
- `apps/mobile/lib/utils/helpers.ts`

### Rezultati testiranja

✅ **Web aplikacija:** TypeScript kompilacija radi korektno, nema grešaka vezanih za nove utility fajlove
✅ **Mobile aplikacija:** TypeScript kompilacija radi korektno, nema grešaka vezanih za nove utility fajlove
✅ **Shared paket:** Svi novi fajlovi se korektno kompiliraju i eksportuju

### Prednosti

- **Eliminacija duplikacije:** Utility funkcije sada postoje na jednom mjestu
- **Lakše održavanje:** Svaka promjena se automatski propagira na web i mobile
- **Konzistentnost:** Obje aplikacije koriste identičnu logiku za formatiranje i validaciju
- **Type safety:** TypeScript definicije su dijeljene između aplikacija
- **Backward compatibility:** Postojeći importi nastavljaju raditi kroz re-exporte

### Napomene

- Postojeće TypeScript greške u projektu nisu dio ovog plana i nisu riješene
- Sve nove funkcije su kompatibilne sa postojećim kodom kroz re-export pattern
- `date-fns` biblioteka je sada standardna za obje aplikacije
