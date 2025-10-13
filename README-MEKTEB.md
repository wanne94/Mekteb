# Mekteb Demo Aplikacija

Moderna Next.js aplikacija za prikaz interfejsa za praćenje učenika u mektebu.

## 🚀 Tehnologije

- **Next.js 15.5.5** - React framework sa App Router
- **TypeScript** - Type-safe razvoj
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Moderna UI komponenta biblioteka

## 📋 Funkcionalnosti

### Stranice

1. **Landing page** (/)
   - Hero sekcija sa opisom
   - Feature kartice
   - Dugme za pristup demo aplikaciji

2. **Demo stranica** (/demo)
   - Izbor između 4 uloge: Admin, Mualim, Roditelj, Dijete
   - Navigacija na odgovarajuće panele

3. **Paneli za uloge**
   - **Admin Panel** - Pregled svih učenika i statistike
   - **Mualim Panel** - Praćenje svojih učenika
   - **Roditelj Panel** - Uvid u napredak djeteta
   - **Dijete Panel** - Pregled vlastitog napretka

### Svaki panel sadrži 3 taba:

1. **Pregled** - Statistički podaci i dashboard
2. **Profil učenika** - Osnovi podaci i nivoi učenja
3. **Prisustvo** - Tabela evidencije prisustva

### Nivoi učenja

- **I stepen (Osnove)**: Šehadet, Fatiha, Kratkih 10 sura
- **II stepen (Sufara)**: Elif, Be, Te
- **V stepen (Hifz)**: 30. džuz (Amme), 29. džuz (Tebarek)

Svaki nivo ima:
- Checkbox listu (disabled za demo)
- Progress bar sa procentom napretka

## 🛠️ Instalacija i pokretanje

### Preduvjeti
- Node.js 18+ instaliran
- npm ili yarn

### Koraci

1. **Pozicionirajte se u projekat:**
```bash
cd mekteb-demo
```

2. **Instalirajte dependencies (ako već nisu instalirani):**
```bash
npm install
```

3. **Pokrenite development server:**
```bash
npm run dev
```

4. **Otvorite browser:**
```
http://localhost:3000
```

## 📦 Build za produkciju

```bash
npm run build
npm start
```

## 📁 Struktura projekta

```
mekteb-demo/
├── app/
│   ├── demo/
│   │   ├── admin/page.tsx       # Admin panel
│   │   ├── mualim/page.tsx      # Mualim panel
│   │   ├── roditelj/page.tsx    # Roditelj panel
│   │   ├── dijete/page.tsx      # Dijete panel
│   │   └── page.tsx             # Demo stranica (izbor uloga)
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Landing page
│   └── globals.css              # Globalni stilovi
├── components/ui/               # shadcn/ui komponente
│   ├── button.tsx
│   ├── card.tsx
│   ├── checkbox.tsx
│   ├── progress.tsx
│   ├── table.tsx
│   └── tabs.tsx
├── lib/
│   └── utils.ts                 # Utility funkcije
└── temp/                        # Testni fajlovi
```

## 🎨 Dizajn karakteristike

- ✅ Responzivni dizajn (mobile-first)
- ✅ Moderna gradient pozadina
- ✅ Čiste i intuitivne kartice
- ✅ Konzistentan UI kroz sve stranice
- ✅ Tailwind CSS utility klase
- ✅ shadcn/ui komponente

## 📝 Napomene

- Ovo je **demo aplikacija** - svi podaci su statični
- Nema backend-a niti baze podataka
- Nema autentifikacije/logina
- Checkboxovi su disabled za prikaz
- Podaci su hardkodirani za demo svrhe

## 🔄 Development komande

```bash
# Pokretanje dev servera
npm run dev

# Build za produkciju
npm run build

# Pokretanje production build-a
npm start

# Linting
npm run lint
```

## 📞 Podrška

Za pitanja ili probleme, kontaktirajte developera.

---

**Mekteb Demo** © 2025
