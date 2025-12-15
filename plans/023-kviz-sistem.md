# Plan: Implementacija Kviz Sistema za Mekteb

## Pregled

Sistem kvizova omogućava mualimima da kreiraju kvizove za svoje razrede, a učenicima da ih rješavaju i osvajaju bodove. Nakon završetka učenik vidi tačne i netačne odgovore.

### Ključne funkcionalnosti:
- Mualim kreira pitanja za svoje razrede sa bodovima
- Tipovi pitanja: Višestruki izbor i Tačno/Netačno
- Vrijeme po pitanju (mualim određuje)
- Ograničen broj pokušaja (mualim određuje)
- Rang lista učenika po bodovima
- Pregled tačnih/netačnih odgovora nakon završetka

---

## 1. Prisma Schema - Novi modeli

```prisma
// Kviz
model Quiz {
  id              String      @id @default(uuid())
  organizationId  String      @map("organization_id")
  mualimId        String      @map("mualim_id")
  razredId        String      @map("razred_id")
  title           String
  description     String?
  timePerQuestion Int         @default(30) @map("time_per_question") // sekunde
  maxAttempts     Int         @default(1) @map("max_attempts")
  isActive        Boolean     @default(true) @map("is_active")
  createdAt       DateTime    @default(now()) @map("created_at")

  organization Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)
  mualim       Mualim       @relation(fields: [mualimId], references: [id])
  razred       Razred       @relation(fields: [razredId], references: [id], onDelete: Cascade)
  questions    QuizQuestion[]
  attempts     QuizAttempt[]

  @@index([organizationId])
  @@index([razredId])
  @@map("quizzes")
}

// Pitanje u kvizu
model QuizQuestion {
  id            String       @id @default(uuid())
  quizId        String       @map("quiz_id")
  questionText  String       @map("question_text")
  type          QuestionType @default(MULTIPLE_CHOICE)
  options       Json         // ["Opcija A", "Opcija B", ...] ili ["Tačno", "Netačno"]
  correctAnswer Int          @map("correct_answer") // Index tačnog odgovora
  points        Int          @default(1)
  orderIndex    Int          @map("order_index")

  quiz    Quiz         @relation(fields: [quizId], references: [id], onDelete: Cascade)
  answers QuizAnswer[]

  @@index([quizId])
  @@map("quiz_questions")
}

enum QuestionType {
  MULTIPLE_CHOICE
  TRUE_FALSE
}

// Pokušaj rješavanja kviza
model QuizAttempt {
  id          String        @id @default(uuid())
  quizId      String        @map("quiz_id")
  studentId   String        @map("student_id")
  startedAt   DateTime      @default(now()) @map("started_at")
  completedAt DateTime?     @map("completed_at")
  totalScore  Int           @default(0) @map("total_score")
  maxScore    Int           @default(0) @map("max_score")
  status      AttemptStatus @default(IN_PROGRESS)

  quiz    Quiz         @relation(fields: [quizId], references: [id], onDelete: Cascade)
  student Student      @relation(fields: [studentId], references: [id], onDelete: Cascade)
  answers QuizAnswer[]

  @@index([quizId])
  @@index([studentId])
  @@map("quiz_attempts")
}

enum AttemptStatus {
  IN_PROGRESS
  COMPLETED
}

// Odgovor na pitanje
model QuizAnswer {
  id             String   @id @default(uuid())
  attemptId      String   @map("attempt_id")
  questionId     String   @map("question_id")
  selectedAnswer Int?     @map("selected_answer")
  isCorrect      Boolean  @default(false) @map("is_correct")
  pointsEarned   Int      @default(0) @map("points_earned")
  answeredAt     DateTime @default(now()) @map("answered_at")

  attempt  QuizAttempt  @relation(fields: [attemptId], references: [id], onDelete: Cascade)
  question QuizQuestion @relation(fields: [questionId], references: [id], onDelete: Cascade)

  @@unique([attemptId, questionId])
  @@map("quiz_answers")
}
```

