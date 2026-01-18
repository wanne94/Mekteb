# Mekteb Design System

Ovaj dokument definiše sve stilske odluke za Mekteb aplikaciju kako bi dizajn bio konzistentan kroz cijelu aplikaciju.

## Paleta Boja (Bazirano na Logu)

Logo koristi **zlatnu** i **tamno sivu** kao primarne boje.

### Primarne Boje - Zlatna/Amber (iz loga #E5A800)
| Nivo | HEX | Upotreba |
|------|-----|----------|
| 50 | `#FFFBEB` | Svijetla pozadina |
| 100 | `#FEF3C7` | Hover pozadina |
| 200 | `#FDE68A` | Blagi akcent |
| 300 | `#FCD34D` | Svjetliji akcent |
| 400 | `#FBBF24` | Hover stanje |
| **500** | `#E5A800` | **Glavna primarna** |
| 600 | `#CA8A04` | Hover na primarnoj |
| 700 | `#A16207` | Active stanje |
| 800 | `#854D0E` | Tamni akcent |
| 900 | `#713F12` | Najtamnija |

### Neutralne Boje - Siva (iz loga #5C5C5C)
| Nivo | HEX | Upotreba |
|------|-----|----------|
| 50 | `#FAFAFA` | Pozadina |
| 100 | `#F4F4F5` | Sekundarna pozadina |
| 200 | `#E4E4E7` | Borderi |
| 300 | `#D4D4D8` | Disabled elementi |
| 400 | `#A1A1AA` | Placeholder tekst |
| **500** | `#5C5C5C` | **Sekundarni tekst** |
| 600 | `#52525B` | Body tekst |
| 700 | `#3F3F46` | Naslovi |
| 800 | `#27272A` | Dark mode pozadina |
| 900 | `#18181B` | Dark mode elementi |

### Semantičke Boje (ostaju standardne)
- **Zelena (Success):** `#10B981` (success-500)
- **Narandžasta (Warning):** `#F59E0B` (warning-500)
- **Crvena (Error/Alert):** `#EF4444` (error-500)
- **Plava (Info):** `#3B82F6` (info-500) - samo za info elemente

### Pravila
- ❌ **NIKADA ne koristiti:** ljubičastu (`purple`), ružičastu (`pink`), indigo
- ❌ **NE koristiti plavu kao primarnu** - plava je rezervisana samo za info
- ✅ **Koristiti za gradijenate:** zlatna + zlatna, zlatna + neutral
- ✅ **Koristiti za pozadine:** `neutral-50`, `neutral-100`, `primary-50`

## Gradijenti

### Background Gradijenti
```css
/* Glavni background za sekcije */
bg-gradient-to-br from-primary-50 to-neutral-100

/* Alternativni background */
bg-neutral-50

/* Kartice i CTA elementi - glow efekat */
bg-gradient-to-r from-primary-400 to-primary-600 rounded-3xl blur-2xl opacity-20
```

### Element Gradijenti
```css
/* Dugmad i headeri - primarna akcija (zlatna) */
bg-gradient-to-r from-primary-500 to-primary-600
hover:from-primary-600 hover:to-primary-700

/* Ikonice - zelena (success) */
bg-gradient-to-br from-green-400 to-green-600

/* Ikonice - zlatna (primary) */
bg-gradient-to-br from-primary-400 to-primary-600

/* Ikonice - zlatna svjetlija */
bg-gradient-to-br from-primary-300 to-primary-500
```

## Tipografija

### Font Size

#### Naslovi (Headings)
- **H1 (Hero/Main):** `text-5xl md:text-7xl` - Veliki naslovi za hero sekcije
- **H2 (Section):** `text-3xl md:text-5xl` - Naslovi sekcija
- **H3 (Subsection):** `text-3xl` - Podnaslovi
- **H4 (Card/Component):** `text-xl` - Naslovi kartica

#### Tekst (Body)
- **Large:** `text-xl md:text-3xl` - Hero podnaslov
- **Medium:** `text-lg md:text-xl` - Važni opisi
- **Regular:** `text-lg` - Standardni tekst
- **Small:** `text-sm` - Manje dodatne informacije
- **Extra Small:** `text-xs` - Footer, disclaimer

### Font Weight
- **Bold:** `font-bold` - Za sve naslove
- **Semibold:** `font-semibold` - Za dugmad i istaknute elemente
- **Regular:** (default) - Za body tekst

### Boje Teksta
- **Naslovi:** `text-slate-900`, `text-gray-900`, `text-white` (na tamnim pozadinama)
- **Body tekst:** `text-slate-600`, `text-gray-600`
- **Sekundarni tekst:** `text-slate-400`, `text-gray-400`, `text-white/80`, `text-white/90`

## Spacing

### Padding
- **Sekcije:** `py-24 px-4` - Vertikalno 24, horizontalno 4
- **Kartice (Content):** `pt-8 pb-8 px-8` - Izbalansiran padding
- **Kartice (Header):** Ugrađen u Card komponentu
- **Mali elementi:** `p-3`, `p-4` - Za ikonice i male containere

### Margin
- **Između sekcija:** `mb-16` - Razmak između većih elemenata
- **Između elemenata:** `mb-8`, `mb-4` - Standardan razmak
- **Između malih elemenata:** `mb-2`, `mb-3` - Manji razmak
- **Gap između flex/grid elemenata:** `gap-2`, `gap-4`, `gap-6`, `gap-12`

### Max Width
- **Glavni container:** `max-w-7xl mx-auto` - Za sekcije
- **Tekst container:** `max-w-3xl mx-auto` - Za tekst u centru
- **Forma/Kartica:** `max-w-md`, `max-w-2xl` - Za forme i kartice

## Komponente

