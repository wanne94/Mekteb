# Plan 035: Popunjavanje Baze Kompletnim Test Podacima

## Pregled

Prosirenje seed.ts skripte da ukljuci:
1. **Aktivne ucenike** - Ucenici u razredima sa razlicitim progresima
2. **Nesvrstane ucenike** - Novi upisi koji cekaju raspodjelu u razrede
3. **Alumni (arhivirane)** - Zavrseni ucenici sa kompletnim podacima
4. **StepenCompletion zapisi** - Historija napredovanja kroz stepene
5. **Kvizovi i rezultati** - Testni kvizovi sa pokusajima

---

## TODO Lista

### Faza 1: Priprema
- [x] 1.1 Analizirati postojecu strukturu seed.ts
- [x] 1.2 Kreirati pomocne funkcije za generisanje test podataka

### Faza 2: Prosirenje Student Podataka
- [x] 2.1 Dodati vise aktivnih ucenika po razredima (16 dodatnih)
- [x] 2.2 Kreirati nesvrstane ucenike (5 po stepenu, 20 ukupno, bez razreda)
- [x] 2.3 Dodati ucenike sa razlicitim progresima (0%, 25%, 50%, 75%, 100%)

### Faza 3: Alumni Podaci
- [x] 3.1 Kreirati alumni zapise (10 zavrsenih ucenika)
- [x] 3.2 Dodati StepenCompletion zapise za nesvrstane ucenike visih stepena
- [x] 3.3 Razlicite godine zavrsetka (2022, 2023, 2024)

### Faza 4: Kviz Podaci
- [x] 4.1 Kreirati testne kvizove za razred 1 i 2
- [x] 4.2 Dodati QuizQuestion za svaki kviz (5 pitanja, 5 bodova po pitanju)
- [x] 4.3 Kreirati QuizAttempt i QuizAnswer zapise za rang listu

### Faza 5: Pokretanje i Verifikacija
- [x] 5.1 Pokrenuti seed skriptu
- [x] 5.2 Verificirati podatke

---

## Tehnicka Specifikacija

### Struktura Novih Podataka

```
AKTIVNI UCENICI (20-25):
├── Stepen 1: 6 ucenika u razredu, razliciti progresi
├── Stepen 2: 6 ucenika u razredu, razliciti progresi
├── Stepen 3: 6 ucenika u razredu, razliciti progresi
└── Stepen 4: 6 ucenika u razredu, razliciti progresi

NESVRSTANI UCENICI (20):
├── Stepen 1: 5 ucenika (novi upisi)
├── Stepen 2: 5 ucenika (zavrsili stepen 1)
├── Stepen 3: 5 ucenika (zavrsili stepen 2)
└── Stepen 4: 5 ucenika (zavrsili stepen 3)

ALUMNI (10):
├── Zavrseni 2022: 3 ucenika
├── Zavrseni 2023: 4 ucenika
└── Zavrseni 2024: 3 ucenika

KVIZOVI (4):
├── Kviz 1 (Stepen 1): 5 pitanja
├── Kviz 2 (Stepen 2): 5 pitanja
├── Kviz 3 (Stepen 3): 5 pitanja
└── Kviz 4 (Stepen 4): 5 pitanja
```

### Bosanska Imena za Testne Podatke

```typescript
const BOSANSKA_IMENA = {
  muska: ['Ahmed', 'Muhamed', 'Haris', 'Armin', 'Emir', 'Kenan', 'Adnan', 'Tarik',
          'Faruk', 'Anes', 'Hamza', 'Ibrahim', 'Jusuf', 'Selim', 'Omar'],
  zenska: ['Amina', 'Aisha', 'Lejla', 'Merjem', 'Fatima', 'Sara', 'Zehra', 'Hana',
           'Dina', 'Lamija', 'Emina', 'Naida', 'Sumeja', 'Ajla', 'Azra'],
  prezimena: ['Kovacevic', 'Hadzic', 'Mujic', 'Ibrahimovic', 'Hasanovic', 'Delic',
              'Efendic', 'Fazlic', 'Causevic', 'Suljic', 'Alic', 'Sarajlic', 'Mahmutovic']
};
```

---

## Napomene

- Koristimo upsert da izbjegnemo duplikate
- Svaki alumni ima kompletnu historiju svih stepena
- Nesvrstani ucenici nemaju razred (razredStudents je prazno)
- Kvizovi su vezani za postojece razrede

---

## Review

### Implementirano

**Baza podataka je popunjena sa:**

| Kategorija | Broj | Opis |
|------------|------|------|
| Organizacije | 3 | Dzemat Kosovskih Bosnjaka, Mekteb A, Mekteb B |
| User Accounts | 45+ | Svi korisnici sistema |
| Mualimi | 5 | Ucitelji |
| Roditelji | 18 | Roditelji ucenika |
| Aktivni ucenici | 46 | 30 postojecih + 16 dodatnih sa razlicitim progresima |
| Nesvrstani ucenici | 20 | 5 po svakom stepenu (1-4), bez razreda |
| Alumni | 10 | Zavrseni 2022 (3), 2023 (4), 2024 (3) |
| Lekcije | 115 | I:23, II:28, III:50, IV:14 |
| Razredi | 8 | Razliciti stepeni |
| Kvizovi | 2 | Osnove Islama + Arapska slova |
| Kviz pokusaji | 18 | Rang lista za oba kviza |

**Detalji ucenika:**

1. **Aktivni ucenici (16 dodatnih):**
   - Stepen 1: 4 ucenika (25%, 50%, 75%, 100% progress)
   - Stepen 2: 4 ucenika (20%, 45%, 70%, 90% progress)
   - Stepen 3: 4 ucenika (15%, 40%, 65%, 85% progress)
   - Stepen 4: 4 ucenika (30%, 55%, 80%, 100% progress)

2. **Nesvrstani ucenici (20):**
   - Stepen 1: 5 novih upisa (prazan progress)
   - Stepen 2: 5 koji su zavrsili stepen 1 (sa StepenCompletion)
   - Stepen 3: 5 koji su zavrsili stepen 2 (sa StepenCompletion)
   - Stepen 4: 5 koji su zavrsili stepen 3 (sa StepenCompletion)

3. **Alumni (10):**
   - Svi imaju completedSteps za sva 4 stepena
   - Razliciti mualimi za svaki stepen
   - Quiz rezultati i badges

**Kviz sistem:**
- 5 bodova po pitanju
- Max score: 25 bodova
- Rang lista sa razlicitim rezultatima (25, 20, 15, 10, 5)
