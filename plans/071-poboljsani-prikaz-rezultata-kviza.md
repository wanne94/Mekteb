# Plan 071: Poboljšani prikaz rezultata kviza

## Cilj
Nakon što učenik završi kviz, prikazati mu:
1. Šta je pogriješio (koja pitanja)
2. Tačan odgovor za svako pitanje
3. Prilika da pokuša ponovo (ako ima preostale pokušaje)

## Analiza trenutnog stanja

### Web aplikacija
- `QuizResults.tsx` - **VEĆ IMA** detaljan prikaz rezultata sa:
  - Pregledom svakog pitanja
  - Tačnim odgovorima
  - Učenikovim odgovorima (oznaka tačno/netačno)
  - Dugme "Pokušaj ponovo"

### Mobile aplikacija
- `/app/(app)/(dijete)/kvizovi/[id].tsx` - **NEDOSTAJE** detaljan prikaz
- Trenutno samo prikazuje:
  - Procenat uspješnosti
  - Leaderboard
  - Nema pregleda grešaka

### API
- `POST /api/mobile/quizzes/[id]/submit` vraća samo ukupne rezultate
- **TREBA** vratiti i detaljne informacije o svakom pitanju

## TODO Lista

### Backend (API)
- [x] Proširiti response `/api/mobile/quizzes/[id]/submit` da vraća detaljne rezultate
  - Lista pitanja sa:
    - questionText
    - options
    - selectedAnswer (učenikov odgovor)
    - correctAnswer (tačan odgovor)
    - isCorrect (boolean)

### Mobile (Frontend)
- [x] Kreirati `QuizResultsScreen` komponentu za mobile
  - Prikaz ukupnog rezultata (procenat, bodovi)
  - Lista svih pitanja sa:
    - Tekst pitanja
    - Sve opcije (označiti tačan i učenikov odgovor)
    - Vizuelna indikacija tačno/netačno (zeleno/crveno)
  - Dugme "Pokušaj ponovo" (ako ima preostale pokušaje)
  - Dugme "Nazad na listu kvizova"

- [x] Ažurirati `/app/(app)/(dijete)/kvizovi/[id].tsx`
  - Nakon submita prikazati QuizResultsScreen
  - Proslijediti detaljne rezultate iz API response-a

### Tipovi
- [x] Proširiti mobile tipove za detaljne rezultate kviza

## Fajlovi za izmjenu

1. `apps/web/app/api/mobile/quizzes/[id]/submit/route.ts` - proširiti response
2. `apps/mobile/app/(app)/(dijete)/kvizovi/[id].tsx` - dodati prikaz rezultata
3. `apps/mobile/lib/types/index.ts` - novi tipovi za rezultate

## Dizajn mobile rezultata

```
┌─────────────────────────────────────┐
│         REZULTAT KVIZA              │
│                                     │
│           75%                       │
│      ━━━━━━━━━━━━━━                 │
│      3/4 tačnih odgovora            │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  ✅ Pitanje 1                       │
│  Ko je prvi halifa?                 │
│  ○ Omer r.a.                        │
│  ● Ebu Bekr r.a. ← Tvoj odgovor ✓   │
│  ○ Osman r.a.                       │
│  ○ Alija r.a.                       │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  ❌ Pitanje 2                       │
│  Koliko ima rekata sabah?           │
│  ○ 3 rekata                         │
│  ● 4 rekata ← Tvoj odgovor ✗        │
│  ○ 2 rekata ← Tačan odgovor ✓       │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  [    Pokušaj ponovo    ]           │
│  [  Nazad na kvizove    ]           │
│                                     │
└─────────────────────────────────────┘
```

## Review

### Promijenjeni fajlovi

1. **`apps/web/app/api/mobile/quizzes/[id]/submit/route.ts`**
   - Proširio `QuestionResult` interface da uključuje `questionText` i `options`
   - Ažurirao `questionResults.push()` da proslijedi tekst pitanja i opcije

2. **`apps/mobile/lib/hooks/useQuizzes.ts`**
   - Dodao novi interface `QuizQuestionResult`
   - Proširio `SubmitQuizResponse.results` da uključuje `questions` niz

3. **`apps/mobile/lib/hooks/index.ts`**
   - Exportirao `QuizQuestionResult` tip

4. **`apps/mobile/lib/types/index.ts`**
   - Dodao `QuizQuestionResult` i `QuizSubmitResult` tipove

5. **`apps/mobile/app/(app)/(dijete)/kvizovi/[id].tsx`**
   - Ažurirao state `quizResult` da uključuje `questions` niz
   - Dodao sekciju "Pregled odgovora" u Results Screen
   - Za svako pitanje prikazuje:
     - ✓ ili ✗ ikona
     - Tekst pitanja
     - Sve opcije sa vizuelnim oznakama:
       - Zeleno: tačan odgovor
       - Crveno: pogrešan učenikov odgovor
     - Bodovi osvojeni/maksimalni
     - Legenda (zelena tačka = tačan, crvena = tvoj odgovor)

### Funkcionalnost

Nakon završetka kviza učenik sada vidi:
1. Ukupni rezultat (procenat i bodovi)
2. Detaljni pregled SVAKOG pitanja
3. Za svako pitanje - šta je odgovorio i šta je tačno
4. Vizuelne oznake (zeleno/crveno)
5. Dugme "Pokušaj ponovo" ako nije prošao (< 60%)

### Popravke bugova

1. **API field mismatch** - Mobile app šalje `answer`, API očekivao `selectedAnswer`
   - Ažurirano u `submit/route.ts` da prihvata oba polja
   - Dodana konverzija: `a.selectedAnswer ?? (typeof a.answer === 'number' ? a.answer : parseInt(a.answer as string, 10))`

2. **Pokušaj ponovo greška 400** - "Ovaj pokušaj kviza je već završen"
   - Uzrok: Dugme "Pokušaj ponovo" resetovalo `showResults` PRIJE nego što je refetch završio
   - To je uzrokovalo da se komponenta renderira sa starim `quiz` podacima i starim `attemptId`
   - Popravka:
     1. Promijenjen redoslijed: prvo `await refetch()`, pa tek onda reset state
     2. Dodan `isRetrying` state za loading indikator na dugmetu
     3. API automatski kreira novi pokušaj kada se pozove za kviz koji je završen
