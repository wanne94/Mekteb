# Plan 041: React Native Expo Mobilna Aplikacija - Kompletna Arhitektura

## Pregled

Ovaj plan definise kompletnu arhitekturu za React Native mobilnu aplikaciju koristeci Expo framework, sa ciljem integracije sa postojecim Mekteb web aplikacijom i API-jem.

---

## 1. Analiza Postojeceg Stanja

### 1.1 Postojeca Struktura
- **Web aplikacija**: Next.js 15 sa App Router
- **Baza podataka**: PostgreSQL sa Prisma ORM
- **Autentifikacija**: NextAuth.js sa JWT strategijom
- **Multi-tenant**: Organizacije sa slug-ovima
- **Uloge**: DIJETE, RODITELJ, MUALIM, MODERATOR, SUPER_ADMIN
- **Mobilna osnova**: Postoji `apps/mobile` sa osnovnom strukturom

### 1.2 Postojeci API Endpoints (korisceni za mobilnu app)
```
/api/auth/login          POST - Prijava korisnika
/api/auth/logout         POST - Odjava
/api/auth/session        GET  - Trenutna sesija

/api/students            GET  - Lista ucenika
/api/students/[id]       GET/PUT/DELETE - CRUD ucenik

/api/mualims             GET  - Lista mualima
/api/mualims/[id]        GET  - Detalji mualima

/api/parents             GET  - Lista roditelja
/api/parents/[id]        GET  - Detalji roditelja

/api/lessons             GET  - Lekcije po stepenu
/api/lessons/[id]/materials  GET - Materijali za lekciju

/api/completions         POST - Oznaci lekciju kao zavrsenu

/api/messages            GET/POST - Poruke
/api/messages/[id]/read  PUT - Oznaci poruku kao procitanu

/api/notes               GET - Napomene za ucenika
/api/notes/[id]          PUT - Azuriraj (mark as read)

/api/quizzes             GET - Dostupni kvizovi
/api/quiz-attempts       POST - Pokusaj kviza
/api/quiz-attempts/[id]/answer POST - Odgovor na pitanje

/api/razredi             GET - Razredi
/api/razredi/[id]/students GET - Ucenici u razredu

/api/stats/student/[id]  GET - Statistika ucenika
/api/stats/mualim/[id]   GET - Statistika mualima
```

---

## 2. Tech Stack

### 2.1 Core
| Tehnologija | Verzija | Svrha |
|-------------|---------|-------|
| React Native | 0.81.x | Mobile framework |
| Expo SDK | 54 | Build tooling, native features |
| TypeScript | 5.9.x | Type safety |
| React | 19.1.x | UI library |

### 2.2 Navigacija
| Paket | Svrha |
|-------|-------|
| @react-navigation/native | Core navigacija |
| @react-navigation/native-stack | Stack navigator |
| @react-navigation/bottom-tabs | Tab navigator |

### 2.3 State Management & Data Fetching
| Paket | Svrha |
|-------|-------|
| @tanstack/react-query | Server state, caching |
| zustand | Client state |
| expo-secure-store | Secure token storage |

### 2.4 UI Komponente
| Paket | Svrha |
|-------|-------|
| nativewind | Tailwind za RN |
| react-native-reanimated | Animacije |
| @expo/vector-icons | Ikonice |
| react-native-svg | SVG podrska |

### 2.5 Forme & Validacija
| Paket | Svrha |
|-------|-------|
| react-hook-form | Forme |
| zod | Validacija schema |

### 2.6 Dodatni Paketi
| Paket | Svrha |
|-------|-------|
| expo-notifications | Push notifikacije |
| expo-image-picker | Upload slika |
| expo-camera | QR skeniranje (opciono) |
| date-fns | Date formatting |

---

## 3. Struktura Foldera

