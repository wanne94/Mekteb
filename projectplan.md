# Plan: Mono-repo Setup - Next.js Web + React Native Mobile

**Datum:** 2025-10-18

## 🎯 Cilj
Transformisati trenutni Next.js projekat u mono-repo strukturu sa:
- **Web app** (Next.js - postojeći projekat)
- **Mobile app** (React Native CLI - novi projekat)
- **Shared packages** (zajednička logika, tipovi, utils)

## 📐 Konačna Arhitektura

```
/Mekteb (root)
├── apps/
│   ├── web/              # Next.js aplikacija (trenutni projekat)
│   └── mobile/           # React Native aplikacija (iOS + Android)
├── packages/
│   ├── shared/           # Zajednička business logika, types, utils, data
│   └── config/           # Zajedničke konfiguracije (tsconfig)
├── package.json          # Root workspace config (npm workspaces)
├── .gitignore            # Ažuriran za mono-repo
└── README.md             # Ažuriran sa instrukcijama
```

## ✅ TODO Lista

### 1. Kreiranje osnovne mono-repo strukture
- [ ] Backup trenutnog projekta (opciono)
- [ ] Kreirati `apps/` folder
- [ ] Kreirati `packages/` folder
- [ ] Kreirati root `package.json` sa npm workspaces
- [ ] Ažurirati `.gitignore` za mono-repo

### 2. Setup shared package
- [ ] Kreirati `packages/shared/` folder strukturu
- [ ] Kreirati `packages/shared/package.json`
- [ ] Kreirati `packages/shared/tsconfig.json`
- [ ] Kreirati `packages/shared/src/` sa folderima (types, utils, constants, data)
- [ ] Ekstraktovati sve TypeScript interfejse iz `lib/mockData.ts` u `packages/shared/src/types/`
- [ ] Premjestiti mock data u `packages/shared/src/data/`
- [ ] Kreirati barrel exports (`packages/shared/src/index.ts`)

### 3. Premještanje Next.js projekta u apps/web
- [ ] Kreirati `apps/web/` folder
- [ ] Kopirati sve fajlove osim node_modules i .next u `apps/web/`
- [ ] Ažurirati `apps/web/package.json` (dodati name: "@mekteb/web")
- [ ] Dodati dependency na `@mekteb/shared` u `apps/web/package.json`
- [ ] Ažurirati importove u `apps/web/` da koriste `@mekteb/shared`
- [ ] Obrisati stare fajlove iz roota (ali ZADRŽATI .git, .gitignore, README.md)
- [ ] Instalirati dependencies: `npm install` iz roota

### 4. Testiranje web aplikacije nakon refaktoringa
- [ ] Pokrenuti `npm run dev --workspace=@mekteb/web`
- [ ] Provjeriti da se sve stranice učitavaju
- [ ] Provjeriti da nema TypeScript grešaka
- [ ] Pokrenuti build: `npm run build --workspace=@mekteb/web`

### 5. Setup React Native mobile aplikacije
- [ ] Inicijalizovati React Native projekat: `npx react-native@latest init mobile --directory apps/mobile --pm npm --skip-install`
- [ ] Ažurirati `apps/mobile/package.json` (dodati name: "@mekteb/mobile")
- [ ] Dodati dependency na `@mekteb/shared` u `apps/mobile/package.json`
- [ ] Setup React Navigation (stack + tab navigation)
- [ ] Instalirati potrebne dependencije (@react-navigation/native, @react-navigation/stack, @react-navigation/bottom-tabs)
- [ ] Setup React Native Paper ili custom styling system
- [ ] Konfiguracija Metro bundler za mono-repo (metro.config.js)
- [ ] Konfiguracija TypeScript paths za shared package

### 6. Kreiranje osnovne mobilne strukture
- [ ] Setup folder struktura (src/screens/, src/components/, src/navigation/, src/theme/)
- [ ] Kreirati NavigationContainer sa root navigator
- [ ] Kreirati AuthStack (Login screen)
- [ ] Kreirati MainStack sa TabNavigator
- [ ] Kreirati osnovni theme/colors sistem
- [ ] Setup assets i images folder

### 7. Implementacija mobilnih screen-ova
- [ ] Kreirati LoginScreen (`src/screens/LoginScreen.tsx`)
- [ ] Kreirati DemoScreen - izbor uloga (`src/screens/DemoScreen.tsx`)
- [ ] Kreirati AdminScreen (`src/screens/AdminScreen.tsx`)
- [ ] Kreirati MualimScreen (`src/screens/MualimScreen.tsx`)
- [ ] Kreirati RoditeljScreen (`src/screens/RoditeljScreen.tsx`)
- [ ] Kreirati DijeteScreen (`src/screens/DijeteScreen.tsx`)
- [ ] Import shared data i types u sve screen-ove

### 8. Dokumentacija
- [ ] Ažurirati root `README.md` sa mono-repo instrukcijama
- [ ] Dodati development workflow (kako pokrenuti web/mobile)
- [ ] Dodati arhitekturnu dokumentaciju
- [ ] Kreirati `CONTRIBUTING.md` ako treba

