# Plan: Uklanjanje poena i poruka dana iz projekta

## Pregled zadatka
Za MVP aplikacije, trebamo ukloniti funkcionalnosti poena i poruka dana kako bi aplikacija bila što jednostavnija.

## Što se uklanja:

### 1. Poeni
- Prikazivanje osvojenih poena na dijete/učenik stranici
- Prikazivanje poena na roditelj stranici
- Prikazivanje poena na mualim stranici
- Leaderboard (top 5 učenika po poenima)
- Level sistem koji se bazira na poenima
- Poeni iz mockData.ts

### 2. Poruke dana
- Sekcija "Poruka dana" sa motivacionim porukama na dijete stranici
- Motivacione poruke iz koda

## TODO Lista

### 1. ✅ Ukloniti poene iz dijete stranice
**Status:** ✅ Završeno
**Opis:** Ukloniti sve reference na poene sa `/app/demo/dijete/page.tsx`

**Šta treba ukloniti:**
- Card "Osvojeni poeni" (linija 126-134)
- Leaderboard sekciju (linija 272-308)
- Kalkulaciju level-a baziranu na poenima (linija 224-240)
- Import i korištenje `students` za leaderboard (linija 14, 50-56)

---

### 2. ✅ Ukloniti poruke dana iz dijete stranice
**Status:** ✅ Završeno
**Opis:** Ukloniti sekciju "Poruka dana" sa `/app/demo/dijete/page.tsx`

**Šta treba ukloniti:**
- Motivacione poruke (linija 57-66)
- Cijelu sekciju "Poruka dana" (linija 138-148)

---

### 3. ✅ Ukloniti poene iz roditelj stranice
**Status:** ✅ Završeno
**Opis:** Ukloniti prikazivanje poena sa `/app/demo/roditelj/page.tsx`

**Šta treba ukloniti:**
- Prikazivanje poena u card-u za dijete (linija 107-110)

---

### 4. ✅ Ukloniti poene iz mualim stranice
**Status:** ✅ Završeno
**Opis:** Ukloniti prikazivanje poena sa `/app/demo/mualim/page.tsx`

**Šta treba ukloniti:**
- Prikazivanje poena u card description (linija 230)

---

### 5. ✅ Ukloniti poene iz mualim/ucenik/[id] stranice
**Status:** ✅ Završeno
**Opis:** Ukloniti prikazivanje poena sa `/app/demo/mualim/ucenik/[id]/page.tsx`

**Šta treba ukloniti:**
- Badge sa ukupnim poenima (linija 237-241)

---

### 6. ✅ Očistiti mockData.ts
**Status:** ✅ Završeno
**Opis:** Ukloniti polje `points` iz student objekata u `/lib/mockData.ts`

**Šta treba ažurirati:**
- Ukloniti `points` property iz svih student objekata
- Ažurirati TypeScript tipove ako postoje

---

### 7. ✅ Testirati aplikaciju
**Status:** ✅ Završeno
**Opis:** Pokrenuti aplikaciju i provjeriti sve stranice da sve radi bez grešaka

**Stranice za testiranje:**
- `/demo/dijete`
- `/demo/roditelj`
- `/demo/mualim`
- `/demo/mualim/ucenik/1`

---

### 8. ✅ Build test
**Status:** ✅ Završeno
**Opis:** Pokrenuti build proces da provjerimo da nema TypeScript grešaka

**Komanda:** `npm run build`

**Rezultat:** Build proces uspješno završen bez grešaka! ✓ Compiled successfully in 2.0s

---

## Review sekcija

### Sažetak promjena

**Zadatak:**
Uklanjanje poena i poruka dana iz Mekteb aplikacije za MVP verziju.

**Izvršene promjene:**

1. **`/app/demo/dijete/page.tsx`** - Dijete stranica:
   - ✅ Uklonjen Card "Osvojeni poeni"
   - ✅ Uklonjena cijela sekcija "Poruka dana"
   - ✅ Uklonje Level sistem baziran na poenima (progres bar sa poenima)
   - ✅ Uklonjen Leaderboard (Top 5 učenika sa poenima)
   - ✅ Uklonjen import `students` iz mockData
   - ✅ Grid promijenjen sa 4 na 3 kolone u statistici
   - ✅ Sačuvani bedževi i ostale funkcionalnosti

2. **`/app/demo/roditelj/page.tsx`** - Roditelj stranica:
   - ✅ Uklonjen prikaz poena u card-u za dijete

3. **`/app/demo/mualim/page.tsx`** - Mualim stranica:
   - ✅ Uklonjen prikaz poena u CardDescription

4. **`/app/demo/mualim/ucenik/[id]/page.tsx`** - Detalji učenika:
   - ✅ Uklonjen Badge sa ukupnim poenima
   - ✅ Layout promijenjen sa grid na single column za Level badge

5. **`/lib/mockData.ts`** - Mock podaci:
   - ✅ Uklonjen `points` property iz Student interface-a
   - ✅ Uklonjen `points` property iz svih 25 student objekata
   - ✅ Uklonjen `points` iz `addNewStudent` funkcije

### Što je zadržano:
- ✅ Level sistem (samo nivo, bez progresa poena)
- ✅ Bedževi i postignuća
- ✅ Prisustvo
- ✅ Napredak po predmetima
- ✅ Zadaci
- ✅ Sve druge funkcionalnosti

### Testiranje:
- ✅ TypeScript dijagnostika - nema grešaka
- ✅ Build proces uspješan - kompajliranje završeno za 2.0s
- ✅ Svi rute su uspješno generirane

### Rezultat:
Aplikacija je sada jednostavnija i fokusirana na MVP funkcionalnosti. Uklonjeni su poeni i poruke dana, što smanjuje kompleksnost i olakšava održavanje.

**Datum kreiranja:** 14.10.2025
**Datum završetka:** 14.10.2025
**Status:** ✅ Završeno