```
apps/mobile/
├── app/                          # Expo Router (file-based routing)
│   ├── (auth)/                   # Autentifikacija grupa
│   │   ├── login.tsx
│   │   ├── select-organization.tsx
│   │   └── _layout.tsx
│   │
│   ├── (main)/                   # Glavni app (authenticated)
│   │   ├── (tabs)/               # Bottom tab navigator
│   │   │   ├── index.tsx         # Home/Dashboard
│   │   │   ├── progress.tsx      # Napredak (dijete/roditelj)
│   │   │   ├── messages.tsx      # Poruke
│   │   │   ├── profile.tsx       # Profil
│   │   │   └── _layout.tsx
│   │   │
│   │   ├── student/              # Ucenik ekrani
│   │   │   ├── [id].tsx          # Detalji ucenika
│   │   │   └── progress/[id].tsx # Progress ucenika
│   │   │
│   │   ├── quiz/                 # Kviz ekrani
│   │   │   ├── [id].tsx          # Rjesavanje kviza
│   │   │   └── results/[id].tsx  # Rezultati kviza
│   │   │
│   │   ├── lesson/               # Lekcije
│   │   │   ├── [id].tsx          # Detalji lekcije
│   │   │   └── materials/[id].tsx # Materijali
│   │   │
│   │   ├── class/                # Razredi (mualim)
│   │   │   ├── [id].tsx          # Razred detalji
│   │   │   └── attendance/[id].tsx
│   │   │
│   │   ├── message/              # Poruke
│   │   │   ├── new.tsx           # Nova poruka
│   │   │   └── [id].tsx          # Detalji poruke
│   │   │
│   │   └── _layout.tsx
│   │
│   ├── _layout.tsx               # Root layout
│   └── index.tsx                 # Entry (redirect)
│
├── src/
│   ├── api/                      # API layer
│   │   ├── client.ts             # API client (fetch wrapper)
│   │   ├── endpoints/
│   │   │   ├── auth.ts
│   │   │   ├── students.ts
│   │   │   ├── lessons.ts
│   │   │   ├── messages.ts
│   │   │   ├── quizzes.ts
│   │   │   └── index.ts
│   │   └── types.ts              # API response types
│   │
│   ├── components/               # UI komponente
│   │   ├── ui/                   # Bazne komponente
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Avatar.tsx
│   │   │   ├── Loading.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── forms/                # Form komponente
│   │   │   ├── LoginForm.tsx
│   │   │   ├── MessageForm.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── cards/                # Card komponente
│   │   │   ├── StudentCard.tsx
│   │   │   ├── QuizCard.tsx
│   │   │   ├── LessonCard.tsx
│   │   │   ├── MessageCard.tsx
│   │   │   ├── NoteCard.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── progress/             # Progress komponente
│   │   │   ├── ProgressBar.tsx
│   │   │   ├── StepenProgress.tsx
│   │   │   ├── LessonList.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── quiz/                 # Kviz komponente
│   │   │   ├── QuizQuestion.tsx
│   │   │   ├── QuizTimer.tsx
│   │   │   ├── QuizResults.tsx
│   │   │   └── index.ts
│   │   │
│   │   └── layout/               # Layout komponente
│   │       ├── SafeArea.tsx
│   │       ├── Header.tsx
│   │       ├── TabBar.tsx
│   │       └── index.ts
│   │
│   ├── hooks/                    # Custom hooks
│   │   ├── useAuth.ts
│   │   ├── useStudent.ts
│   │   ├── useLessons.ts
│   │   ├── useMessages.ts
│   │   ├── useQuizzes.ts
│   │   ├── useNotes.ts
│   │   └── index.ts
│   │
│   ├── stores/                   # Zustand stores
│   │   ├── authStore.ts
│   │   ├── settingsStore.ts
│   │   └── index.ts
│   │
│   ├── lib/                      # Utilities
│   │   ├── storage.ts            # Secure storage
│   │   ├── notifications.ts      # Push notifications
│   │   ├── dateUtils.ts
│   │   ├── formatters.ts
│   │   └── constants.ts
│   │
│   ├── types/                    # TypeScript types
│   │   ├── auth.ts
│   │   ├── student.ts
│   │   ├── lesson.ts
│   │   ├── quiz.ts
│   │   ├── message.ts
│   │   └── index.ts
│   │
│   └── i18n/                     # Internacionalizacija
│       ├── locales/
│       │   ├── bs.json
│       │   └── de.json
│       └── index.ts
│
├── assets/
│   ├── images/
│   ├── fonts/
│   └── icons/
│
├── app.json                      # Expo config
├── app.config.ts                 # Dynamic Expo config
├── tailwind.config.js            # NativeWind config
├── metro.config.js               # Metro bundler config
├── tsconfig.json
├── package.json
└── README.md
```

---

## 4. Ekrani Po Ulogama

### 4.1 DIJETE (Ucenik)
| Ekran | Opis | Prioritet |
|-------|------|-----------|
| Dashboard | Pozdrav, napredak, kvizovi, napomene | P0 |
| Moj Napredak | StepenProgress, zavrsene lekcije | P0 |
| Lekcija | Detalji lekcije, materijali | P1 |
| Kviz | Lista kvizova, rjesavanje | P1 |
| Moj Razred | Drugovi, mualim | P2 |
| Profil | Osnovni podaci | P0 |
| Postavke | Jezik, notifikacije | P2 |