### Ažuriranje postojećih modela (dodati relacije):
- `Organization`: `quizzes Quiz[]`
- `Mualim`: `quizzes Quiz[]`
- `Razred`: `quizzes Quiz[]`
- `Student`: `quizAttempts QuizAttempt[]`

---

## 2. API Rute

| Ruta | Metode | Opis |
|------|--------|------|
| `/api/quizzes` | GET, POST | Lista/kreiranje kvizova |
| `/api/quizzes/[id]` | GET, PUT, DELETE | CRUD za pojedinačni kviz |
| `/api/quizzes/[id]/attempts` | GET, POST | Pokušaji za kviz / započni pokušaj |
| `/api/quizzes/[id]/leaderboard` | GET | Rang lista za kviz |
| `/api/quiz-attempts/[id]` | GET, PUT | Dohvati/završi pokušaj |
| `/api/quiz-attempts/[id]/answer` | POST | Pošalji odgovor |

---

## 3. Database funkcije

**Novi fajl: `lib/db/quizzes.ts`**

```typescript
// Funkcije:
- getQuizzes(filter: { organizationId, razredId?, mualimId? })
- getQuizById(id, organizationId)
- createQuiz(data)
- updateQuiz(id, data)
- deleteQuiz(id)
- getQuizLeaderboard(quizId) // rang lista

// Attempts:
- getQuizAttempts(quizId)
- getStudentAttempts(studentId, quizId)
- createAttempt(quizId, studentId)
- submitAnswer(attemptId, questionId, selectedAnswer)
- completeAttempt(attemptId)
```

---

## 4. Hooks

**Novi fajl: `hooks/useQuizzes.ts`**

```typescript
interface UseQuizzesReturn {
  quizzes: Quiz[];
  loading: boolean;
  error: string | null;

  // CRUD
  createQuiz: (data) => Promise<Quiz | null>;
  updateQuiz: (id, data) => Promise<Quiz | null>;
  deleteQuiz: (id) => Promise<boolean>;

  // Za učenika
  startAttempt: (quizId) => Promise<QuizAttempt | null>;
  submitAnswer: (attemptId, questionId, answer) => Promise<QuizAnswer | null>;
  completeAttempt: (attemptId) => Promise<QuizAttempt | null>;
  getLeaderboard: (quizId) => Promise<LeaderboardEntry[]>;

  refresh: () => Promise<void>;
}
```

---

## 5. UI Komponente

### Za Mualima (`components/dashboard/mualim/`):

| Komponenta | Opis |
|------------|------|
| `QuizzesTab.tsx` | Tab sa listom kvizova za razred |
| `CreateQuizDialog.tsx` | Dijalog za kreiranje kviza sa pitanjima |
| `QuizCard.tsx` | Kartica kviza sa akcijama |
| `QuizLeaderboard.tsx` | Rang lista učenika |

### Za Učenika (`components/quiz/`):

| Komponenta | Opis |
|------------|------|
| `AvailableQuizzes.tsx` | Lista dostupnih kvizova |
| `QuizPlayer.tsx` | Komponenta za rješavanje kviza |
| `QuestionCard.tsx` | Prikaz pitanja sa opcijama i tajmerom |
| `QuizResults.tsx` | Rezultati sa pregledom tačnih/netačnih |

---

## 6. Stranice

| Stranica | Putanja |
|----------|---------|
| Kvizovi razreda (Mualim) | Dodati tab u `/org/[orgSlug]/mualim/razred/[id]/page.tsx` |
| Moji kvizovi (Dijete) | Dodati sekciju u `/org/[orgSlug]/dijete/page.tsx` |
| Rješavanje kviza | Nova: `/org/[orgSlug]/dijete/kviz/[quizId]/page.tsx` |

---

## 7. Tok korisničkog iskustva

### A) Mualim kreira kviz:
1. Otvara stranicu razreda → Tab "Kvizovi"
2. Klikne "Novi kviz"
3. Unosi: naziv, opis, vrijeme po pitanju, max pokušaja
4. Dodaje pitanja (tip, tekst, opcije, tačan odgovor, bodovi)
5. Sprema kviz

