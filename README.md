# 🕌 Mekteb - Multi-platform Aplikacija za Upravljanje Mektebom

**Mono-repo setup:** Web (Next.js) + Mobile (React Native) + Shared packages

> **Status:** ✅ Mono-repo transformacija završena - Web i Mobile dijele zajedničku logiku

## 📋 O Projektu

Mekteb je moderna multi-platform aplikacija za digitalno upravljanje mektebom. Aplikacija nudi **web** i **mobilnu** verziju sa istom funkcionalnosti, koristeći zajedničku business logiku i podatke.

### 🏗️ Mono-repo Arhitektura

```
/Mekteb (root)
├── apps/
│   ├── web/              # Next.js web aplikacija
│   └── mobile/           # React Native mobile aplikacija
├── packages/
│   └── shared/           # Zajedničke types, data, utils
└── package.json          # Root workspace config
```

### ✨ Glavne Funkcionalnosti

- **Multi-platform** - Web + iOS + Android sa istom funkcionalnosti
- **Shared codebase** - Zajednička business logika i podaci
- **Profili učenika** - Praćenje progresa svakog učenika
- **Nivoi učenja** - Strukturirano praćenje nivoa znanja
- **Prisustvo** - Digitalna evidencija prisustva
- **Multi-uloga sistem** - 4 različita tipa korisnika

### 👥 Uloge Korisnika

1. **Admin** 👨‍💼 - Upravljanje sistemom i pregled statistika
2. **Mualim** 👨‍🏫 - Praćenje učenika i evidentiranje prisustva
3. **Roditelj** 👨‍👩‍👧 - Praćenje progresa djece i komunikacija
4. **Dijete** 👦 - Lični napredak i interaktivno učenje

## 🛠️ Tech Stack

### Web App (Next.js)
- **Framework:** Next.js 15.5 sa App Router
- **React:** 19.1
- **Styling:** Tailwind CSS 4
- **UI:** Radix UI
- **TypeScript:** 5.x

### Mobile App (React Native)
- **Framework:** React Native 0.82
- **Navigation:** React Navigation 7
- **TypeScript:** 5.x
- **Platform:** iOS + Android

### Shared Package
- **TypeScript interfaces** - Student, Mualim, Parent, Subject, etc.
- **Mock data** - Zajednički podaci za obje aplikacije
- **Business logic** - Validacije i funkcije

## 📦 Instalacija

### Preduslovi

**Za Web:**
- Node.js 20+ i npm

**Za Mobile:**
- Node.js 20+ i npm
- **iOS:** macOS sa Xcode instaliranim + CocoaPods
- **Android:** Android Studio + Android SDK + Java JDK 17+

### Koraci

1. **Kloniraj repozitorij:**
```bash
git clone https://github.com/wanne94/Mekteb.git
cd Mekteb
```

2. **Instaliraj sve dependencies (root + web + mobile):**
```bash
npm install
```

## 🚀 Pokretanje Aplikacija

### Pokreni Web + Mobile istovremeno (Preporučeno)

```bash
# Pokreni oba projekta paralelno
npm run dev
```

Ova komanda pokreće:
- **Web** na [http://localhost:3000](http://localhost:3000)
- **Mobile** Metro bundler na port 8081

Output je obojeno za lakše razlikovanje:
- 🔵 **WEB** - Next.js development server (cyan)
- 🟣 **MOBILE** - Metro bundler (magenta)

### Pokretanje Pojedinačno

**Web Aplikacija:**
```bash
npm run dev:web       # Development server
npm run build:web     # Production build
```

**Mobile Aplikacija:**

*iOS:*
```bash
cd apps/mobile/ios && pod install && cd ../../..  # Prvi put
npm run ios                                        # Pokreni na iOS simulatoru
```

*Android:*
```bash
npm run android       # Pokreni na Android emulatoru
```

*Metro bundler samo:*
```bash
npm run dev:mobile    # Ako već imaš app pokrenut
```

## 📜 Dostupni Skriptovi

### Root level:
- `npm run dev` - **Pokreni web + mobile istovremeno** ⭐
- `npm run dev:web` - Pokreni samo web development server
- `npm run dev:mobile` - Pokreni samo Metro bundler
- `npm run android` - Pokreni Android app
- `npm run ios` - Pokreni iOS app
- `npm run build:web` - Build web production
- `npm run clean` - Očisti sve node_modules

### Workspace-specific:
```bash
npm run <script> --workspace=@mekteb/web
npm run <script> --workspace=@mekteb/mobile
```

## 📁 Struktura Projekta

```
/Mekteb
├── apps/
│   ├── web/                    # Next.js web aplikacija
│   │   ├── app/               # App Router pages
│   │   ├── components/        # React komponente
│   │   ├── lib/               # Web-specific utils
│   │   └── package.json       # @mekteb/web
│   │
│   └── mobile/                # React Native aplikacija
│       ├── src/
│       │   ├── screens/       # Screen komponente
│       │   ├── navigation/    # Navigation setup
│       │   └── theme/         # Theme i colors
│       ├── android/           # Android native
│       ├── ios/               # iOS native
│       └── package.json       # @mekteb/mobile
│
├── packages/
│   └── shared/                # Zajednički package
│       ├── src/
│       │   ├── types/         # TypeScript interfaces
│       │   └── data/          # Mock data i funkcije
│       └── package.json       # @mekteb/shared
│
└── package.json               # Root workspace config
```

## 🎨 Design Sistem

- **Web:** Tailwind CSS + Radix UI + Responzivni dizajn
- **Mobile:** React Native styling + Platform-specific komponente
- **Zajednički:** Ista color paleta i design principi

## 🔄 Development Workflow

1. **Shared package** - Dodaj nove types ili data u `packages/shared/`
2. **Web** - Importuj iz `@mekteb/shared` u web aplikaciji
3. **Mobile** - Importuj iz `@mekteb/shared` u mobile aplikaciji
4. **Hot reload** - Promjene u shared paketu automatski se vide u oba projekta

## 🚢 Deployment

### Web (Vercel):
```bash
cd apps/web
vercel --prod
```

### Mobile:
- **iOS:** Xcode → Archive → Upload to App Store Connect
- **Android:** `cd apps/mobile/android && ./gradlew bundleRelease`

## 🤝 Doprinos

Za prijedloge i feedback, molimo otvorite issue ili pull request.

## 📝 Licenca

MIT License - Slobodno koristite projekat za učenje i razvoj.

## 👨‍💻 Autor

[Avdo](https://github.com/wanne94)

---

**Napraveno sa ❤️ koristeći Next.js, React Native i TypeScript**
