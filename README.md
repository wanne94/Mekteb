# 🕌 Mekteb - Demo Aplikacija za Upravljanje Mektebom

Moderna web aplikacija za digitalno upravljanje mektebom, napravljena sa Next.js 15 i React 19.

> **Status:** ✅ Build fix deployed - mockData moved to /lib folder

## 📋 O Projektu

Mekteb je interaktivna demo aplikacija koja omogućava upravljanje mektebom sa različitim ulogama korisnika. Aplikacija nudi poseban interfejs za administratore, muallime, roditelje i djecu.

### ✨ Glavne Funkcionalnosti

- **Profili učenika** - Praćenje progresa svakog učenika
- **Nivoi učenja** - Struktuirano praćenje nivoa znanja
- **Prisustvo** - Digitalna evidencija prisustva
- **Multi-uloga sistem** - 4 različita tipa korisnika sa prilagođenim interfejsima

### 👥 Uloge Korisnika

1. **Admin** 👨‍💼
   - Upravljanje celim sistemom
   - Pregled svih korisnika i statistika
   - Konfigurisanje postavki

2. **Mualim** 👨‍🏫
   - Praćenje učenika
   - Evidentiranje prisustva
   - Pregled napretka grupe

3. **Roditelj** 👨‍👩‍👧
   - Praćenje progresa djece
   - Komunikacija sa mualimom
   - Pregled prisustva

4. **Dijete** 👦
   - Lični napredak
   - Interaktivne lekcije
   - Gamifikacija učenja

## 🚀 Live Demo

> **Coming Soon** - Link ka live verziji će biti dodan nakon Vercel deployment-a

## 🛠️ Tehnologije

- **Framework:** [Next.js 15.5](https://nextjs.org/) sa App Router
- **React:** 19.1
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components:** [Radix UI](https://www.radix-ui.com/)
- **TypeScript:** 5.x
- **Icons:** [Lucide React](https://lucide.dev/)

## 📦 Instalacija

### Preduslovi

- Node.js 20.x ili noviji
- npm, yarn, pnpm ili bun

### Koraci

1. **Klonirajte repozitorij:**
```bash
git clone https://github.com/wanne94/Mekteb.git
cd Mekteb
```

2. **Instalirajte zavisnosti:**
```bash
npm install
# ili
yarn install
# ili
pnpm install
```

3. **Pokrenite development server:**
```bash
npm run dev
```

4. **Otvorite aplikaciju:**
Otvorite [http://localhost:3000](http://localhost:3000) u browseru

## 📜 Dostupni Skriptovi

- `npm run dev` - Pokreće development server sa Turbopack-om
- `npm run build` - Kreira production build
- `npm run start` - Pokreće production server
- `npm run lint` - Pokreće ESLint provjeru koda

## 📁 Struktura Projekta

```
mekteb-demo/
├── app/                    # Next.js App Router
│   ├── demo/              # Demo stranice
│   │   ├── admin/         # Admin dashboard
│   │   ├── mualim/        # Mualim dashboard
│   │   ├── roditelj/      # Roditelj dashboard
│   │   └── dijete/        # Dijete dashboard
│   ├── page.tsx           # Homepage sa login karticama
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Globalni stilovi
├── components/            # React komponente
│   └── ui/               # UI komponente (shadcn/ui)
├── lib/                   # Utility funkcije
├── public/               # Statički fajlovi
│   └── hero-video.mov    # Hero video za homepage
└── temp/                 # Privremeni fajlovi
```

## 🎨 Design Sistem

Aplikacija koristi moderan i čist design sistem sa:
- Responzivni dizajn (mobile-first pristup)
- Tamna i svijetla tema opcija
- Konzistentne animacije i hover efekti
- Accessibility best practices

## 🚢 Deployment na Vercel

Ovaj projekat je optimizovan za deployment na Vercel platformi:

1. Push kod na GitHub repozitorij
2. Import repozitorija u Vercel
3. Vercel automatski detektuje Next.js projekt
4. Deploy sa jednim klikom

Za detaljnije instrukcije, pogledajte [Vercel deployment dokumentaciju](https://vercel.com/docs).

## 🤝 Doprinos

Ovo je demo projekat. Za prijedloge i feedback, molimo otvorite issue ili pull request.

## 📝 Licenca

MIT License - Slobodno koristite projekat za učenje i razvoj.

## 👨‍💻 Autor

[Avdo](https://github.com/wanne94)

---

**Napraveno sa ❤️ koristeći Next.js i React**