### 4.2 RODITELJ
| Ekran | Opis | Prioritet |
|-------|------|-----------|
| Dashboard | Pregled djece, napomene | P0 |
| Dijete | Napredak djeteta | P0 |
| Poruke | Inbox, slanje poruka mualimima | P1 |
| Nova Poruka | Forma za slanje | P1 |
| Profil | Osnovni podaci | P0 |
| Postavke | Jezik, notifikacije | P2 |

### 4.3 MUALIM
| Ekran | Opis | Prioritet |
|-------|------|-----------|
| Dashboard | Statistika, razredi, zadaci | P0 |
| Razredi | Lista razreda | P0 |
| Razred Detalji | Ucenici, napredak | P0 |
| Ucenik | Napredak, oznaci lekcije | P1 |
| Kvizovi | Kreiranje, pregled rezultata | P2 |
| Poruke | Inbox | P1 |
| Profil | Osnovni podaci | P0 |

### 4.4 MODERATOR (Limitiran Mobile)
| Ekran | Opis | Prioritet |
|-------|------|-----------|
| Dashboard | Statistika organizacije | P1 |
| Pregled | Read-only pristup | P2 |
| Profil | Osnovni podaci | P1 |

**Napomena**: Moderator ima puni pristup na web aplikaciji. Mobile app je read-only za pregled.

---

## 5. Autentifikacija

### 5.1 Flow
```
┌─────────────────────────────────────────────────────────────────┐
│  1. Korisnik pokrece app                                        │
│     ↓                                                           │
│  2. Provjeri token u SecureStore                                │
│     ├── Token postoji → Validiraj sa /api/auth/session          │
│     │   ├── Validan → Navigiraj na Dashboard                    │
│     │   └── Nije validan → Navigiraj na Login                   │
│     └── Token ne postoji → Navigiraj na Login                   │
│     ↓                                                           │
│  3. Login Screen                                                │
│     - Email + Password + Select Organization                    │
│     - POST /api/auth/login                                      │
│     ↓                                                           │
│  4. Uspjesna prijava                                            │
│     - Sacuvaj token u SecureStore                               │
│     - Sacuvaj user data u Zustand                               │
│     - Navigiraj na Dashboard (prema ulozi)                      │
└─────────────────────────────────────────────────────────────────┘
```

### 5.2 Token Storage
```typescript
// src/lib/storage.ts
import * as SecureStore from 'expo-secure-store';

const KEYS = {
  AUTH_TOKEN: 'mekteb_auth_token',
  USER_DATA: 'mekteb_user_data',
  ORG_DATA: 'mekteb_org_data',
};

export const storage = {
  async setToken(token: string) {
    await SecureStore.setItemAsync(KEYS.AUTH_TOKEN, token);
  },

  async getToken() {
    return SecureStore.getItemAsync(KEYS.AUTH_TOKEN);
  },

  async removeToken() {
    await SecureStore.deleteItemAsync(KEYS.AUTH_TOKEN);
  },

  // ... ostale metode
};
```

### 5.3 Auth Store (Zustand)
```typescript
// src/stores/authStore.ts
import { create } from 'zustand';

interface AuthState {
  user: User | null;
  membership: Membership | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  login: (email: string, password: string, orgId: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  // ... implementacija
}));
```

### 5.4 Backend Prilagodbe

**VAZNO**: Potrebno je prosiriti backend da podrzi mobile autentifikaciju:

```typescript
// apps/web/app/api/auth/mobile/route.ts - NOVI ENDPOINT
// POST - Login sa mobile app (vraca JWT token)
// GET - Validiraj token

// Response format za mobile:
{
  "token": "jwt_token_here",
  "user": { ... },
  "membership": { ... },
  "expiresAt": "2025-01-10T..."
}
```

---

## 6. API Integracija

### 6.1 API Client
```typescript
// src/api/client.ts
import { storage } from '../lib/storage';

const API_URL = process.env.EXPO_PUBLIC_API_URL;

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async getHeaders(): Promise<HeadersInit> {
    const token = await storage.getToken();
    return {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    };
  }

  async get<T>(endpoint: string): Promise<T> {
    const headers = await this.getHeaders();
    const response = await fetch(`${this.baseUrl}${endpoint}`, { headers });

    if (!response.ok) {
      throw new ApiError(response.status, await response.text());
    }

    return response.json();
  }

  async post<T>(endpoint: string, data: unknown): Promise<T> {
    const headers = await this.getHeaders();
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new ApiError(response.status, await response.text());
    }

    return response.json();
  }

  // ... PUT, DELETE metode
}

export const apiClient = new ApiClient(API_URL);
```

