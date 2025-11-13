# Plan 004: Pojednostavi Homepage

## Problem
Homepage ima mnogo šarenih gradijenata sa ljubičastim tonovima. Potrebno je pojednostaviti dizajn.

## Lokacije Gradijenata sa Ljubičastim Tonovima

### Sekcija za upis (linija 144)
- **Pozadina:** `from-blue-50 via-purple-50 to-slate-50`

### Benefit ikonice (linije 171, 182, 193, 204)
- **Stručni Mualimi:** `from-green-400 to-green-600`
- **Individualno Praćenje:** `from-blue-400 to-blue-600`
- **Fleksibilni Termini:** `from-purple-400 to-purple-600` ❌
- **Online Pristup:** `from-pink-400 to-pink-600` ❌

### CTA Kartica
- **Glow efekat (linija 217):** `from-blue-400 to-purple-600` ❌
- **Header kartice (linija 220):** `from-blue-500 via-purple-500 to-blue-600` ❌
- **Dugme (linija 230):** `from-blue-500 via-purple-500 to-blue-600` ❌

## Promjene

### TODO Lista

- [x] Ublažiti pozadinu sekcije za upis - zamijeniti `from-blue-50 via-purple-50 to-slate-50` sa modernijim `from-blue-50 to-slate-100`
- [x] Ublažiti "Fleksibilni Termini" ikonicu - zamijeniti `from-purple-400 to-purple-600` sa `from-blue-400 to-cyan-500`
- [x] Ublažiti "Online Pristup" ikonicu - zamijeniti `from-pink-400 to-pink-600` sa `from-teal-400 to-teal-600`
- [x] Modernizovati glow efekat CTA kartice - zamijeniti `from-blue-400 to-purple-600` sa `from-blue-400 to-blue-600`
- [x] Pojednostaviti header kartice - zamijeniti `from-blue-500 via-purple-500 to-blue-600` sa `from-blue-500 to-blue-600`
- [x] Pojednostaviti dugme za upis - zamijeniti `from-blue-500 via-purple-500 to-blue-600` sa `from-blue-500 to-blue-600`
- [x] Testirati da sve radi ispravno

## Review

### Napravljene Promjene

**Fajl:** `apps/web/app/page.tsx`

#### 1. Pozadina Sekcije za Upis (linija 144)
- **Prije:** `bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50`
- **Poslije:** `bg-gradient-to-br from-blue-50 to-slate-100`
- **Razlog:** Uklonjeno ljubičasto, zadržan moderan gradient plavo-siva

#### 2. Benefit Ikonice

**Fleksibilni Termini (linija 193):**
- **Prije:** `from-purple-400 to-purple-600` sa `shadow-purple-500/30`
- **Poslije:** `from-blue-400 to-cyan-500` sa `shadow-blue-500/30`
- **Razlog:** Zamijenjen ljubičasti sa modernim plavo-cyan gradijentom

**Online Pristup (linija 204):**
- **Prije:** `from-pink-400 to-pink-600` sa `shadow-pink-500/30`
- **Poslije:** `from-teal-400 to-teal-600` sa `shadow-teal-500/30`
- **Razlog:** Zamijenjen ružičasti sa modernom teal bojom

#### 3. CTA Kartica

**Glow Efekat (linija 217):**
- **Prije:** `from-blue-400 to-purple-600`
- **Poslije:** `from-blue-400 to-blue-600`
- **Razlog:** Uklonjeno ljubičasto iz glow efekta

**Header Kartice (linija 220):**
- **Prije:** `from-blue-500 via-purple-500 to-blue-600`
- **Poslije:** `from-blue-500 to-blue-600`
- **Razlog:** Uklonjen ljubičasti međuton za čistiji plavi gradient

**Dugme za Upis (linija 230):**
- **Prije:** `from-blue-500 via-purple-500 to-blue-600` + hover sa `via-purple-600`
- **Poslije:** `from-blue-500 to-blue-600` + hover sa `to-blue-700`
- **Razlog:** Uklonjen ljubičasti međuton za moderniji plavi gradient

#### 4. Testiranje
- ✅ Aplikacija se uspješno kompajlira bez grešaka
- ✅ Dev server radi na `http://localhost:3001`
- ✅ Homepage se učitava ispravno

### Rezultat

Homepage sada ima moderniji dizajn sa ublaženim gradijentima:
- **Zadržani gradijenati** - stranica je i dalje moderna i privlačna
- **Uklonjen ljubičasti i ružičasti** - koriste se samo plava, cyan, teal i siva paleta
- **Čistiji vizuelni identitet** - konzistentna moderna paleta boja kroz cijelu stranicu
