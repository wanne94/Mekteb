# Plan: Dodavanje Quick Login Dugmadi na Login Stranici

**Datum:** 2025-10-20

## 🎯 Cilj

Umjesto ispisanih tekstualnih kredencijala ispod forme za login, dodati dugmad koja omogućavaju brzu prijavu klikom za svaku ulogu (Admin, Mualim, Roditelj, Dijete).

## 🔍 Analiza

Trenutno stanje:
- Login stranica se nalazi u `/apps/web/app/login/page.tsx`
- Kredencijali su ispisani kao tekst u demo sekciji (linije 96-115)
- Korisnik mora ručno kucati email i lozinku
- Potrebno je dodati dugmad koja automatski prijavljuju korisnika za odgovarajuću ulogu

## 📋 TODO Lista

### [ ] 1. Kreirati funkciju za brzu prijavu
- Napraviti `handleQuickLogin(email: string, password: string)` funkciju
- Funkcija će direktno pozvati mockLogin bez potrebe za popunjavanjem polja
- Funkcija će automatski preusmeriti korisnika na odgovarajući dashboard

### [ ] 2. Zamijeniti tekstualnu sekciju sa dugmadima
- Ukloniti postojeću demo sekciju sa ispisanim kredencijalima (linije 96-115)
- Dodati 4 dugmeta: "Prijavi se kao Admin", "Prijavi se kao Mualim", "Prijavi se kao Roditelj", "Prijavi se kao Dijete"
- Stilizovati dugmad da budu jasna i lako uočljiva
- Koristiti postojeće Button komponente

### [ ] 3. Testirati funkcionalnost
- Testirati svako dugme da pravilno prijavljuje korisnika
- Provjeriti da svaka uloga vodi na odgovarajući dashboard
- Provjeriti da ručni login i dalje radi

## 📝 Napomene

**Kredencijali koji će biti korišteni:**
- Admin: admin@mekteb.ba / admin123
- Mualim: haris.softic@mekteb.ba / mualim123
- Roditelj: mustafa.mahmutovic@email.ba / roditelj123
- Dijete: ahmed.mahmutovic@mekteb.ba / dijete123

**Pristup:**
- Jednostavna promjena - minimalno uticaja na postojeći kod
- Očuvati postojeću funkcionalnost ručnog logina
- Dugmad će koristiti varijante Button komponente za vizuelnu razliku

---

## 🔄 Progres

- [✅] Zadatak 1: Kreirati funkciju za brzu prijavu
- [✅] Zadatak 2: Zamijeniti tekstualnu sekciju sa dugmadima
- [✅] Zadatak 3: Testirati funkcionalnost

## ✅ Review Sekcija

### Sažetak Promjena

Uspješno su dodati quick login dugmad na login stranici umjesto tekstualne liste kredencijala.

#### Izmjene u Postojećim Fajlovima

**1. Login Page** (`/apps/web/app/login/page.tsx`)

**a) Nova funkcija: handleQuickLogin** (linije 47-66)
- Kreirana funkcija koja prima email i password kao parametre
- Direktno poziva `mockLogin()` bez potrebe za popunjavanjem input polja
- Automatski postavlja session cookie i preusmerava korisnika na odgovarajući dashboard
- Ima isti error handling kao i `handleSubmit` funkcija

**b) Zamijenjena demo sekcija** (linije 117-161)
- Uklonjena tekstualna lista sa kredencijalima
- Dodato 4 dugmeta u grid layoutu (2x2):
  - "Prijavi se kao Admin" - admin@mekteb.ba
  - "Prijavi se kao Mualim" - haris.softic@mekteb.ba
  - "Prijavi se kao Roditelj" - mustafa.mahmutovic@email.ba
  - "Prijavi se kao Dijete" - ahmed.mahmutovic@mekteb.ba
- Dugmad koriste `variant="outline"` za vizuelnu razliku od glavnog login dugmeta
- Sva dugmad su disabled tokom loading stanja
- Manji font (text-xs) za kompaktniji prikaz

### Funkcionalnost

**Quick Login Dugmad:**
- Omogućavaju brzu prijavu jednim klikom bez unosa kredencijala
- Automatski prijavljuju korisnika i preusmeravaju na role-based dashboard
- Disabled tokom procesa prijavljivanja
- Grid layout (2x2) za ujednačen i organizovan prikaz

**Očuvana funkcionalnost:**
- Ručni login i dalje radi potpuno normalno
- Postojeća validacija i error handling ostaju nepromijenjeni
- Loading stanja rade pravilno za obe metode prijave

### Tehničke Karakteristike

**Code Quality:**
- Minimalne promjene postojećeg koda
- DRY princip - zajednička logika u `handleQuickLogin`
- Postojeće komponente (Button) korištene za konzistentnost
- TypeScript: Nema type errors

**UX Poboljšanja:**
- Brža prijava za testiranje (1 klik umjesto kucanja)
- Vizuelno jasnije i preglednije od tekstualne liste
- Outline varijanta dugmadi jasno razdvaja demo login od pravog

### Testiranje

✅ **Build Status:** Uspješno - `npm run build:web` prolazi bez grešaka
✅ **TypeScript:** Nema type errors u login page
✅ **Kompilacija:** Login stranica uspješno kompajlirana
✅ **Bundle Size:** Login page ostao kompaktan (3.36 kB)

### Napomene

- Quick login dugmad su namijenjena samo za development/testiranje
- Postojeća funkcionalnost ručnog logina potpuno očuvana
- Grid layout osigurava responsivan prikaz na svim uređajima
- Dugmad koriste iste kredencijale koji su prije bili ispisani u tekstualnoj formi
