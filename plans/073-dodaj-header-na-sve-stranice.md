# Plan: Dodaj Header na sve stranice u dashboardu

## Problem
Neke stranice u web aplikaciji nemaju Header komponentu, što narušava korisničko iskustvo pri navigaciji.

## Stranice bez Header-a (identifikovane)

1. `/org/[orgSlug]/roditelj/dijete/[id]/page.tsx` - Roditeljski pregled djeteta
2. `/org/[orgSlug]/mualim/razred/[id]/page.tsx` - Mualim pregled razreda
3. `/org/[orgSlug]/mualim/ucenik/[id]/page.tsx` - Mualim pregled učenika
4. `/org/[orgSlug]/mualim/razred/[id]/casovi/page.tsx` - Mualim pregled časova

## TODO Lista

- [x] 1. Dodaj Header na `/roditelj/dijete/[id]/page.tsx`
- [x] 2. Dodaj Header na `/mualim/razred/[id]/page.tsx`
- [x] 3. Dodaj Header na `/mualim/ucenik/[id]/page.tsx`
- [x] 4. Dodaj Header na `/mualim/razred/[id]/casovi/page.tsx`

## Pristup

Za svaku stranicu:
1. Dodaj import za Header komponentu
2. Dodaj import za useAuth hook (ako već ne postoji)
3. Dodaj Header komponentu sa odgovarajućom rolom
4. Osiguraj da se Header prikazuje i u loading i u normalnom stanju

---

## Review

### Promijenjeni fajlovi

1. `apps/web/app/org/[orgSlug]/roditelj/dijete/[id]/page.tsx`
   - Dodano: import za Header
   - Dodano: user iz useAuth
   - Dodano: Header komponenta u loading, not found i main return (role="parent")

2. `apps/web/app/org/[orgSlug]/mualim/razred/[id]/page.tsx`
   - Dodano: import za Header
   - Dodano: Header komponenta u loading, not found i main return (role="mualim")

3. `apps/web/app/org/[orgSlug]/mualim/ucenik/[id]/page.tsx`
   - Dodano: import za Header
   - Dodano: user iz useAuth
   - Dodano: Header komponenta u loading, not found i main return (role="mualim")

4. `apps/web/app/org/[orgSlug]/mualim/razred/[id]/casovi/page.tsx`
   - Dodano: import za Header
   - Dodano: user iz useAuth
   - Dodano: Header komponenta u loading i main return (role="mualim")

### Sažetak

Sve 4 stranice koje su nedostajale Header sada imaju Header komponentu. Header se prikazuje u svim stanjima stranice (loading, error, normalnom prikazu) što osigurava konzistentno korisničko iskustvo pri navigaciji kroz dashboard.