### 6.2 React Query Hooks
```typescript
// src/hooks/useStudent.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { studentApi } from '../api/endpoints/students';

export function useStudent(studentId: string) {
  return useQuery({
    queryKey: ['student', studentId],
    queryFn: () => studentApi.getById(studentId),
    staleTime: 5 * 60 * 1000, // 5 minuta
  });
}

export function useStudentProgress(studentId: string) {
  return useQuery({
    queryKey: ['student', studentId, 'progress'],
    queryFn: () => studentApi.getProgress(studentId),
  });
}
```

---

## 7. Offline Podrska (Faza 2)

### 7.1 Strategija
1. **Cache-first** za citanje podataka
2. **Network-first** za azuriranje
3. **Queue** za offline akcije

### 7.2 Implementacija
```typescript
// React Query + AsyncStorage persistor
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import AsyncStorage from '@react-native-async-storage/async-storage';

const asyncStoragePersister = createAsyncStoragePersister({
  storage: AsyncStorage,
});

// U App.tsx
<PersistQueryClientProvider
  client={queryClient}
  persistOptions={{ persister: asyncStoragePersister }}
>
  ...
</PersistQueryClientProvider>
```

---

## 8. Push Notifikacije (Faza 2)

### 8.1 Tipovi Notifikacija
| Tip | Primatelj | Opis |
|-----|-----------|------|
| Novi kviz | Dijete | Mualim je dodao novi kviz |
| Nova poruka | Svi | Primljena nova poruka |
| Nova napomena | Dijete, Roditelj | Mualim je dodao napomenu |
| Podsjetnik | Dijete | Podsjeti na neispravljen kviz |

### 8.2 Setup
```typescript
// src/lib/notifications.ts
import * as Notifications from 'expo-notifications';

export async function registerForPushNotifications() {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') return;

  const token = await Notifications.getExpoPushTokenAsync();
  // Posalji token na backend
  await apiClient.post('/api/notifications/register', { token: token.data });
}
```

---

## 9. Multi-Agent Workflow za Implementaciju

### 9.1 Faza 1: Infrastruktura (Sedmica 1)

```
┌─────────────────────────────────────────────────────────────────┐
│  PARALELNO POKRETANJE:                                          │
│                                                                 │
│  frontend-developer:                                            │
│    - Postavi Expo Router strukturu                              │
│    - Konfiguriši NativeWind                                     │
│    - Kreiraj bazne UI komponente                                │
│                                                                 │
│  backend-developer:                                             │
│    - Kreiraj /api/auth/mobile endpoint                          │
│    - Dodaj JWT token generisanje                                │
│    - Prosiri middleware za mobile auth                          │
│                                                                 │
│  database-expert:                                               │
│    - (Opciono) Dodaj DeviceToken model za notifikacije          │
└─────────────────────────────────────────────────────────────────┘
```

### 9.2 Faza 2: Autentifikacija (Sedmica 1-2)

```
┌─────────────────────────────────────────────────────────────────┐
│  PARALELNO POKRETANJE:                                          │
│                                                                 │
│  frontend-developer:                                            │
│    - Implementiraj Login screen                                 │
│    - Implementiraj Organization select screen                   │
│    - Kreiraj Auth store (Zustand)                               │
│    - Postavi protected routes                                   │
│                                                                 │
│  backend-developer:                                             │
│    - Testiraj mobile auth endpoints                             │
│    - Dodaj token refresh logiku                                 │
│                                                                 │
│  e2e-tester:                                                    │
│    - Napisi test za login flow                                  │
└─────────────────────────────────────────────────────────────────┘
```

### 9.3 Faza 3: Dijete Dashboard (Sedmica 2-3)

```
┌─────────────────────────────────────────────────────────────────┐
│  PARALELNO POKRETANJE:                                          │
│                                                                 │
│  frontend-developer:                                            │
│    - Dashboard screen                                           │
│    - Progress komponente                                        │
│    - Quiz list komponenta                                       │
│    - Notes list komponenta                                      │
│                                                                 │
│  backend-developer:                                             │
│    - Optimiziraj /api/students za mobile                        │
│    - Provjeri API response format                               │
│                                                                 │
│  e2e-tester:                                                    │
│    - Testovi za dijete dashboard                                │
└─────────────────────────────────────────────────────────────────┘
```

### 9.4 Faza 4: Roditelj Dashboard (Sedmica 3)

