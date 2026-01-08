# Plan 047: Mobile Student API Endpoints

## Pregled
Kreiranje svih API endpointa za DIJETE (Student) mobilnu aplikaciju.

## TODO Lista

- [x] **1. JWT Auth Middleware Helper**
  - Kreirati `/apps/web/lib/middleware/jwt-auth.ts`
  - Helper funkcija za verifikaciju JWT tokena
  - Ekstraktuje userId, role, organizationId iz tokena
  - Vraća decoded token ili baca error

- [x] **2. Student Profile Endpoint**
  - Kreirati `/apps/web/app/api/mobile/student/me/route.ts`
  - GET `/api/mobile/student/me`
  - Vraća student podatke sa trenutnim stepenom, progress, mualim, parent info

- [x] **3. Lessons List Endpoint**
  - Kreirati `/apps/web/app/api/mobile/lessons/route.ts`
  - GET `/api/mobile/lessons?stepen=X`
  - Lista lekcija za studenta sa progress statusom

- [x] **4. Lesson Detail Endpoint**
  - Kreirati `/apps/web/app/api/mobile/lessons/[id]/route.ts`
  - GET `/api/mobile/lessons/:id`
  - Detalji lekcije sa materijalima

- [x] **5. Lesson Complete Endpoint**
  - Kreirati `/apps/web/app/api/mobile/lessons/[id]/complete/route.ts`
  - PATCH `/api/mobile/lessons/:id/complete`
  - Oznaci lekciju kao zavrsenu (self-mark)

- [x] **6. Quizzes List Endpoint**
  - Kreirati `/apps/web/app/api/mobile/quizzes/route.ts`
  - GET `/api/mobile/quizzes?status=PENDING|IN_PROGRESS|COMPLETED`
  - Lista kvizova za studenta sa statusom

- [x] **7. Quiz Detail Endpoint**
  - Kreirati `/apps/web/app/api/mobile/quizzes/[id]/route.ts`
  - GET `/api/mobile/quizzes/:id`
  - Detalji kviza sa pitanjima (bez odgovora dok nije submitted)

- [x] **8. Quiz Submit Endpoint**
  - Kreirati `/apps/web/app/api/mobile/quizzes/[id]/submit/route.ts`
  - POST `/api/mobile/quizzes/:id/submit`
  - Submit odgovore i izracunaj score

- [x] **9. Messages List Endpoint**
  - Kreirati `/apps/web/app/api/mobile/messages/route.ts`
  - GET `/api/mobile/messages?read=true|false`
  - Lista poruka za studenta

- [x] **10. Message Read Endpoint**
  - Kreirati `/apps/web/app/api/mobile/messages/[id]/read/route.ts`
  - PATCH `/api/mobile/messages/:id/read`
  - Oznaci poruku kao procitanu

## Tehnicke napomene

### JWT Token Struktura (iz login route)
```typescript
{
  userId: string;
  email: string;
  role: "DIJETE" | "RODITELJ";
  organizationId: string;
  type: "mobile";
}
```

### Security zahtjevi
- Svi endpointi zahtijevaju JWT token
- Provjeri da je userId iz tokena === student.userId
- Provjeri da je organizationId iz tokena === resource.organizationId
- Return 401 za missing/invalid token
- Return 403 za unauthorized access
- Return 404 za non-existent resources

### Prisma modeli (relevantni)
- Student: id, userId, organizationId, firstName, lastName, stepen, mualimId, parentId, progress
- Lesson: id, stepen, title, orderIndex
- LessonCompletion: id, studentId, lessonId, completedAt, mualimId
- LearningMaterial: id, lessonId, type, title, fileUrl
- Quiz: id, organizationId, razredId, title, description
- QuizAttempt: id, quizId, studentId, status, totalScore
- QuizQuestion: id, quizId, questionText, options, correctAnswer
- QuizAnswer: id, attemptId, questionId, selectedAnswer, isCorrect
- Message: id, organizationId, fromUserId, toUserId, title, content, read

## Review

### Sumarna lista promjena

**Kreirani novi fajlovi:**

1. `/apps/web/lib/middleware/jwt-auth.ts` - JWT auth middleware sa helper funkcijama
2. `/apps/web/app/api/mobile/student/me/route.ts` - Student profile endpoint
3. `/apps/web/app/api/mobile/lessons/route.ts` - Lista lekcija
4. `/apps/web/app/api/mobile/lessons/[id]/route.ts` - Detalji lekcije
5. `/apps/web/app/api/mobile/lessons/[id]/complete/route.ts` - Oznaci lekciju kao zavrsenu
6. `/apps/web/app/api/mobile/quizzes/route.ts` - Lista kvizova
7. `/apps/web/app/api/mobile/quizzes/[id]/route.ts` - Detalji kviza
8. `/apps/web/app/api/mobile/quizzes/[id]/submit/route.ts` - Submit kviza
9. `/apps/web/app/api/mobile/messages/route.ts` - Lista poruka
10. `/apps/web/app/api/mobile/messages/[id]/read/route.ts` - Oznaci poruku kao procitanu

### API Endpoints Summary

| Metod | Endpoint | Opis |
|-------|----------|------|
| GET | `/api/mobile/student/me` | Profil ucenila sa progressom |
| GET | `/api/mobile/lessons?stepen=X` | Lista lekcija sa statusom |
| GET | `/api/mobile/lessons/:id` | Detalji lekcije sa materijalima |
| PATCH | `/api/mobile/lessons/:id/complete` | Oznaci lekciju kao zavrsenu |
| GET | `/api/mobile/quizzes?status=X` | Lista kvizova |
| GET | `/api/mobile/quizzes/:id` | Detalji kviza sa pitanjima |
| POST | `/api/mobile/quizzes/:id/submit` | Submit odgovora na kviz |
| GET | `/api/mobile/messages?read=X` | Lista poruka |
| PATCH | `/api/mobile/messages/:id/read` | Oznaci poruku kao procitanu |

### Vazne napomene

1. **JWT Middleware** - Kreiran reusable middleware u `/lib/middleware/jwt-auth.ts` sa:
   - `verifyJwtToken()` - verifikuje token i vraca payload
   - `withAuth()` - HOF za protected routes
   - `requireStudentRole()` / `requireParentRole()` - role checks
   - Helper funkcije za standardne response-e (401, 403, 404, 500)

2. **Lesson Complete** - Lekcije se mogu oznaciti kao zavrsene od strane ucenila, ali zahtijevaju da ucenik ima dodijeljenog mualima (mualimId se koristi za LessonCompletion record).

3. **Quiz Flow**:
   - GET `/quizzes/:id` automatski kreira novi QuizAttempt ako nema aktivnog
   - Pitanja se prikazuju bez tacnih odgovora dok kviz nije zavrsen
   - POST `/quizzes/:id/submit` izracunava score i vraca detaljne rezultate

4. **Security** - Svi endpointi provjeravaju:
   - JWT token validnost
   - Role (samo DIJETE ima pristup)
   - organizationId match
   - Resource ownership (student mora biti vlasnik resursa)

### Sljedeci koraci

1. Testirati sve endpointe sa Postman/curl
2. Dodati rate limiting ako je potrebno
3. Razmotriti dodavanje StudentNote endpointa za ucenike
4. Implementirati RODITELJ API endpointe (slicna struktura)
