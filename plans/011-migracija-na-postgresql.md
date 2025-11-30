# Plan 011: Migracija sa Prisma Postgres na običan PostgreSQL

## Problem
Trenutno projekat koristi Prisma Postgres (`prisma+postgres://`) connection string, ali korisnik želi da koristi običan PostgreSQL server.

## Trenutno Stanje
- `.env` ima: `DATABASE_URL="prisma+postgres://localhost:51213/..."`
- NextAuth ne može da se poveže na bazu → ClientFetchError
- Potreban je običan PostgreSQL connection string

## TODO Lista

### 1. Provjeriti PostgreSQL instalaciju
- [ ] Provjeriti da li je PostgreSQL instaliran na sistemu
- [ ] Provjeriti da li je PostgreSQL server pokrenut

### 2. Kreirati PostgreSQL bazu
- [ ] Kreirati novu bazu `mekteb_db`
- [ ] Kreirati PostgreSQL korisnika (ili koristiti postojećeg)

### 3. Ažurirati DATABASE_URL
- [ ] Zamijeniti Prisma Postgres connection string sa običnim PostgreSQL connection stringom
- [ ] Format: `postgresql://user:password@localhost:5432/mekteb_db`

### 4. Pokrenuti Prisma migracije
- [ ] Generisati Prisma Client za PostgreSQL
- [ ] Pokrenuti migracije da kreira tabele u bazi

### 5. Seedovati bazu
- [ ] Pokrenuti seed script da popuni bazu test podacima

### 6. Restartovati Next.js server
- [ ] Restartovati server da učita nove environment varijable

### 7. Testirati login funkcionalnost
- [ ] Testirati login sa kredencijalima: haris.softic@mekteb.ba / password123

## Tehnički Detalji

**PostgreSQL Connection String format:**
```
DATABASE_URL="postgresql://username:password@localhost:5432/mekteb_db"
```

**Komande:**
- Provjera PostgreSQL: `psql --version`
- Kreiranje baze: `createdb mekteb_db` ili SQL: `CREATE DATABASE mekteb_db;`
- Prisma migracije: `npx prisma migrate dev`
- Seed: `npm run db:seed`

## Očekivani Rezultat
- PostgreSQL baza kreirana i pokrenuta
- Prisma šema migrirana u PostgreSQL
- Test podaci seedovani
- NextAuth se uspješno povezuje na bazu
- Login funkcionalnost radi

## Review Sekcija

### Što je urađeno:

1. **PostgreSQL Setup**
   - Potvrđena PostgreSQL 16 instalacija (instaliran via Homebrew)
   - Potvrđeno da je PostgreSQL server pokrenut
   - Kreirana nova baza: `mekteb_db`

2. **Environment Configuration**
   - Ažuriran `.env` fajl sa pravim PostgreSQL connection stringom
   - Stari: `prisma+postgres://localhost:51213/...`
   - Novi: `postgresql://wanne@localhost:5432/mekteb_db`
   - Ažuriran `NEXTAUTH_SECRET` sa validnim generisanim secret-om

3. **Database Migration**
   - Uspješno primijenjene Prisma migracije (`20251106144458_init`)
   - Kreirano 14 tabela u bazi

4. **Data Seeding**
   - Uspješno seedovano sa test podacima:
     - 3 organizacije
     - 45 korisnika (sa bcrypt hashovanim passwordima)
     - 44 memberships
     - 5 mualima
     - 18 roditelja
     - 30 studenata
     - 7 predmeta
     - 5 razreda
     - 13 bilješki
     - 10 subject completions

5. **Testing**
   - Test korisnik kreiran: `haris.softic@mekteb.ba` / `password123`
   - NextAuth ClientFetchError greška riješena
   - Login funkcionalnost radi ✅

### Tehnički Detalji

**Connection String:**
```
DATABASE_URL="postgresql://wanne@localhost:5432/mekteb_db"
```

**PostgreSQL lokacija:**
```
/opt/homebrew/opt/postgresql@16/bin/psql
```

**Prisma komande korištene:**
```bash
DATABASE_URL="postgresql://wanne@localhost:5432/mekteb_db" npx prisma migrate deploy
DATABASE_URL="postgresql://wanne@localhost:5432/mekteb_db" npm run db:seed
```

### Rješeni Problemi

1. **ClientFetchError** - Uzrok bio što Prisma Postgres server nije bio pokrenut. Riješeno migracijom na običan PostgreSQL.
2. **NEXTAUTH_SECRET** - Bio postavljen na shell komandu umjesto stvarnog secret-a. Riješeno generisanjem pravog secret-a.
3. **Database Connection** - Prisma nije mogao pristupiti bazi. Riješeno kreiranjem PostgreSQL baze i ažuriranjem connection stringa.

### Finalni Status
✅ Sve funkcionalnosti rade
✅ Login sistem funkcioniše
✅ PostgreSQL baza postavljena i populirana sa test podacima
✅ NextAuth pravilno konfigurisano i povezano na bazu
