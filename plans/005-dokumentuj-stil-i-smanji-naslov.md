# Plan 005: Dokumentuj Stil Aplikacije i Smanji Naslov

## Problem
1. Nema dokumentacije o stilovima aplikacije za konzistentnost
2. Naslov "Upiši dijete u mekteb" na homepage-u je prevelik

## Promjene

### TODO Lista

- [x] Kreirati dokument sa definisanim stilovima aplikacije (boje, fontovi, veličine, spacing, itd.)
- [x] Smanjiti naslov sekcije za upis na homepage-u
- [x] Testirati da sve izgleda dobro

## Review

### Napravljene Promjene

#### 1. Kreiran Design System Dokument (DESIGN_SYSTEM.md)

Kreiran sveobuhvatan dokument koji definiše:

**Paleta Boja:**
- Primarne: plava, cyan, teal
- Neutralne: gray, slate
- Pravilo: ❌ Nikada ljubičasta, ružičasta, indigo

**Gradijenti:**
- Background gradijenti za sekcije
- Element gradijenti za dugmad, ikonice
- Svi sa jasnim primerima koda

**Tipografija:**
- Font veličine za H1-H4, body tekst
- Font weights i boje teksta
- Responsive patterns

**Spacing:**
- Padding za sekcije, kartice, male elemente
- Margin između elemenata
- Max width containeri

**Komponente:**
- Primarne i velike CTA dugmad
- Kartice sa headerima
- Ikonice sa gradijentima
- Svi sa ready-to-use kodom

**Animacije i Tranzicije:**
- Hover efekti za dugmad, kartice, ikonice
- Animacije (bounce, blob)

**Layout Patterns:**
- Hero sekcije
- Content sekcije
- Grid layouts

**Shadows, Border Radius, Responsive Design, Pristupačnost:**
- Kompletna dokumentacija za sve

**Pravila za Konzistentnost:**
- ✅ DO / ❌ DON'T liste za održavanje standarda

#### 2. Smanjen Naslov na Homepage-u (apps/web/app/page.tsx, linija 153)

- **Prije:** `text-4xl md:text-6xl`
- **Poslije:** `text-3xl md:text-5xl`
- **Razlog:** Naslov je bio prevelik, sada prati design system standard za H2 (Section naslove)

#### 3. Testiranje
- ✅ Server se uspješno pokreće na `http://localhost:3001`
- ✅ Nema kompajliranja grešaka
- ✅ Naslov je sada manje napadna

### Rezultat

Aplikacija sada ima:
- **Dokumentovan Design System** - Svi stilovi su jasno definirani u `DESIGN_SYSTEM.md`
- **Konzistentan dizajn** - Lako održavanje i dodavanje novih komponenti
- **Optimizovan naslov** - "Upiši dijete u mekteb" je sada balansiran sa ostatkom stranice
- **Reference za buduće izmjene** - Svi developeri mogu pratiti isti standard

**Lokacija dokumenta:** `/DESIGN_SYSTEM.md` (u root-u projekta)
