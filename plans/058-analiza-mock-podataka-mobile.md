# Analiza Mock Podataka - Mobilna Aplikacija

## Pregled

Analizirana je kompletna mobilna aplikacija za identifikaciju mockup/hardkodiranih podataka.

---

## REZULTAT ANALIZE

### 1. KOMPONENTE I EKRANI - ✅ NEMA MOCK PODATAKA

Sve komponente u `apps/mobile/components/screens/` i ekrani u `apps/mobile/app/(app)/` koriste **prave API pozive** kroz React Query hooks:

| Komponenta | Hook | API Endpoint |
|------------|------|--------------|
| ChildCard | useParentChildren | `/mobile/parent/children` |
| LessonCard | useLessons | `/mobile/lessons` |
| QuizCard | useQuizzes | `/mobile/dijete/quiz` |
| MessageCard | useMessages | `/mobile/dijete/messages` |
| OdsustvoCard | useOdsustva | `/mobile/odsustva` |
| ProgressByStepen | useStudentProgress | `/mobile/dijete/profile` |
| QuizLeaderboard | useQuizLeaderboard | `/mobile/quizzes/:id/leaderboard` |

### 2. API ENDPOINTS - ✅ SVI IMPLEMENTIRANI (26/26)

Svi API endpointi u `apps/web/app/api/mobile/` su potpuno implementirani sa Prisma bazom:

- `/auth/login`, `/auth/verify`
- `/student/me`, `/student/profile`, `/student/razred`, `/student/notes`
- `/lessons`, `/lessons/:id`, `/lessons/:id/complete`
- `/quizzes`, `/quizzes/:id`, `/quizzes/:id/submit`, `/quizzes/:id/leaderboard`
- `/messages`, `/messages/:id/read`, `/messages/send`, `/messages/student-send`
- `/parent/me`, `/parent/profile`, `/parent/children`, `/parent/children/:id`
- `/mualim/:id`
- `/odsustva`, `/odsustva/:id`
- `/sync`

### 3. SHARED PAKET - ⚠️ PRONAĐENI MOCK PODACI

Mock podaci postoje u `packages/shared/src/data/`:

| Fajl | Sadržaj | Korištenje |
|------|---------|------------|
| `students.ts` | 30 hardkodiranih učenika | Seed |
| `mualims.ts` | 5 hardkodiranih mualima | Seed |
| `parents.ts` | 26 hardkodiranih roditelja | Seed |
| `razredi.ts` | 8 hardkodiranih razreda | Seed |
| `messages.ts` | 15 hardkodiranih poruka | Seed |
| `notes.ts` | 13 hardkodiranih napomena | Seed |
| `progressConstants.ts` | Labele za stepene | Konstante |

---

## ZAKLJUČAK

### ✅ Mobilna aplikacija NE koristi mockup podatke direktno

Aplikacija je pravilno strukturirana:
1. Sve komponente primaju podatke kao props
2. Svi ekrani koriste hooks za API pozive
3. API endpointi koriste Prisma bazu

### ⚠️ Mock podaci u shared paketu su za SEED

Fajlovi u `packages/shared/src/data/` služe za:
- Seedovanje baze sa inicijalnim podacima
- Web aplikacija ih možda koristi direktno (potrebna provjera)

---

## PREPORUKE

### Ne treba mijenjati (mobilna app):
- [x] `apps/mobile/components/` - čisto
- [x] `apps/mobile/app/(app)/` - čisto
- [x] `apps/mobile/lib/hooks/` - koristi API
- [x] `apps/web/app/api/mobile/` - implementirano

### Provjeriti (web app):
- [ ] Da li web aplikacija koristi direktno fajlove iz `packages/shared/src/data/`
- [ ] Ako da, zamijeniti sa API pozivima

### Konstante koje mogu ostati:
- `progressConstants.ts` - labele za UI (ne trebaju iz baze)
- `STEPEN_NAMES` - statične konstante

---

## STATUS

**Mobilna aplikacija je spremna za produkciju** - svi podaci dolaze iz baze kroz API.

Kreirano: 2026-01-18