```
┌─────────────────────────────────────────────────────────────────┐
│  frontend-developer:                                            │
│    - Roditelj dashboard                                         │
│    - Children list                                              │
│    - Child progress view                                        │
│    - Messages screen                                            │
└─────────────────────────────────────────────────────────────────┘
```

### 9.5 Faza 5: Mualim Dashboard (Sedmica 4)

```
┌─────────────────────────────────────────────────────────────────┐
│  frontend-developer:                                            │
│    - Mualim dashboard                                           │
│    - Razredi list                                               │
│    - Razred detalji (ucenici)                                   │
│    - Lesson completion                                          │
└─────────────────────────────────────────────────────────────────┘
```

### 9.6 Faza 6: Kviz Sistem (Sedmica 5)

```
┌─────────────────────────────────────────────────────────────────┐
│  frontend-developer:                                            │
│    - Quiz player screen                                         │
│    - Question komponenta                                        │
│    - Timer komponenta                                           │
│    - Results screen                                             │
└─────────────────────────────────────────────────────────────────┘
```

### 9.7 Faza 7: Polish & Testing (Sedmica 6)

```
┌─────────────────────────────────────────────────────────────────┐
│  PARALELNO POKRETANJE:                                          │
│                                                                 │
│  frontend-developer:                                            │
│    - UI polish                                                  │
│    - Loading states                                             │
│    - Error handling                                             │
│    - Animacije                                                  │
│                                                                 │
│  e2e-tester:                                                    │
│    - Full E2E test suite                                        │
│    - Performance testing                                        │
└─────────────────────────────────────────────────────────────────┘
```

---

## 10. TODO Lista za Implementaciju

### Faza 1: Setup i Infrastruktura
- [ ] Instalirati nove dependencies (expo-router, nativewind, zustand, react-query)
- [ ] Migrirat sa React Navigation na Expo Router
- [ ] Konfigurisati NativeWind
- [ ] Kreirati API client
- [ ] Postaviti Zustand store

### Faza 2: Autentifikacija
- [ ] Kreirati /api/auth/mobile backend endpoint
- [ ] Implementirati Login screen sa Expo Router
- [ ] Implementirati Select Organization screen
- [ ] Implementirati Secure Storage za token
- [ ] Postaviti protected routes

### Faza 3: Dijete (Ucenik) Ekrani
- [ ] Dashboard screen
- [ ] Moj Napredak screen
- [ ] Lekcija detalji screen
- [ ] Kviz lista screen
- [ ] Kviz player screen
- [ ] Profil screen

### Faza 4: Roditelj Ekrani
- [ ] Dashboard screen
- [ ] Djeca lista
- [ ] Dijete napredak screen
- [ ] Poruke inbox
- [ ] Nova poruka screen

### Faza 5: Mualim Ekrani
- [ ] Dashboard screen
- [ ] Razredi lista
- [ ] Razred detalji
- [ ] Ucenik progress (sa oznacavanjem lekcija)
- [ ] Poruke

### Faza 6: Dodatne Funkcionalnosti
- [ ] Push notifikacije setup
- [ ] Offline podrska (caching)
- [ ] Visejezicna podrska (bs/de)
- [ ] Dark mode

### Faza 7: Testing & Polish
- [ ] Unit testovi za hooks
- [ ] Integration testovi za API
- [ ] UI polish i animacije
- [ ] Performance optimizacija
- [ ] Build za production (EAS)

---

## 11. Environment Varijable

```env
# apps/mobile/.env
EXPO_PUBLIC_API_URL=https://your-api.vercel.app
EXPO_PUBLIC_ENV=development

# Za produkciju
EXPO_PUBLIC_API_URL=https://mekteb.vercel.app
EXPO_PUBLIC_ENV=production
```

---

## 12. Rizici i Mitigacija

| Rizik | Mitigacija |
|-------|------------|
| NextAuth nije kompatibilan sa RN | Kreirati poseban /api/auth/mobile endpoint |
| Offline sync problemi | Koristiti proven React Query persistor |
| Push notifikacije kompleksnost | Expo Notifications (managed) |
| Performance na starijim uredjajima | React.memo, useMemo, FlatList optimizacija |

---

## 13. Metrike Uspjeha

| Metrika | Target |
|---------|--------|
| Login uspjesnost | > 99% |
| App startup vrijeme | < 2s |
| API response vrijeme | < 500ms |
| Crash-free rate | > 99.5% |
| User satisfaction | 4.5+ stars |

---

## Review (ce biti popunjen nakon implementacije)

### Sazetak Promjena
- TBD

### Vazne Napomene
- TBD

### Sljedeci Koraci
- TBD
