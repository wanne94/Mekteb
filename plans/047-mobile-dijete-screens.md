# Plan 047 - Mobile DIJETE (Student) Screens Implementation

## Pregled
Implementacija kompletnih DIJETE (Student) ekrana za mobilnu aplikaciju sa Expo Router, NativeWind v4 styling, i React Query za data fetching.

## Struktura
```
apps/mobile/
├── app/
│   └── (app)/
│       ├── _layout.tsx                    # Auth check + Stack wrapper
│       └── (tabs)/
│           ├── _layout.tsx                # Tab navigator (5 tabs)
│           ├── index.tsx                  # Dashboard/Home
│           ├── lekcije/
│           │   ├── _layout.tsx            # Stack layout
│           │   ├── index.tsx              # Lista lekcija
│           │   └── [id].tsx               # Detalji lekcije
│           ├── kvizovi/
│           │   ├── _layout.tsx            # Stack layout
│           │   ├── index.tsx              # Lista kvizova
│           │   └── [id].tsx               # Kviz rjesavanje
│           ├── poruke/
│           │   ├── _layout.tsx            # Stack layout
│           │   ├── index.tsx              # Lista poruka
│           │   └── [id].tsx               # Detalji poruke
│           └── profil.tsx                 # Profil screen
├── components/
│   └── screens/
│       ├── LessonCard.tsx
│       ├── QuizCard.tsx
│       ├── MessageCard.tsx
│       └── ProgressByStepen.tsx
└── lib/
    └── hooks/
        ├── useStudent.ts
        ├── useLessons.ts
        ├── useQuizzes.ts
        └── useMessages.ts
```

---

## TODO Lista

### Phase 1: Layouts

- [x] **1.1** Kreiraj `/apps/mobile/app/(app)/_layout.tsx`
  - Auth provjera (redirect na login ako nije autentifikovan)
  - Stack layout wrapper

- [x] **1.2** Kreiraj `/apps/mobile/app/(app)/(tabs)/_layout.tsx`
  - Bottom tab navigator sa 5 tabova: Home, Lekcije, Kvizovi, Poruke, Profil
  - Feather ikone iz @expo/vector-icons
  - Tab bar styling (primary za active, gray za inactive)

### Phase 2: React Query Hooks

- [x] **2.1** Kreiraj `/apps/mobile/lib/hooks/useStudent.ts`
  - useStudent() hook za profil podatke
  - useStudentProgress() hook za progress po stepenima
  - useRecentActivity() hook za nedavne aktivnosti

- [x] **2.2** Kreiraj `/apps/mobile/lib/hooks/useLessons.ts`
  - useLessons(stepen?) hook
  - useLesson(id) hook za detalje
  - useMarkLessonComplete mutation
  - useLessonsGroupedByStepen hook

- [x] **2.3** Kreiraj `/apps/mobile/lib/hooks/useQuizzes.ts`
  - useQuizzes(status?) hook
  - useQuiz(id) hook za detalje
  - useStartQuiz mutation
  - useSubmitQuiz mutation
  - useSaveQuizProgress mutation

- [x] **2.4** Kreiraj `/apps/mobile/lib/hooks/useMessages.ts`
  - useMessages() hook
  - useMessage(id) hook
  - useUnreadMessagesCount hook
  - useMarkMessageRead mutation
  - useMarkAllMessagesRead mutation
  - useDeleteMessage mutation

### Phase 3: Shared Components

- [x] **3.1** Kreiraj `/apps/mobile/components/screens/LessonCard.tsx`
  - Card sa progress bar, naslov, stepen badge
  - LessonCardCompact verzija za liste

- [x] **3.2** Kreiraj `/apps/mobile/components/screens/QuizCard.tsx`
  - Card sa status badge, broj pitanja, deadline
  - QuizCardCompact verzija za dashboard

- [x] **3.3** Kreiraj `/apps/mobile/components/screens/MessageCard.tsx`
  - Card sa sender avatar, subject, datum, read status
  - MessageCardCompact verzija
  - MessageEmptyState komponenta

- [x] **3.4** Kreiraj `/apps/mobile/components/screens/ProgressByStepen.tsx`
  - Horizontal scroll progress cards za stepene 1-5
  - CurrentStepenCard za dashboard
  - createProgressData helper funkcija

### Phase 4: Dashboard Screen

- [x] **4.1** Kreiraj `/apps/mobile/app/(app)/(tabs)/index.tsx`
  - Welcome message sa user firstName
  - CurrentStepenCard za trenutni napredak
  - ProgressByStepen horizontal scroll
  - Quick actions: "Nova lekcija", "Moji kvizovi"
  - Nedavne aktivnosti sekcija
  - Pull-to-refresh

### Phase 5: Lekcije Screens

- [x] **5.1** Kreiraj `/apps/mobile/app/(app)/(tabs)/lekcije/_layout.tsx`
  - Stack layout za lekcije

- [x] **5.2** Kreiraj `/apps/mobile/app/(app)/(tabs)/lekcije/index.tsx`
  - Lista lekcija grupisana po stepenima
  - Filter tabs (Svi, I, II, III, IV, V)
  - Pull-to-refresh

