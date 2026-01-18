# Plan 057: Kompletni Seed Podaci za Prezentaciju

## Cilj
Popuniti aplikaciju sa realističnim podacima tako da sve funkcije budu vidljive i prezentabilne kao da aplikacija radi u produkciji.

---

## Analiza Trenutnog Stanja

### Što već postoji u seed.ts:
- [x] Organizations (2 organizacije: org_1, org_2)
- [x] User Accounts (mock korisnici)
- [x] Memberships (povezivanje korisnika sa organizacijama)
- [x] Mualims (učitelji) - 4 dodatna + postojeći
- [x] Parents (roditelji)
- [x] Students (~50+ učenika sa različitim progresom)
- [x] Lessons (115 lekcija - svi stepeni)
- [x] Razredi (8 dodatnih razreda)
- [x] Messages (nekoliko poruka)
- [x] Student Notes (napomene)
- [x] Mobile Test Users
- [x] Quizzes (2 kviza sa pitanjima)
- [x] Learning Materials (tekstualni opisi za sve lekcije)
- [x] Holidays (7 praznika)
- [x] Odsustva (5 test odsustva)
- [x] Alumni (10 završenih učenika)
- [x] Quick Login Users

### Što nedostaje za kompletnu prezentaciju:

1. **Više realističnih poruka** - samo ~5 poruka, treba 20+ konverzacija
2. **Više kvizova** - samo 2 kviza, treba minimum 8 (2 po stepenu)
3. **Quiz Attempts za više učenika** - rang lista izgleda prazna
4. **LessonCompletions** - nedostaju zapisi o završenim lekcijama
5. **Više odsustva** - za različite učenike, ne samo test korisnika
6. **Više studentskih napomena** - razne kategorije (BEHAVIOR, PROGRESS, GENERAL)
7. **StepenCompletions** - za učenike koji su završili stepene
8. **Više Alumni** - za bolju statistiku po godinama

---

## TODO Lista

### Faza 1: Poruke i Komunikacija
- [ ] Dodati 20+ realističnih poruka između roditelja i mualima
- [ ] Razne teme: napredak, ponašanje, odsustva, pohvale, upozorenja
- [ ] Poruke sa različitim statusima (pročitane/nepročitane)

### Faza 2: Kvizovi i Rezultati
- [ ] Kreirati kvizove za III i IV stepen
- [ ] Dodati više pitanja po kvizu (10 pitanja)
- [ ] Kreirati quiz attempts za sve učenike u razredima
- [ ] Raznovrsni rezultati za realistične rang liste

### Faza 3: Napredak Učenika
- [ ] Dodati LessonCompletions za aktivne učenike
- [ ] Dodati StepenCompletions za učenike na višim stepenima
- [ ] Ažurirati progress JSON polje za sve učenike

### Faza 4: Odsustva
- [ ] Dodati odsustva za različite učenike (ne samo test)
- [ ] Mješavina NAJAVLJENO i EVIDENTIRANO statusa
- [ ] Različiti razlozi (bolest, putovanje, porodični razlozi)

### Faza 5: Napomene i Alumni
- [ ] Dodati više studentskih napomena
- [ ] Dodati više alumni zapisa (20+ ukupno)
- [ ] Raznovrsne godine završetka (2020-2024)

### Faza 6: Testiranje i Verifikacija
- [ ] Pokrenuti seed skriptu
- [ ] Testirati web aplikaciju - sve uloge
- [ ] Testirati mobile aplikaciju - dijete i roditelj
- [ ] Verifikovati da su svi podaci vidljivi

---

## Detalji Implementacije

### Poruke - Teme
1. Pohvale za napredak
2. Obavijesti o kvizovima
3. Pitanja roditelja o gradiva
4. Upozorenja o izostancima
5. Informacije o praznicima
6. Čestitke za završeni stepen

### Kvizovi po Stepenima
- **I Stepen**: Osnove islama, namaz, abdest
- **II Stepen**: Arapska slova, izgovor
- **III Stepen**: Kur'an - čitanje, pravila
- **IV Stepen**: Tedžvid pravila

### Alumni Distribucija
- 2020: 3 završena
- 2021: 4 završena
- 2022: 5 završenih
- 2023: 6 završenih
- 2024: 7 završenih

---

## Očekivani Rezultati

Nakon implementacije, aplikacija će prikazivati:
- **Dashboard**: Statistike sa realnim brojevima
- **Poruke**: Inbox sa konverzacijama
- **Kvizovi**: Rang liste sa rezultatima
- **Učenici**: Napredak, napomene, odsustva
- **Alumni**: Historija završenih učenika
- **Kalendar**: Praznici i događaji

---

## Status: ✅ ZAVRŠENO

---

## Review

### Izvršene promjene

Dodane su sljedeće funkcije u `apps/web/prisma/seed.ts`:

1. **seedComprehensiveMessages()** - 25 realističnih poruka
   - Teme: pohvale, obavijesti, pitanja, upozorenja, čestitke
   - Naizmjenično od mualima i roditelja
   - Različiti datumi (zadnjih 60 dana)

2. **seedAllQuizzes()** - 8 kvizova (2 po stepenu)
   - I Stepen: Islamski ruknovi, Namaz i Abdest
   - II Stepen: Arapska slova 1-14, Arapska slova 15-28
   - III Stepen: Osnove Kur'ana, Sadržaj sura
   - IV Stepen: Tedžvid osnovna pravila, Tedžvid napredna pravila
   - Svaki kviz ima 10 pitanja (5 bodova po pitanju)

3. **seedQuizAttempts()** - 50 quiz attempts za rang liste
   - Za svakog učenika u razredu
   - Različiti rezultati (50-100% tačnosti)
   - Kompletni odgovori za svaki pokušaj

4. **seedLessonCompletions()** - 51 lesson completion
   - Bazirano na postojećem progresu učenika
   - Povezano sa mualimom i razredom

5. **seedMoreOdsustva()** - 44 dodatna odsustva
   - Za 15 različitih učenika
   - Mješavina NAJAVLJENO i EVIDENTIRANO
   - 10 različitih razloga

6. **seedMoreStudentNotes()** - 41 napomena
   - Kategorije: PROGRESS, BEHAVIOR, GENERAL
   - Privatne i javne napomene
   - 1-3 napomene po učeniku

7. **seedMoreAlumni()** - 25 alumni (ukupno 35)
   - Po godinama: 2020 (3), 2021 (4), 2022 (5), 2023 (6), 2024 (7)
   - Kompletni podaci: stepeni, kvizovi, badges

8. **seedStepenCompletions()** - 48 stepen completions
   - Za sve učenike na stepenima 2, 3, 4
   - Automatski za prethodne završene stepene

### Ukupni podaci u bazi

| Entitet | Količina |
|---------|----------|
| Organizations | 3 |
| User Accounts | 45+ |
| Mualims | 9 |
| Parents | 18 |
| Students | 92+ |
| Razredi | 16 |
| Lessons | 115 |
| Messages | 40+ |
| Student Notes | 54+ |
| Alumni | 35 |
| Quizzes | 10 |
| Quiz Attempts | 69+ |
| Learning Materials | 115 |
| Holidays | 14 |
| Odsustva | 49+ |
| Lesson Completions | 51+ |
| Stepen Completions | 48+ |

### Napomene
- Seed skripta je idempotentna (može se pokrenuti više puta)
- Koristi upsert za izbjegavanje duplikata
- Sve funkcije provjeravaju postojeće podatke prije kreiranja