### 9. Finalizacija i testiranje
- [ ] Testirati oba projekta da rade istovremeno
- [ ] Provjeriti da share-uju iste podatke
- [ ] Testirati hot reload na obje aplikacije
- [ ] Pokrenuti build oba projekta
- [ ] Commit svih promjena sa git

---

## 📦 Tehnički Detalji

### Root package.json (npm workspaces)
```json
{
  "name": "@mekteb/root",
  "private": true,
  "workspaces": [
    "apps/*",
    "packages/*"
  ],
  "scripts": {
    "dev:web": "npm run dev --workspace=@mekteb/web",
    "dev:mobile": "npm run start --workspace=@mekteb/mobile",
    "android": "npm run android --workspace=@mekteb/mobile",
    "ios": "npm run ios --workspace=@mekteb/mobile",
    "build:web": "npm run build --workspace=@mekteb/web",
    "build:android": "npm run build:android --workspace=@mekteb/mobile",
    "build:ios": "npm run build:ios --workspace=@mekteb/mobile"
  }
}
```

### packages/shared struktura
```
packages/shared/
├── src/
│   ├── types/
│   │   ├── index.ts         # Barrel export
│   │   ├── user.ts          # User, Mualim, Parent, Student interfejsi
│   │   ├── razred.ts        # Razred interface
│   │   ├── oblast.ts        # Oblast, Predmet interfejsi
│   │   ├── lesson.ts        # Lesson, Attendance interfejsi
│   │   └── message.ts       # Message interface
│   ├── data/
│   │   ├── index.ts         # Barrel export
│   │   ├── users.ts         # Mock users data
│   │   ├── razredi.ts       # Mock razredi data
│   │   ├── oblasti.ts       # Mock oblasti data
│   │   └── lessons.ts       # Mock lessons data
│   ├── utils/
│   │   └── index.ts         # Utility funkcije
│   ├── constants/
│   │   └── index.ts         # Konstante
│   └── index.ts             # Main barrel export
├── package.json
└── tsconfig.json
```

### Mobile Tech Stack
- **React Native CLI** (latest ~0.76+)
- **React Navigation** (v6+) - Stack + Bottom Tabs
- **TypeScript**
- **React Native Paper** ili **styled-components** (styling)
- **Metro Bundler** (sa mono-repo config)

### Metro Bundler Config (kritično za mono-repo)
```javascript
// apps/mobile/metro.config.js
const path = require('path');
const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

const config = {
  projectRoot: __dirname,
  watchFolders: [
    path.resolve(__dirname, '../../packages'),  // Watch shared packages
    path.resolve(__dirname, '../..'),            // Watch root
  ],
  resolver: {
    nodeModulesPaths: [
      path.resolve(__dirname, 'node_modules'),
      path.resolve(__dirname, '../../node_modules'),
    ],
  },
};

module.exports = mergeConfig(defaultConfig, config);
```

### Web Tech Stack (existing)
- **Next.js 15.5.5**
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui**

---

## 🎯 Prednosti

1. **Dijeljenje koda**:
   - TypeScript tipovi identični za web i mobile
   - Mock data identičan
   - Validacije i business logika dijeljena

2. **Nezavisnost platformi**:
   - Web: Optimizovan Next.js sa SSR
   - Mobile: Čisti React Native sa punom kontrolom nad native kodom

3. **Jednostavno održavanje**:
   - Jedan `npm install` u rootu instalira sve
   - Promjena u shared paketu odmah vidljiva na oba projekta
   - Verzionisanje na jednom mjestu

4. **Skalabilnost**:
   - Lako dodavanje novih shared paketa
   - Lako dodavanje drugih aplikacija (desktop, CLI, etc.)

---

## 📝 Napomene

- **Git history** će ostati netaknut
- **Web aplikacija** će raditi identično kao prije, samo sa drugačijim importovima
- **Mobile aplikacija** će biti potpuno nova ali će koristiti istu logiku
- **Shared package** će biti internal (neće se publishovati na npm)

### Preduvjeti za React Native razvoj:
- **macOS** (za iOS development): Xcode instaliran
- **Android**: Android Studio i Android SDK instalirani
- **Node.js** 18+ i npm
- **Java JDK** 17+ (za Android)
- **CocoaPods** (za iOS dependencies)

### Potencijalni izazovi:
1. **Metro bundler config** - Mora biti pravilno konfigurisan za mono-repo
2. **Symlinks** - React Native može imati problema sa symlink-ovima (npm workspaces koristi symlinks)
3. **Native modules** - Ako koristiš native module, moraš ih pravilno linkati
4. **iOS build** - Zahtjeva dodatnu konfiguraciju CocoaPods-a
5. **TypeScript paths** - Moraju biti konfigurisani u tsconfig.json i metro.config.js

---

## 🎯 Review Sekcija
(Popuniće se nakon implementacije)
