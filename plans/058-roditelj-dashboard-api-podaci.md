# Plan 058: Popravka RODITELJ Dashboard - Korištenje pravih API podataka

## Problem

Kada se korisnik logira (bilo kao dijete ili roditelj), RODITELJ dashboard prikazivao je:
- "RODITELJ Dashboard - Dev Mode (Mock Data)" banner
- Hardkodirane mock podatke umjesto pravih API podataka

**Root Cause:**
- `apps/mobile/app/(app)/(roditelj)/(tabs)/index.tsx` koristio je MOCK_PARENT i MOCK_CHILDREN konstante
- Nije koristio postojeće `useParent()` i `useParentChildren()` hooks koji dohvataju prave podatke

## TODO Lista

- [x] **1. Ažurirati RODITELJ dashboard da koristi prave API podatke**
  - Ukloniti MOCK_PARENT i MOCK_CHILDREN konstante
  - Dodati useParent() i useParentChildren() hooks
  - Dodati loading state i error handling
  - Dodati pull-to-refresh funkcionalnost

- [x] **2. Ukloniti "Dev Mode (Mock Data)" banner**

- [x] **3. Ažurirati prikaz podataka**
  - Zamijeniti `MOCK_PARENT.firstName` sa `parentData?.firstName`
  - Zamijeniti `MOCK_CHILDREN` sa `childrenData`
  - Dodati fallback za loading i empty states

- [x] **4. Testirati funkcionalnost**
  - TypeScript type check prolazi bez grešaka

---

## Review

### Promijenjeni fajlovi
- `apps/mobile/app/(app)/(roditelj)/(tabs)/index.tsx`

### Opis promjena

1. **Uklonjeni mock podaci** - MOCK_PARENT i MOCK_CHILDREN konstante više ne postoje

2. **Dodani API hooks**:
   - `useParent()` - dohvata podatke o roditelju
   - `useParentChildren()` - dohvata listu djece

3. **Dodano loading stanje**:
   - ActivityIndicator se prikazuje dok se podaci učitavaju
   - "Učitavanje..." tekst ispod indikatora

4. **Dodana pull-to-refresh funkcionalnost**:
   - RefreshControl komponenta na ScrollView
   - `onRefresh` callback koji refetch-uje podatke

5. **Uklonjen Dev Mode banner**:
   - Više se ne prikazuje zeleni banner "RODITELJ Dashboard - Dev Mode (Mock Data)"

6. **Ažurirani prikazi podataka**:
   - Ime roditelja dolazi iz `parentData?.firstName/lastName`
   - Broj djece dolazi iz `children.length`
   - Lista djece koristi realne podatke iz API-ja sa ispravnim poljima (`progressPercentage`, `mualimName`)

7. **Dodano empty state**:
   - Prikazuje se poruka "Nema povezane djece" kada nema djece

8. **Dodana navigacija na detalje djeteta**:
   - Klik na dijete vodi na `/djeca/[id]` stranicu

### Kako testirati
1. Pokrenuti backend: `cd apps/web && npm run dev`
2. Pokrenuti mobile: `cd apps/mobile && npx expo start --web`
3. Otvoriti http://localhost:8081
4. Kliknuti "Roditelj" quick login button
5. Provjeriti:
   - Dashboard prikazuje ime roditelja iz baze
   - Lista djece prikazuje stvarnu djecu iz baze
   - Nema "Dev Mode (Mock Data)" bannera
   - Pull-to-refresh radi

### Status
✅ Završeno