### B) Učenik rješava kviz:
1. Otvara dashboard → sekcija "Kvizovi"
2. Vidi dostupne kvizove sa brojem preostalih pokušaja
3. Klikne "Započni kviz"
4. Rješava pitanja jedno po jedno sa tajmerom
5. Završava → vidi rezultate:
   - Ukupan broj bodova
   - Za svako pitanje: tačno/netačno + koji je bio tačan odgovor
   - Pozicija na rang listi

---

## 8. Redoslijed implementacije (TODO)

- [x] 1. Dodati nove modele u `prisma/schema.prisma`
- [x] 2. Pokrenuti `prisma db push`
- [x] 3. Kreirati `lib/db/quizzes.ts` sa database funkcijama
- [x] 4. Kreirati API rute za kvizove
- [x] 5. Kreirati `hooks/useQuizzes.ts`
- [x] 6. Kreirati UI komponente za mualima (QuizzesTab, CreateQuizDialog)
- [x] 7. Dodati "Kvizovi" tab u stranicu razreda mualima
- [x] 8. Kreirati UI komponente za učenika (QuizPlayer, QuizResults)
- [x] 9. Kreirati stranicu za rješavanje kviza
- [x] 10. Dodati sekciju kvizova na dijete dashboard
- [x] 11. Implementirati rang listu

---

## Kritični fajlovi za modifikaciju

1. `apps/web/prisma/schema.prisma` - novi modeli
2. `apps/web/app/org/[orgSlug]/mualim/razred/[id]/page.tsx` - dodati Kvizovi tab
3. `apps/web/app/org/[orgSlug]/dijete/page.tsx` - dodati sekciju kvizova
4. `apps/web/hooks/index.ts` - export novog hook-a

## Referentni fajlovi (za pattern):
- `apps/web/hooks/useCompletions.ts` - hook pattern
- `apps/web/lib/db/subjects.ts` - db funkcije pattern
- `apps/web/app/api/completions/route.ts` - API pattern

---

## Review

### Sazatak implementacije

Kviz sistem je uspjesno implementiran sa sljedecim komponentama:

**Database modeli (Prisma):**
- `Quiz` - glavni model kviza sa naslom, opisom, vremenom po pitanju i max pokusajima
- `QuizQuestion` - pitanja sa tipom (MULTIPLE_CHOICE/TRUE_FALSE), opcijama i bodovima
- `QuizAttempt` - pokusaj rjesavanja sa statusom i rezultatom
- `QuizAnswer` - odgovori sa provjeerom tacnosti

**API rute:**
- `/api/quizzes` - GET/POST za listu i kreiranje kvizova
- `/api/quizzes/[id]` - GET/PUT/DELETE za pojedinacni kviz
- `/api/quizzes/[id]/attempts` - GET/POST za pokusaje
- `/api/quizzes/[id]/leaderboard` - GET za rang listu
- `/api/quiz-attempts/[id]` - GET/PUT za pokusaj
- `/api/quiz-attempts/[id]/answer` - POST za odgovor

**Frontend komponente:**
- Mualim: QuizzesTab, CreateQuizDialog, QuizLeaderboard
- Ucenik: AvailableQuizzes, QuizPlayer, QuizResults

**Stranice:**
- Dodaat "Kvizovi" tab na stranicu razreda mualima
- Nova stranica za rjesavanje kviza: `/org/[orgSlug]/dijete/kviz/[quizId]`
- Dodana sekcija kvizova na dijete dashboard

**Funkcionalnosti:**
- Mualim moze kreirati kvizove sa vise pitanja (visestruki izbor ili tacno/netacno)
- Odredjuje vrijeme po pitanju i maksimalni broj pokusaja
- Moze aktivirati/deaktivirati kviz
- Ucenik vidi dostupne kvizove i preostale pokusaje
- Timer po pitanju sa automatskim preskakanjem
- Pregled rezultata sa tacnim/netacnim odgovorima
- Rang lista za mualima
