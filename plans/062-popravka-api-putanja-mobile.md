# Plan 062: Popravka funkcionalnosti nakon logina - Mobile App

## Status: ZAVRSENO

---

## Problem
Nakon logina, funkcije u mobilnoj aplikaciji ne rade jer hookovi pozivaju pogresne API endpoint putanje.

---

## Izvrsene Izmjene

### Faza 1: Ispravke API putanja u hookovima

- [x] **1.1** `useStudent.ts` - promijenjena putanja sa `/mobile/dijete/profile` na `/mobile/student/me`
- [x] **1.2** `useLessons.ts` - promijenjene sve putanje:
  - `/mobile/dijete/lessons` -> `/mobile/lessons`
  - `/mobile/dijete/lessons/${id}` -> `/mobile/lessons/${id}`
  - `/mobile/dijete/lessons/${lessonId}/complete` -> `/mobile/lessons/${lessonId}/complete`
- [x] **1.3** `useQuizzes.ts` - promijenjene sve putanje:
  - `/mobile/dijete/quiz` -> `/mobile/quizzes`
  - `/mobile/dijete/quiz/${id}` -> `/mobile/quizzes/${id}`
  - `/mobile/dijete/quiz/${quizId}/submit` -> `/mobile/quizzes/${quizId}/submit`
- [x] **1.4** `useMessages.ts` - promijenjene sve putanje:
  - `/mobile/dijete/messages` -> `/mobile/messages`
  - `/mobile/dijete/messages/${messageId}/read` -> `/mobile/messages/${messageId}/read`

### Faza 2: Uskladjivanje response formata

- [x] **2.1** Azurirani tipovi u hookovima da odgovaraju API response formatu:
  - `useLessons` sada vraca `{ lessons, meta }` umjesto `{ success, data }`
  - `useQuizzes` sada vraca `{ quizzes, meta }` umjesto `{ success, data }`
  - `useMessages` sada vraca `{ messages, meta }` umjesto `{ success, data }`
- [x] **2.2** Azurirana stranica Dashboarda da koristi ispravan format (`meta.percentage` umjesto `progress.percent`)

### Faza 3: Privremeno onemogucene funkcije

- [x] **3.1** Komentiran `useStartQuiz()` - endpoint ne postoji
- [x] **3.2** Komentiran `useSaveQuizProgress()` - endpoint ne postoji
- [x] **3.3** Komentiran `useStudentProgress()` - endpoint ne postoji
- [x] **3.4** Komentiran `useRecentActivity()` - endpoint ne postoji
- [x] **3.5** Komentiran `useMarkAllMessagesRead()` - endpoint ne postoji
- [x] **3.6** Komentiran `useDeleteMessage()` - endpoint ne postoji

### Faza 4: Popravke u stranicama

- [x] **4.1** `kvizovi/index.tsx` - pristupa `quizzesData.quizzes` umjesto direktno `quizzes`
- [x] **4.2** `lekcije/index.tsx` - pristupa `lessonsData.lessons` umjesto direktno `lessons`
- [x] **4.3** `poruke/index.tsx` - pristupa `messagesData.messages` i `messagesData.meta.unread`
- [x] **4.4** `profil/index.tsx` - koristi `studentData.progress` umjesto zasebnog `useStudentProgress`
- [x] **4.5** `kvizovi/[id].tsx` - uklonjen import i koriscenje `useStartQuiz`

### Faza 5: Popravke tipova

- [x] **5.1** `MobileLesson` tip azuriran - `isCompleted` -> `completed` (da odgovara API)
- [x] **5.2** `LessonCard.tsx` - koristi `lesson.completed` umjesto `lesson.isCompleted`
- [x] **5.3** `lekcije/[id].tsx` - koristi `lesson.completed` umjesto `lesson.isCompleted`

---

## Promijenjeni Fajlovi

| # | Fajl | Opis Izmjene |
|---|------|--------------|
| 1 | `apps/mobile/lib/hooks/useStudent.ts` | Promijenjena API putanja, azuriran tip |
| 2 | `apps/mobile/lib/hooks/useLessons.ts` | Promijenjene sve putanje, azurirani tipovi |
| 3 | `apps/mobile/lib/hooks/useQuizzes.ts` | Promijenjene putanje, komentirani nedostajuci endpointi |
| 4 | `apps/mobile/lib/hooks/useMessages.ts` | Promijenjene putanje, komentirani nedostajuci endpointi |
| 5 | `apps/mobile/lib/hooks/index.ts` | Uklonjeni exporti za komentirane hookove |
| 6 | `apps/mobile/lib/types/index.ts` | `MobileLesson.isCompleted` -> `completed` |
| 7 | `apps/mobile/app/(app)/(dijete)/index.tsx` | Azuriran pristup progress podacima |
| 8 | `apps/mobile/app/(app)/(dijete)/kvizovi/index.tsx` | Azuriran pristup kviz podacima |
| 9 | `apps/mobile/app/(app)/(dijete)/kvizovi/[id].tsx` | Uklonjen useStartQuiz |
| 10 | `apps/mobile/app/(app)/(dijete)/lekcije/index.tsx` | Azuriran pristup lekcija podacima |
| 11 | `apps/mobile/app/(app)/(dijete)/lekcije/[id].tsx` | `isCompleted` -> `completed` |
| 12 | `apps/mobile/app/(app)/(dijete)/poruke/index.tsx` | Azuriran pristup poruka podacima |
| 13 | `apps/mobile/app/(app)/(dijete)/profil/index.tsx` | Koristi progress iz useStudent |
| 14 | `apps/mobile/components/screens/LessonCard.tsx` | `isCompleted` -> `completed` |

---

## Napomene

- Roditelj hookovi su vec ispravni - nisu trebali izmjene
- Preostali TypeScript errori su pre-postojeci i nisu vezani za ove izmjene:
  - Badge variant tipovi u index.tsx
  - TextInput tipovi u poruke/nova.tsx
  - ChildDetails i ChildSummary tipovi u roditelj stranicama
  - OrganizationMember import u types/index.ts
- Privremeno onemoguceni endpointi mogu se implementirati u buducnosti ako budu potrebni

---

## Verifikacija

Za testiranje nakon izmjena:

1. **Pokreni backend:** `cd apps/web && npm run dev`
2. **Pokreni mobile:** `cd apps/mobile && npx expo start`
3. **Testiraj DIJETE login:** `test.dijete@mekteb.ba` / `password123`
   - Dashboard prikazuje napredak
   - Lekcije prikazuju listu
   - Kvizovi prikazuju listu
   - Poruke prikazuju listu
   - Profil prikazuje podatke
4. **Testiraj RODITELJ login:** `test.roditelj@mekteb.ba` / `password123`
   - Dashboard prikazuje djecu
   - Djeca tab radi
   - Odsustva radi
