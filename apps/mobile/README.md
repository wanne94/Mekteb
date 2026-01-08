# Mekteb Mobile App

React Native mobilna aplikacija za Mekteb sistem, razvijena sa Expo toolingom.

## Tech Stack

- **Framework:** React Native 0.81.4
- **Build Tool:** Expo SDK 54
- **Language:** TypeScript 5.9.2
- **Navigation:** React Navigation 7
- **UI:** Čist React Native (View, Text, StyleSheet, TouchableOpacity)
- **Shared Code:** @mekteb/shared paket (tipovi i podaci)

## Folder Struktura

```
apps/mobile/
├── assets/              # Slike, ikonice, splash screen
├── src/
│   ├── components/      # Reusable React Native komponente
│   │   ├── Button.tsx   # Button komponenta (TouchableOpacity)
│   │   ├── Card.tsx     # Card komponenta (View sa shadow)
│   │   ├── Input.tsx    # Input komponenta (TextInput wrapper)
│   │   └── index.ts
│   ├── constants/       # Boje, theme, spacing
│   │   ├── colors.ts    # Color palette
│   │   ├── theme.ts     # Theme configuration
│   │   └── index.ts
│   ├── hooks/           # Custom React hooks
│   ├── navigation/      # React Navigation setup
│   │   ├── RootNavigator.tsx  # Main navigator
│   │   └── index.ts
│   ├── screens/         # App screens
│   │   ├── HomeScreen.tsx     # Home ekran
│   │   ├── LoginScreen.tsx    # Login ekran
│   │   ├── ProfileScreen.tsx  # Profile ekran
│   │   └── index.ts
│   ├── types/           # Mobile-specific TypeScript tipovi
│   └── utils/           # Helper funkcije
├── App.tsx              # Root komponenta
├── app.json             # Expo konfiguracija
├── metro.config.js      # Metro bundler config (monorepo)
├── package.json         # Dependencies i skripte
└── tsconfig.json        # TypeScript konfiguracija

## Pokretanje Aplikacije

### Preduvjeti

```bash
# Node.js 18+
node --version

# Expo CLI (opciono - može i preko npx)
npm install -g expo-cli
```

### Instalacija

Iz root foldera:

```bash
# Instalirati sve dependencies
npm install

# Ili samo za mobile app
npm install --workspace=@mekteb/mobile
```

### Development

**Iz root foldera:**

```bash
# Pokrenuti samo mobile app
npm run dev:mobile

# Pokrenuti i web i mobile zajedno
npm run dev
```

**Iz apps/mobile foldera:**

```bash
# Start Metro bundler
npm start

# Android
npm run android

# iOS (samo macOS)
npm run ios

# Web (za testiranje u browseru)
npm run web
```

### Testiranje na uređajima

#### Expo Go aplikacija (Najbrži način)

1. Instalirati Expo Go sa App Store (iOS) ili Google Play (Android)
2. Pokrenuti `npm start` ili `npm run dev:mobile`
3. Skenirati QR kod sa Expo Go aplikacijom

#### Emulator/Simulator

**Android Emulator:**

```bash
# Pokrenuti Android Studio emulator
# Zatim:
npm run android
```

**iOS Simulator (samo macOS):**

```bash
# Pokrenuti Xcode simulator
# Zatim:
npm run ios
```

## Build za Production

```bash
# Android
npm run build:android

# iOS
npm run build:ios
```

**Napomena:** Production buildovi zahtijevaju EAS Build setup. Za više informacija:
https://docs.expo.dev/build/setup/

## UI Komponente

### Button

```tsx
import { Button } from '@/components';

<Button
  title="Prijavi se"
  variant="primary"    // primary | secondary | outline | danger
  size="large"         // small | medium | large
  onPress={handlePress}
  fullWidth
/>
```

### Card

```tsx
import { Card } from '@/components';

<Card variant="elevated" padding="md">
  <Text>Sadržaj</Text>
</Card>
```

### Input

```tsx
import { Input } from '@/components';

<Input
  label="Korisničko ime"
  placeholder="Unesite korisničko ime"
  value={username}
  onChangeText={setUsername}
/>
```

## Integracija sa @mekteb/shared

```tsx
import { students, mualims, razredi } from '@mekteb/shared';

// Koristiti tipove
import type { Student, Mualim } from '@mekteb/shared';

// Koristiti helper funkcije
import { getStudentById, getStudentsByMualimId } from '@mekteb/shared';
```

## Metro Bundler i Monorepo

Metro bundler je konfigurisan da podržava monorepo strukturu:

- `watchFolders` - prati sve fajlove u monorepo-u
- `nodeModulesPaths` - zna gdje da traži pakete
- TypeScript path mappings - `@/*` za src folder

## Navigacija

Aplikacija koristi React Navigation sa:
- **Stack Navigator** - za glavni flow (Login, MainTabs)
- **Bottom Tab Navigator** - za glavne sekcije (Home, Profile)

Dodavanje novog ekrana:

```tsx
// 1. Kreirati screen u src/screens/
// 2. Dodati tip u src/navigation/RootNavigator.tsx
// 3. Dodati screen u navigator
```

## Troubleshooting

### Metro bundler ne vidi @mekteb/shared

```bash
# Clear Metro cache
npx expo start --clear
```

### TypeScript errors nakon instalacije

```bash
# Reinstalirati dependencies
rm -rf node_modules
npm install
```

### iOS build problemi

```bash
cd ios
pod install
cd ..
```

## Korisni Linkovi

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [React Navigation](https://reactnavigation.org/docs/getting-started)

## License

Private - Mekteb Project