- [x] **5.3** Kreiraj `/apps/mobile/app/(app)/(tabs)/lekcije/[id].tsx`
  - Detalji lekcije sa naslovom i opisom
  - Lista materijala (PDF, VIDEO, IMAGE, AUDIO)
  - "Oznaci kao zavrseno" dugme
  - Status completed ako zavrseno

### Phase 6: Kvizovi Screens

- [x] **6.1** Kreiraj `/apps/mobile/app/(app)/(tabs)/kvizovi/_layout.tsx`
  - Stack layout sa gestureEnabled: false za kviz

- [x] **6.2** Kreiraj `/apps/mobile/app/(app)/(tabs)/kvizovi/index.tsx`
  - Lista kvizova sa status badge
  - Stats cards (Novi, U toku, Zavrseni)
  - Filter: Svi / Novi / U toku / Zavrseni
  - Pull-to-refresh

- [x] **6.3** Kreiraj `/apps/mobile/app/(app)/(tabs)/kvizovi/[id].tsx`
  - Kviz rjesavanje sa pitanjima
  - Progress bar indicator
  - Multiple choice odgovori
  - Navigation (Prethodno/Sljedece)
  - Submit sa potvrdom
  - Results screen sa score

### Phase 7: Poruke Screen

- [x] **7.1** Kreiraj `/apps/mobile/app/(app)/(tabs)/poruke/_layout.tsx`
  - Stack layout

- [x] **7.2** Kreiraj `/apps/mobile/app/(app)/(tabs)/poruke/index.tsx`
  - Lista poruka sa MessageCard
  - Unread count header
  - Mark all as read dugme
  - Pull-to-refresh

- [x] **7.3** Kreiraj `/apps/mobile/app/(app)/(tabs)/poruke/[id].tsx`
  - Detalji poruke
  - Sender info sa avatar
  - Auto mark as read

### Phase 8: Profil Screen

- [x] **8.1** Kreiraj `/apps/mobile/app/(app)/(tabs)/profil.tsx`
  - Avatar sa inicijali
  - User info (ime, email)
  - Trenutni stepen badge
  - Ukupan progress bar
  - Stats (zavrsene lekcije, bedževi)
  - Settings opcije
  - Logout dugme

### Phase 9: Types & Exports

- [x] **9.1** Types u `/apps/mobile/lib/types/index.ts` vec postoje
  - DijeteProfil, MobileLesson, MobileMessage, QuizQuestion, QuizResult

- [x] **9.2** Kreiraj index export za hooks
  - `/apps/mobile/lib/hooks/index.ts`

- [x] **9.3** Kreiraj index export za screen components
  - `/apps/mobile/components/screens/index.ts`

- [x] **9.4** Kreiraj index export za shared components
  - `/apps/mobile/components/shared/index.ts`

---

## Review

### Kreirana struktura fajlova

```
apps/mobile/
├── app/
│   └── (app)/
│       ├── _layout.tsx
│       └── (tabs)/
│           ├── _layout.tsx
│           ├── index.tsx
│           ├── lekcije/
│           │   ├── _layout.tsx
│           │   ├── index.tsx
│           │   └── [id].tsx
│           ├── kvizovi/
│           │   ├── _layout.tsx
│           │   ├── index.tsx
│           │   └── [id].tsx
│           ├── poruke/
│           │   ├── _layout.tsx
│           │   ├── index.tsx
│           │   └── [id].tsx
│           └── profil.tsx
├── components/
│   ├── screens/
│   │   ├── LessonCard.tsx
│   │   ├── QuizCard.tsx
│   │   ├── MessageCard.tsx
│   │   ├── ProgressByStepen.tsx
│   │   └── index.ts
│   └── shared/
│       └── index.ts
└── lib/
    └── hooks/
        ├── useStudent.ts
        ├── useLessons.ts
        ├── useQuizzes.ts
        ├── useMessages.ts
        └── index.ts
```

### Funkcionalnosti

1. **Dashboard/Home**
   - Personalizovani pozdrav
   - Progress tracking po stepenima
   - Quick action dugmad
   - Recent activity feed

2. **Lekcije**
   - Lista sa filter po stepenima
   - Grupiranje po stepenima
   - Detalji sa materijalima
   - Mark as complete funkcionalnost

3. **Kvizovi**
   - Status filter (PENDING/IN_PROGRESS/COMPLETED)
   - Quiz solving interface
   - Progress tracking tokom rjesavanja
   - Results screen sa score

4. **Poruke**
   - Read/unread status
   - Unread count badge
   - Mark all as read
   - Message details

5. **Profil**
   - User info sa avatar
   - Progress statistics
   - Settings placeholder
   - Logout

### Napomene za buduci rad

- API endpoints trebaju biti implementirani na backendu
- Notifications za tab bar badge (unread messages) mozda zahtijevaju polling ili WebSocket
- Quiz TEXT type pitanja trebaju TextInput implementaciju
- Settings opcije su placeholder i trebaju stvarnu implementaciju
