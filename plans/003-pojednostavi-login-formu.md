# Plan 003: Pojednostavi Login Formu

## Problem
Login forma je previše šarena sa gradijentima koji idu od plave do ljubičaste boje. Potrebno je pojednostaviti dizajn.

## Promjene

### TODO Lista

- [x] Zamijeniti gradient pozadinu (`from-blue-50 to-indigo-100`) sa jednostavnom sivom ili plavom pozadinom
- [x] Pojednostaviti gradient na ikoni (BookOpen logo) - zamijeniti sa jednostavnom bojom
- [x] Testirati da login forma još uvijek radi ispravno

## Review

### Napravljene Promjene

**Fajl:** `apps/web/app/login/page.tsx`

1. **Pozadina** - Zamijenio sam gradient pozadinu `bg-gradient-to-br from-blue-50 to-indigo-100` sa jednostavnom `bg-gray-50` bojom na obje stranice (odabir organizacije i login forma). Ovo je eliminisalo ljubičaste tonove i učinilo dizajn čistijim.

2. **BookOpen Ikonica** - Zamijenio sam gradient `bg-gradient-to-br from-blue-500 to-indigo-600` sa jednostavnom plavom bojom `bg-blue-500`. Ikonica sada ima čistu plavu boju bez ljubičastih tonova.

3. **Testiranje** - Aplikacija se uspješno kompajlira i dev server radi bez grešaka na `http://localhost:3001`.

### Rezultat

Login forma sada ima jednostavniji, čistiji dizajn bez šarenih gradijenta. Zadržana je samo neutralna siva pozadina (`gray-50`) i plava boja za ikonicu (`blue-500`), što daje profesionalniji i prijatniji vizuelni identitet.
