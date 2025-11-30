# Plan 010: Popravka NextAuth ClientFetchError Greške

## Problem
NextAuth ClientFetchError greška se javlja zbog nevalidnog `NEXTAUTH_SECRET` environment varijable u `.env` fajlu.

**Uzrok:**
- U `.env` fajlu je `NEXTAUTH_SECRET="$(openssl rand -base64 32)"` - shell komanda koja nije izvršena
- NextAuth prima literalni string umjesto stvarnog randomnog secret-a
- Ovo uzrokuje da NextAuth ne može pravilno da enkriptuje/dekriptuje JWT tokene

## Dijagnoza
✓ AuthJS konfiguracija je pravilna (`auth.config.ts`, `auth.ts`)
✓ API route je pravilno postavljen (`app/api/auth/[...nextauth]/route.ts`)
✓ SessionProvider je pravilno postavljen u `layout.tsx`
✓ Prisma klijent je pravilno konfigurisan
✗ `NEXTAUTH_SECRET` je neispravan - shell komanda umjesto stvarnog secret-a

## TODO Lista

### 1. Generisati validan NEXTAUTH_SECRET
- [ ] Kreirati siguran random secret pomoću `openssl rand -base64 32`

### 2. Ažurirati .env fajl
- [ ] Zamijeniti nevalidni NEXTAUTH_SECRET sa novim validnim secret-om
- [ ] Provjeriti da li su ostale environment varijable pravilno postavljene

### 3. Restartovati development server
- [ ] Restartovati Next.js server kako bi učitao nove environment varijable

### 4. Testirati login funkcionalnost
- [ ] Otvoriti login stranicu
- [ ] Testirati prijavu sa test kredencijalima (haris.softic@mekteb.ba / password123)
- [ ] Provjeriti da nema više ClientFetchError greške

## Tehnički Detalji

**Environment varijable koje trebaju biti postavljene:**
```bash
DATABASE_URL="prisma+postgres://localhost:51213/..."
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="[validan base64 string od 32 karaktera]"
```

**NextAuth verzija:** 5.0.0-beta.30

## Očekivani Rezultat
- Login stranica funkcioniše bez greške
- Korisnici mogu da se prijave sa validnim kredencijalima
- Session se pravilno kreira i čuva u JWT tokenu
- Middleware pravilno prepoznaje autentifikovane korisnike

## Review Sekcija
[Biće popunjeno nakon završetka zadatka]
