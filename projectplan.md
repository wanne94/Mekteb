# Plan: Rješavanje Vercel Build Error-a

**Datum:** 2025-10-20

## 🎯 Problem

Vercel build pada sa greškom:
```
Module not found: Can't resolve '@/lib/mockStepenAttendance'
./app/mualim/stepen/[id]/page.tsx
```

## 🔍 Analiza

**Razlog:**
- U root folderu postoji STARI `app/` folder (20 fajlova) sa zastarelim kodom
- Stari `app/mualim/stepen/[id]/page.tsx` pokušava da importuje nepostojeći `@/lib/mockStepenAttendance`
- Vercel build-uje root projekat umjesto `apps/web` workspace-a

**Trenutna struktura:**
```
/Mekteb
  ├── app/                    # STARI folder (zastareli kod)
  ├── components/             # STARI folder
  ├── lib/                    # STARI folder
  ├── next.config.ts          # Root Next.js config
  ├── apps/
  │   └── web/                # FUNKCIONALNI projekat (workspace)
  │       ├── app/            # Novi funkcionalni kod
  │       ├── components/
  │       ├── lib/
  │       └── next.config.ts
  └── packages/
      └── shared/
```

**Problem:** Dva paralelna projekta - stari (root) i novi (apps/web)

## 💡 Rješenje

**Preporučeno: Obrisati stare foldere i konfigurišati Vercel za workspace**

### Prednosti:
- ✅ Čista kod struktura
- ✅ Uklanja zastarele fajlove
- ✅ Pravilno koristi monorepo workspace strukturu
- ✅ Izbjegava konfuziju između starog i novog koda
- ✅ Jedan izvor istine

## 📋 TODO Lista

### [ ] Task 1: Backup pregled - Provjeriti stare foldere
- Uporediti stari `app/mualim/stepen/[id]/page.tsx` sa novim u `apps/web`
- Provjeriti da li postoji nešto važno u starim folderima što nedostaje u novom

### [ ] Task 2: Očistiti root projekat
- Obrisati stari `app/` folder (20 fajlova)
- Obrisati stari `components/` folder
- Obrisati stari `lib/` folder
- Obrisati `next.config.ts` iz roota
- Obrisati `middleware.ts` iz roota (ako postoji duplicate)

### [ ] Task 3: Testirati build lokalno
- Pokrenuti `npm run build:web` i provjeriti da prolazi

### [ ] Task 4: Git commit i push
- Commit promjena sa opisom
- Push na GitHub
- Vercel će automatski triggerovati novi build

### [ ] Task 5: Verifikacija
- Provjeriti Vercel build log
- Verifikovati da build prolazi uspješno

## 📝 Napomene

- **VAŽNO:** Prije brisanja provjeriti da svi važni fajlovi postoje u `apps/web`
- Svi stari fajlovi su vjerovatno duplicate novijih verzija u `apps/web`
- Nakon čišćenja, Vercel će automatski detektovati i build-ovati `apps/web` workspace
- **NE TREBA** `vercel-build` script jer se deploy-uje preko GitHub integracije

---

## 🔄 Progres

- [ ] Task 1: Backup pregled
- [ ] Task 2: Očistiti root projekat
- [ ] Task 3: Testirati build lokalno
- [ ] Task 4: Git commit i push
- [ ] Task 5: Verifikacija

## ✅ Review Sekcija

(Biće popunjeno nakon završetka zadataka)
