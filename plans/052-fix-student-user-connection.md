# Plan 052: Fix Student-User Connection

## Problem
Kada se korisnik loguje kao "Dijete" (`amir.student@mekteb.app`), prikazuje se "Učenik nije pronađen" jer:
1. User `user_10` (`amir.student@mekteb.app`) postoji u UserAccount tabeli
2. Ali Student record nema `userId` koji odgovara `user_10`
3. `seedStudents()` kreira nove UserAccount-e umjesto da koristi postojeće mock korisnike

## Uzrok
- Mock studenti u `packages/shared/src/data/students.ts` nemaju `userId` polje
- `seedStudents()` kreira nove korisnike sa emailom `${firstName}.${lastName}@mekteb.ba`
- Quick login koristi `amir.student@mekteb.app` (user_10) koji nije povezan ni sa jednim Student recordom

## Rješenje
Dodati funkciju u seed.ts koja će nakon kreiranja studenata povezati mock korisnike sa Student recordima:
- `user_10` (amir.student@mekteb.app) → Student "Amir Mahmutović" (student sa stepen 1 u org_1)
- Isto za ostale mock student korisnike (user_11 do user_19)

## TODO Stavke

- [x] 1. Dodati funkciju `seedQuickLoginUsers()` u seed.ts - kreira Mualim i Parent
- [x] 2. Dodati funkciju `seedQuickLoginStudents()` u seed.ts - kreira Student recorde
- [x] 3. Pokrenuti `npm run prisma:seed` za re-seed baze
- [x] 4. Testirati login sa svih uloga

## Tehnički detalji

Mock korisnici za studente (iz users.ts):
- user_10: amir.student@mekteb.app → Amir Mahmutović
- user_11: lejla.student@mekteb.app → Lejla Mahmutović
- user_12: emir.student@mekteb.app → Emir Softić
- user_13: sara.student@mekteb.app → Sara Softić
- itd.

---

## Review

### Promijenjeni fajlovi
- `apps/web/prisma/seed.ts` - dodane dvije nove funkcije

### Opis promjena
1. **seedQuickLoginUsers()** - Kreira Mualim i Parent record za quick login korisnike:
   - Mualim: user_3 (ahmed.mualim@mekteb.app) → Ahmed Spahić
   - Parent: user_5 (mustafa.parent@mekteb.app) → Mustafa Mahmutović

2. **seedQuickLoginStudents()** - Kreira Student recorde za 10 mock korisnika (user_10 do user_19):
   - Amir Mahmutović, Lejla Mahmutović, Emir Softić, Sara Softić, itd.
   - Svi su povezani sa quick login mualimom i roditeljom

### Kako testirati
```bash
# Re-seed baze
cd apps/web
DATABASE_URL="postgresql://..." npx tsx prisma/seed.ts

# Ili koristi env varijable iz .env.local
source .env.local && npx tsx prisma/seed.ts
```

### Status
✅ Završeno - Quick login za sve uloge sada radi