### Dugmad (Buttons)

#### Primarno Dugme
```jsx
<Button className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
  Text
</Button>
```

#### Veliko CTA Dugme
```jsx
<Button className="w-full text-xl py-8 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 font-semibold">
  Text ✨
</Button>
```

### Kartice (Cards)

#### Osnovna Kartica
```jsx
<Card className="shadow-2xl border-2 border-white/50 backdrop-blur-sm bg-white/90">
  <CardHeader className="bg-gradient-to-r from-primary-500 to-primary-600 text-white">
    <CardTitle>Naslov</CardTitle>
    <CardDescription className="text-primary-50">Opis</CardDescription>
  </CardHeader>
  <CardContent>
    Content
  </CardContent>
</Card>
```

### Ikonice (Icons)

#### Benefit Ikonica sa Gradijentom
```jsx
<div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center text-3xl shadow-lg shadow-primary-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
  🎯
</div>
```

## Animacije i Tranzicije

### Hover Efekti
```css
/* Dugmad */
hover:shadow-xl hover:scale-105 transition-all duration-300

/* Kartice */
hover:scale-[1.02] transition-all duration-500

/* Ikonice */
group-hover:scale-110 group-hover:rotate-3 transition-all duration-300

/* Elementi sa translacijom */
hover:translate-x-2 transition-transform duration-300
```

### Animacije
```css
/* Bounce efekat */
animate-bounce

/* Blob animacija (za background elemente) */
animate-blob
animation-delay-2000
animation-delay-4000
```

## Layout Patterns

### Hero Sekcija
```jsx
<div className="relative h-screen flex items-center justify-center">
  {/* Video ili slika pozadina */}
  <div className="absolute inset-0 bg-black/60"></div>

  {/* Content */}
  <div className="relative z-10 text-center px-4 space-y-6 max-w-4xl mx-auto">
    <h1 className="text-5xl md:text-7xl font-bold text-white">Naslov</h1>
    <p className="text-xl md:text-3xl text-white/90">Podnaslov</p>
  </div>
</div>
```

### Sekcija sa Sadržajem
```jsx
<div className="relative bg-gradient-to-br from-primary-50 to-slate-100 py-24 px-4">
  <div className="max-w-7xl mx-auto relative z-10">
    {/* Naslov */}
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
        Naslov Sekcije
      </h2>
      <p className="text-xl text-slate-600 max-w-3xl mx-auto">
        Opis sekcije
      </p>
    </div>

    {/* Content */}
  </div>
</div>
```

### Grid Layout (Benefits/Features)
```jsx
<div className="grid lg:grid-cols-2 gap-12 items-center">
  {/* Lijeva strana */}
  <div className="space-y-6">
    {/* Benefit items */}
  </div>

  {/* Desna strana */}
  <div className="relative">
    {/* CTA kartica ili slika */}
  </div>
</div>
```

## Shadows

### Shadow Levels
```css
/* Light shadow */
shadow-lg

/* Medium shadow */
shadow-xl

/* Heavy shadow (kartice) */
shadow-2xl

/* Colored shadow (ikonice) */
shadow-lg shadow-primary-500/30
shadow-lg shadow-teal-500/30
shadow-lg shadow-green-500/30
```

## Border Radius

```css
/* Male komponente */
rounded-lg

/* Kartice */
rounded-xl

/* Glow efekti */
rounded-3xl

/* Ikonice */
rounded-full
```

## Pravila za Konzistentnost

### ✅ DO
- Koristi definirane boje iz palete
- Koristi gradijenate za CTA elemente
- Održavaj konzistentan spacing između elemenata
- Dodaj hover efekte na interaktivne elemente
- Koristi shadow za dubinu
- Koristi consistent border-radius

### ❌ DON'T
- Ne koristi ljubičastu, ružičastu ili indigo boju
- Ne miješaj različite stilove dugmadi
- Ne koristi previše različitih font veličina
- Ne zaboravi hover/focus stanja
- Ne koristi inline stilove (osim gdje je neophodno)
- Ne pravi vlastite boje van palete

## Responsive Design

### Breakpoints
- **Mobile:** Default
- **Tablet:** `md:` (768px)
- **Desktop:** `lg:` (1024px)

### Common Patterns
```css
/* Text size responsive */
text-3xl md:text-5xl

/* Grid responsive */
grid-cols-1 md:grid-cols-2 lg:grid-cols-3

/* Padding responsive */
py-12 md:py-24

/* Hide on mobile */
hidden md:block
```

## Pristupačnost

### Kontrast
- Koristi dovoljno visok kontrast za tekst (min 4.5:1)
- Bijeli tekst na gradijent pozadini mora biti čitljiv

### Focus States
- Dodaj focus-visible states za keyboard navigaciju
- Koristi outline ili ring utilities

### ARIA Labels
- Dodaj aria-label gdje je potrebno
- Koristi semantic HTML

---

**Napomena:** Ovaj dokument treba ažurirati kada se donesu nove stilske odluke. Konzistentnost je ključ za profesionalan izgled aplikacije.

**Zadnje ažurirano:** 15. Januar 2026

## Centralizirana Paleta Boja

Boje su sada centralizirane u `packages/shared/src/constants/colors.ts`. Import:

```typescript
import { colors, primaryColors, neutralColors } from '@mekteb/shared';
```

### Lokacije definicija boja:
- **Shared:** `packages/shared/src/constants/colors.ts` - centralna paleta
- **Web:** `apps/web/app/globals.css` - CSS varijable u OKLCH formatu
- **Mobile:** `apps/mobile/src/constants/colors.ts` - Colors objekt
- **Mobile Tailwind:** `apps/mobile/tailwind.config.js` - Tailwind konfiguracija
