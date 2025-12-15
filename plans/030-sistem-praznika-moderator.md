# Plan: Sistem Praznika za Moderatora

## Opis
Moderator treba imati mogućnost da kreira praznike (npr. Bajram, Ramazan, školski praznici) kada mekteb neće imati nastavu. Ovi dani će biti označeni u sistemu tako da se zna kada nema časova.

## Analiza

### Potrebno:
1. Nova tabela `Holiday` u bazi podataka
2. API endpoint za CRUD operacije nad praznicima
3. UI stranica za moderatora da upravlja praznicima
4. Integracija sa rasporedom/kalendarom (opciono)

### Polja za Holiday model:
- `id` - UUID
- `organizationId` - veza sa organizacijom
- `name` - naziv praznika (npr. "Ramazanski Bajram")
- `startDate` - početak praznika
- `endDate` - kraj praznika (može biti isti dan za jednodnevne praznike)
- `description` - opcionalni opis
- `createdAt` - datum kreiranja
- `createdBy` - ko je kreirao (moderator userId)

---

## TODO Lista

- [x] 1. Dodati `Holiday` model u Prisma schema
- [x] 2. Kreirati i pokrenuti migraciju baze podataka
- [x] 3. Kreirati API endpoint `/api/holidays` (GET, POST)
- [x] 4. Kreirati API endpoint `/api/holidays/[id]` (GET, PUT, DELETE)
- [x] 5. Kreirati React hook `useHolidays` za upravljanje praznicima
- [x] 6. Kreirati stranicu `/org/[orgSlug]/moderator/praznici` sa listom praznika
- [x] 7. Dodati dialog/formu za kreiranje novog praznika
- [x] 8. Dodati mogućnost uređivanja i brisanja praznika
- [x] 9. Dodati link na moderator dashboard ka stranici praznika
- [x] 10. Testirati kompletnu funkcionalnost

---

## Review

### Sažetak Promjena

**Novi fajlovi:**
1. `apps/web/prisma/schema.prisma` - Dodan Holiday model
2. `apps/web/lib/db/holidays.ts` - Database funkcije za CRUD operacije nad praznicima
3. `apps/web/app/api/holidays/route.ts` - API endpoint za GET i POST
4. `apps/web/app/api/holidays/[id]/route.ts` - API endpoint za GET, PUT, DELETE pojedinačnog praznika
5. `apps/web/hooks/useHolidays.ts` - React hook za upravljanje praznicima
6. `apps/web/app/org/[orgSlug]/moderator/praznici/page.tsx` - Stranica za upravljanje praznicima

**Izmijenjeni fajlovi:**
1. `apps/web/hooks/index.ts` - Dodan export za useHolidays hook
2. `apps/web/app/org/[orgSlug]/moderator/page.tsx` - Dodan link ka stranici praznika

### Funkcionalnosti

1. **Kreiranje praznika** - Moderator može dodati novi praznik sa nazivom, datumima i opisom
2. **Pregled praznika** - Praznici su grupisani po statusu (aktivni, nadolazeći, prošli)
3. **Uređivanje praznika** - Mogućnost izmjene svih podataka o prazniku
4. **Brisanje praznika** - Sa potvrdom prije brisanja
5. **Validacija preklapanja** - Sistem sprječava kreiranje praznika koji se preklapaju

### Napomene

- Praznici su vezani za organizaciju (multi-tenant podrška)
- Praznici se prikazuju sa badge indikatorom statusa (Aktivno, Nadolazeći, Prošlo)
- Stranica koristi postojeće UI komponente (Dialog, Card, Button, etc.)
- API ima validaciju datuma (end date ne može biti prije start date)
