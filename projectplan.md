# Plan: Rješavanje problema sa importom mockData.ts fajla

## Pregled problema
Next.js build proces ne može pronaći `@/temp/mockData` modul. Iako fajl postoji u `/temp/mockData.ts` i TypeScript path mapping je pravilno podešen, Next.js (Turbopack) ne uključuje temp folder u build proces.

**Greška:**
```
Module not found: Can't resolve '@/temp/mockData'
```

**Pogođeni fajlovi:**
- `/app/page.tsx`
- `/app/demo/admin/page.tsx`
- `/app/demo/mualim/page.tsx`
- `/app/demo/mualim/ucenik/[id]/page.tsx`
- `/app/demo/dijete/page.tsx`
- `/app/demo/roditelj/page.tsx`

## TODO Lista

### 1. ✅ Analiza problema
**Status:** ✅ Završeno
**Opis:** Provjeriti strukturu projekta, lokaciju mockData.ts fajla i tsconfig.json konfiguraciju.

---

### 2. ⏳ Premjestiti mockData.ts iz temp u lib folder
**Status:** ✅ Završeno
**Opis:** Premjestiti `mockData.ts` fajl iz `/temp` foldera u `/lib` folder, jer Next.js automatski uključuje lib folder u build proces.

**Detalji:**
- Premjestiti `/temp/mockData.ts` → `/lib/mockData.ts`
- Ažurirati sve importove sa `@/temp/mockData` na `@/lib/mockData`

**Razlog:** `/lib` folder je standardni Next.js folder koji se automatski uključuje u build proces, dok `/temp` nije.

---

### 3. ⏸️ Ažurirati import u app/page.tsx
**Status:** ✅ Završeno
**Opis:** Promijeniti import sa `@/temp/mockData` na `@/lib/mockData`

**Fajl:** `/app/page.tsx`

---

### 4. ⏸️ Ažurirati import u app/demo/admin/page.tsx
**Status:** ✅ Završeno
**Opis:** Promijeniti import sa `@/temp/mockData` na `@/lib/mockData`

**Fajl:** `/app/demo/admin/page.tsx`

---

### 5. ⏸️ Ažurirati import u app/demo/mualim/page.tsx
**Status:** ✅ Završeno
**Opis:** Promijeniti import sa `@/temp/mockData` na `@/lib/mockData`

**Fajl:** `/app/demo/mualim/page.tsx`

---

### 6. ⏸️ Ažurirati import u app/demo/mualim/ucenik/[id]/page.tsx
**Status:** ✅ Završeno
**Opis:** Promijeniti import sa `@/temp/mockData` na `@/lib/mockData`

**Fajl:** `/app/demo/mualim/ucenik/[id]/page.tsx`

---

### 7. ⏸️ Ažurirati import u app/demo/dijete/page.tsx
**Status:** ✅ Završeno
**Opis:** Promijeniti import sa `@/temp/mockData` na `@/lib/mockData`

**Fajl:** `/app/demo/dijete/page.tsx`

---

### 8. ⏸️ Ažurirati import u app/demo/roditelj/page.tsx
**Status:** ✅ Završeno
**Opis:** Promijeniti import sa `@/temp/mockData` na `@/lib/mockData`

**Fajl:** `/app/demo/roditelj/page.tsx`

---

### 9. ⏸️ Testirati build proces
**Status:** ✅ Završeno
**Opis:** Pokrenuti `npm run build` da provjerimo da li build proces sada uspješno pronalazi mockData modul.

**Komanda:** `npm run build`

---

### 10. ⏸️ Verifikacija - testirati sve stranice
**Status:** ✅ Završeno
**Opis:** Provjeriti da sve stranice i dalje rade kako treba nakon promjena.

**Stranice za testiranje:**
- `/` (landing page)
- `/demo/admin`
- `/demo/mualim`
- `/demo/mualim/ucenik/[id]`
- `/demo/dijete`
- `/demo/roditelj`

---

## Alternativno rješenje (NE KORISTITI)
Moglo bi se dodati temp folder u Next.js konfiguraciju, ali to nije preporučeno jer bi temp folder trebao da bude za privremene fajlove, a ne za source code.

---

## Review sekcija

### Sažetak promjena

**Problem:**
Next.js build proces nije mogao pronaći `@/temp/mockData` modul jer Turbopack ne uključuje automatski `/temp` folder u build proces.

**Rješenje:**
Premjestili smo `mockData.ts` fajl iz `/temp` foldera u `/lib` folder, koji je standardni Next.js folder automatski uključen u build proces.

**Izvršene promjene:**

1. **Premješten fajl:**
   - `/temp/mockData.ts` → `/lib/mockData.ts`

2. **Ažurirani importovi u svih 6 fajlova:**
   - ✅ `/app/page.tsx`
   - ✅ `/app/demo/admin/page.tsx`
   - ✅ `/app/demo/mualim/page.tsx`
   - ✅ `/app/demo/mualim/ucenik/[id]/page.tsx`
   - ✅ `/app/demo/dijete/page.tsx`
   - ✅ `/app/demo/roditelj/page.tsx`

3. **Testiranje:**
   - ✅ Build proces uspješno završen bez grešaka
   - ✅ Sve stranice se uspješno kompajliraju
   - ✅ Nema više import grešaka

**Rezultat:**
Build proces sada uspješno pronalazi mockData modul i aplikacija se kompajlira bez grešaka.

**Napomene:**
- `/temp` folder i dalje postoji i može se koristiti za privremene fajlove koji nisu dio source code-a
- `/lib` folder je preporučena lokacija za utility fajlove i helper funkcije u Next.js projektima

**Datum kreiranja:** 14.10.2025
**Datum završetka:** 14.10.2025
**Status:** ✅ Završeno
**Cilj:** ✅ Riješili smo problem sa importom mockData.ts tako da Next.js build proces uspješno pronalazi modul
