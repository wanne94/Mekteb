# Plan: Dodavanje loga u Header

**Datum:** 2025-10-19

## 🎯 Cilj

Dodati logo s lijeve strane u Header komponentu umjesto teksta "Mekteb".

## 🔍 Analiza

Trenutno stanje:
- Header komponenta nalazi se u `/apps/web/components/Header.tsx`
- Logo je trenutno samo tekst "Mekteb" (linija 108)
- Ne postoji logo fajl u projektu
- Trebam kreirati SVG logo i ažurirati Header komponentu

## 📋 TODO Lista

### [ ] 1. Kreirati SVG logo fajl
- Napraviti profesionalan SVG logo za Mekteb
- Smjestiti ga u `/apps/web/public/` folder
- Logo treba biti jednostavan i relevantan za islamsku školu

### [ ] 2. Ažurirati Header komponentu
- Zamijeniti tekst "Mekteb" sa Image komponentom
- Koristiti Next.js Image komponentu za optimizaciju
- Osigurati da logo bude responzivan (desktop i mobile)

### [ ] 3. Testirati prikaz loga
- Provjeriti da li logo pravilno prikazuje na desktop verziji
- Provjeriti da li logo pravilno prikazuje na mobile verziji
- Provjeriti da link ka dashboard-u i dalje radi

## 📝 Napomene

- Logo će imati dimenzije koje odgovaraju trenutnom headeru (visina oko 40px)
- Logo će biti klikkabilan i voditi na role-based dashboard
- Koristiti Next.js Image komponentu za optimizaciju

---

## 🔄 Progres

- [✅] Zadatak 1: Kreirati SVG logo fajl
- [✅] Zadatak 2: Ažurirati Header komponentu
- [✅] Zadatak 3: Testirati prikaz loga

## ✅ Review Sekcija

### Sažetak Promjena

Uspješno je dodat logo u Header komponentu umjesto teksta "Mekteb".

#### Izmjene u Postojećim Fajlovima

**1. Header.tsx** (`/apps/web/components/Header.tsx`)
- **Import-i:** Dodat import za Next.js `Image` komponentu (linija 5)
- **Logo sekcija:** Zamijenjen tekst "Mekteb" sa Image komponentom (linije 109-116)
  - Source: `/mekteb-logo.jpg`
  - Dimenzije: 50x50px
  - Priority loading za brži prikaz
  - Alt tekst: "Mekteb Logo"
  - Klase: `object-contain` za održavanje proporcija

#### Novi Fajlovi

**2. Logo fajl** (`/apps/web/public/mekteb-logo.jpg`)
- Zeleni logo sa džamijom (minareti i kupola)
- Stilizovano arapsko pismo "dzhb"
- Dimenzije: optimizovane za web prikaz
- Optimizovan Next.js Image komponentom

### Funkcionalnost

**Logo prikaz:**
- Logo se prikazuje u gornjem lijevom uglu headera
- Klikkabilan je i vodi ka role-based dashboard-u (kao i prethodni tekst)
- Responzivan na svim uređajima
- Optimizovan za brzo učitavanje (priority flag)

**Tehničke karakteristike:**
- Next.js Image komponenta za automatsku optimizaciju
- `object-contain` klasa održava proporcije loga
- Priority loading osigurava da se logo učita odmah
- Alt tekst poboljšava pristupačnost

### Testiranje

✅ **Build Status:** Uspješno - `npm run build:web` prolazi bez grešaka
✅ **TypeScript:** Nema type errors
✅ **Image Komponenta:** Ispravno implementirana sa Next.js optimizacijom
✅ **Logo Fajl:** Uspješno kopiran u `/apps/web/public/` folder

### Napomene

- Logo zadržava sve prethodne funkcionalnosti (link ka dashboard-u)
- Logo je vidljiv i na desktop i na mobile verziji
- Zelena boja loga odgovara temi aplikacije
- Logo je relevantan za islamsku školu (džamija i arapsko pismo)
