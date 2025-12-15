# Plan 034: Alumni Sistem + Nesvrstani Ucenici + Napredovanje

## Pregled

Ovaj plan implementira tri povezana sistema:

1. **Nesvrstani ucenici** - Pool ucenika koji nisu u razredu (novi upisi ili zavrsen stepen)
2. **Sistem napredovanja** - Logika za prelazak ucenika na sljedeci stepen
3. **Alumni sistem** - Permanentni zapis ucenika koji zavrse mekteb + PDF profil

---

## Logika Sistema

### A) Nesvrstani Ucenici ("Pool")

**Kada je ucenik nesvrstan?**
1. **Novi upis** - Ucenik je tek upisan u mekteb, ceka raspodjelu
2. **Zavrsio stepen** - Ucenik je zavrsio sve iz razreda, ceka novi razred sljedeceg stepena
3. **Rucno uklonjen** - Moderator/mualim ga je uklonio iz razreda

**Ko moze dodijeliti nesvrstane ucenike?**
- **Mualim**: Moze povuci ucenike u svoj razred (samo one odgovarajuceg stepena)
- **Moderator**: Moze dodijeliti bilo kojeg ucenika bilo kojem razredu

**UI prikaz:**
- Na dashboardu mualima: Sekcija "Dostupni ucenici" sa filterom po stepenu
- Na dashboardu moderatora: Pregled svih nesvrstanih po stepenima

---

### B) Napredovanje Ucenika Kroz Stepene

Kada ucenik zavrsi **sve lekcije iz trenutnog stepena**:

| Trenutni Stepen | Akcija |
|-----------------|--------|
| Stepen 1 (23 stavke) | Prelazi na Stepen 2 + ide u "Nesvrstane" Stepen 2 |
| Stepen 2 (28 harfova) | Prelazi na Stepen 3 + ide u "Nesvrstane" Stepen 3 |
| Stepen 3 (50 stranica) | Prelazi na Stepen 4 + ide u "Nesvrstane" Stepen 4 |
| Stepen 4 (14 pravila) | **ZAVRSIO MEKTEB** - Premjesta se u Alumni |

**Proces napredovanja:**
1. Ucenik zavrsi sve lekcije stepena
2. Mualim klikne "Unaprijedi"
3. Sistem automatski:
   - Ukloni ucenika iz trenutnog razreda
   - Promijeni stepen na +1
   - Resetuje progress za novi stepen
   - Sacuva zapis o zavrsetku starog stepena (StepenCompletion)
4. Ucenik se pojavi u listi "Nesvrstani - Stepen X"
5. Mualim sa razredom tog stepena moze ga povuci

---

### C) Alumni - Zavrseni Ucenici

Kada ucenik zavrsi Stepen 4, kreira se **permanentni zapis**:

**Alumni Profil sadrzi:**
1. **Licni podaci**: Ime, prezime, datum rodjenja, grad, slika
2. **Skolovanje**: Datum upisa, datum zavrsetka, trajanje
3. **Mualimi**: Imena svih mualima kroz stepene
4. **Organizacija**: Naziv mekteba
5. **Progres svih stepena**: Datumi zavrsetka svakog stepena
6. **Kvizovi**: Rezultati
7. **Badges**: Osvojene znacke

**PDF "Svjedocanstvo":**
- Logo mekteba
- Ime i prezime
- Period skolovanja
- Lista zavrsenih stepena sa datumima
- Potpis/pecat placeholder

---

## TODO Lista

### Faza 1: Baza Podataka
- [x] 1.1 Dodati `status` enum na Student model (ACTIVE, GRADUATED, INACTIVE)
- [x] 1.2 Kreirati model `StepenCompletion` za pracenje zavrsetka stepena
- [x] 1.3 Kreirati model `Alumni` za zavrsene ucenike
- [x] 1.4 Dodati relaciju Alumni -> Organization
- [x] 1.5 Pokrenuti Prisma migraciju

### Faza 2: API - Nesvrstani Ucenici
- [x] 2.1 Kreirati API za dohvat nesvrstanih ucenika (`GET /api/students/unassigned`)
- [x] 2.2 Kreirati API za dodjelu ucenika razredu (`POST /api/students/[id]/assign`)
- [x] 2.3 Kreirati API za uklanjanje ucenika iz razreda (`DELETE /api/students/[id]/assign`)

### Faza 3: API - Napredovanje
- [x] 3.1 Kreirati API za provjeru zavrsetka stepena (`GET /api/students/[id]/advance`)
- [x] 3.2 Kreirati API za napredovanje na sljedeci stepen (`POST /api/students/[id]/advance`)
- [x] 3.3 Implementirati logiku za resetovanje progresa novog stepena

### Faza 4: API - Alumni
- [x] 4.1 Kreirati API za promociju u alumni (`POST /api/students/[id]/graduate`)
- [x] 4.2 Kreirati API za dohvat alumni liste (`GET /api/alumni`)
- [x] 4.3 Kreirati API za pojedinacni alumni profil (`GET /api/alumni/[id]`)

### Faza 5: PDF Generacija
- [x] 5.1 Instalirati biblioteku za PDF (jspdf)
- [x] 5.2 Kreirati PDF template za svjedocanstvo
- [x] 5.3 Kreirati API endpoint za download PDF-a (`GET /api/alumni/[id]/pdf`)

### Faza 6: Frontend - Moderator
- [x] 6.1 Kreirati stranicu za nesvrstane ucenike (`/moderator/nesvrstani`)
- [x] 6.2 Dodati tabelu nesvrstanih sa filterom po stepenu
- [x] 6.3 Dodati akciju "Dodijeli razredu" sa dropdown izborom razreda
- [x] 6.4 Kreirati stranicu za alumni (`/moderator/alumni`)
- [x] 6.5 Dodati listu alumni sa pretragom i filterom po godini
- [x] 6.6 Dodati dugme za download PDF-a
- [x] 6.7 Dodati linkove na moderator dashboard

### Faza 7: Frontend - Mualim
- [x] 7.1 Kreirati komponentu "Dostupni ucenici" (AvailableStudentsCard)
- [x] 7.2 Prikazati samo ucenike odgovarajuceg stepena za mualimov razred
- [x] 7.3 Dodati dugme "Dodaj u razred" za svakog dostupnog ucenika
- [x] 7.4 Kreirati komponentu za napredovanje (StudentAdvanceButton)
- [x] 7.5 Dodati dugme "Unaprijedi" kada je sve zavrseno
- [x] 7.6 Za Stepen 4 - dugme "Proglasi zavrsenim"

### Faza 8: Testiranje
- [ ] 8.1 Testirati kreiranje nesvrstanog ucenika (novi upis)
- [ ] 8.2 Testirati dodjelu ucenika razredu
- [ ] 8.3 Testirati napredovanje kroz stepene
- [ ] 8.4 Testirati kreiranje alumni zapisa
- [ ] 8.5 Testirati PDF generaciju

---

## Tehnicka Specifikacija

### Prisma Schema Dodaci

```prisma
// Status ucenika
enum StudentStatus {
  ACTIVE      // Aktivan ucenik
  GRADUATED   // Zavrsio mekteb (u alumni)
  INACTIVE    // Neaktivan (ispisan)
}

// Pracenje zavrsetka stepena
model StepenCompletion {
  id          String   @id @default(uuid())
  studentId   String   @map("student_id")
  stepen      Int      @db.SmallInt
  completedAt DateTime @default(now()) @map("completed_at")
  verifiedBy  String   @map("verified_by") // mualimId
  mualimName  String   @map("mualim_name") // Ime mualima za historiju

  student Student @relation(fields: [studentId], references: [id], onDelete: Cascade)

  @@unique([studentId, stepen])
  @@index([studentId])
  @@map("stepen_completions")
}

// Alumni - Zavrseni ucenici
model Alumni {
  id             String   @id @default(uuid())
  organizationId String   @map("organization_id")

  // Licni podaci (kopija iz Student)
  firstName      String   @map("first_name")
  lastName       String   @map("last_name")
  parentName     String?  @map("parent_name")
  dateOfBirth    DateTime? @map("date_of_birth") @db.Date
  city           String?
  profileImage   String?  @map("profile_image")

  // Skolovanje
  enrolledAt     DateTime @map("enrolled_at")
  graduatedAt    DateTime @default(now()) @map("graduated_at")

  // Arhivirani podaci
  completedSteps Json     @map("completed_steps") // [{stepen, mualimName, completedAt}]
  quizResults    Json?    @map("quiz_results")
  badges         Json     @default("[]")
  notes          String?

  // Referenca (nullable jer student se moze obrisati)
  originalStudentId String? @map("original_student_id")

  createdAt      DateTime @default(now()) @map("created_at")

  organization Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)

  @@index([organizationId])
  @@index([graduatedAt])
  @@map("alumni")
}
```

### Modifikacija Student Modela

```prisma
model Student {
  // ... postojeca polja ...
  status StudentStatus @default(ACTIVE)

  // Relacija za pracenje stepena
  stepenCompletions StepenCompletion[]
}
```

---

### API Endpoints

#### Nesvrstani Ucenici

```typescript
// GET /api/students/unassigned?organizationId=xxx&stepen=2
// Vraca ucenike koji nisu u nijednom razredu, filtrirano po stepenu
{
  students: [
    { id, firstName, lastName, stepen, enrolledAt, ... },
    ...
  ]
}

// POST /api/students/[id]/assign
// Body: { razredId: "..." }
// Dodijeli ucenika razredu

// POST /api/students/[id]/unassign
// Ukloni ucenika iz razreda (ostaje u "pool")
```

#### Napredovanje

```typescript
// GET /api/students/[id]/completion-status
{
  stepen: 2,
  totalLessons: 28,
  completedLessons: 28,
  isComplete: true,
  canAdvance: true
}

// POST /api/students/[id]/advance
// Premjesti na sljedeci stepen
// Automatski:
// - Ukloni iz razreda
// - Kreiraj StepenCompletion zapis
// - Povecaj stepen
// - Resetuj progress
```

#### Alumni

```typescript
// POST /api/students/[id]/graduate
// Premjesti ucenika u alumni (samo za Stepen 4)
// Kreira Alumni zapis i oznaci studenta kao GRADUATED

// GET /api/alumni?organizationId=xxx&year=2024
{
  alumni: [
    { id, firstName, lastName, graduatedAt, enrolledAt, completedSteps, ... }
  ]
}

// GET /api/alumni/[id]/pdf
// Vraca PDF svjedocanstvo
```

---

### Flow Dijagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         NOVI UPIS                               │
│                             │                                   │
│                             ▼                                   │
│                    ┌────────────────┐                           │
│                    │  NESVRSTANI    │                           │
│                    │   Stepen 1     │                           │
│                    └───────┬────────┘                           │
│                            │ Mualim dodijeli                    │
│                            ▼                                    │
│                    ┌────────────────┐                           │
│                    │   RAZRED 1A    │                           │
│                    │   (Stepen 1)   │                           │
│                    └───────┬────────┘                           │
│                            │ Zavrsi sve lekcije                 │
│                            │ Mualim klikne "Unaprijedi"         │
│                            ▼                                    │
│                    ┌────────────────┐                           │
│                    │  NESVRSTANI    │                           │
│                    │   Stepen 2     │◄──── Ceka novi razred     │
│                    └───────┬────────┘                           │
│                            │ Mualim dodijeli                    │
│                            ▼                                    │
│                    ┌────────────────┐                           │
│                    │   RAZRED 2A    │                           │
│                    │   (Stepen 2)   │                           │
│                    └───────┬────────┘                           │
│                            │                                    │
│                           ...                                   │
│                            │                                    │
│                            ▼                                    │
│                    ┌────────────────┐                           │
│                    │   RAZRED 4A    │                           │
│                    │   (Stepen 4)   │                           │
│                    └───────┬────────┘                           │
│                            │ Zavrsi sve lekcije                 │
│                            │ Mualim klikne "Proglasi zavrsenim" │
│                            ▼                                    │
│                    ┌────────────────┐                           │
│                    │    ALUMNI      │                           │
│                    │   (Trajno)     │──── PDF Svjedocanstvo     │
│                    └────────────────┘                           │
└─────────────────────────────────────────────────────────────────┘
```

---

### PDF Template Izgled

```
+------------------------------------------+
|            [LOGO MEKTEBA]                |
|                                          |
|           S V J E D O C A N S T V O      |
|       o zavrsetku mektebskog obrazovanja |
|                                          |
|  Ucenik/ca: Ahmed Kovacevic              |
|  Datum rodjenja: 15.03.2010              |
|  Mjesto: Sarajevo                        |
|                                          |
|  Uspjesno je zavrsio/la mektebsko        |
|  obrazovanje pri:                        |
|                                          |
|  MEKTEB GAZI HUSREV-BEG                  |
|  Sarajevo                                |
|                                          |
|  Period skolovanja:                      |
|  01.09.2020 - 15.06.2024                 |
|  (3 godine i 9 mjeseci)                  |
|                                          |
|  ZAVRSENI STEPENI:                       |
|  ────────────────────────────────        |
|  I Stepen - Osnove                       |
|    Mualim: Hfz. Muhamed Efendic          |
|    Zavrseno: 15.06.2021                  |
|                                          |
|  II Stepen - Sufara                      |
|    Mualim: Hfz. Muhamed Efendic          |
|    Zavrseno: 20.05.2022                  |
|                                          |
|  III Stepen - Kur'an                     |
|    Mualim: Hfz. Ahmed Hasic              |
|    Zavrseno: 10.06.2023                  |
|                                          |
|  IV Stepen - Tedzvid                     |
|    Mualim: Hfz. Ahmed Hasic              |
|    Zavrseno: 15.06.2024                  |
|                                          |
|  Datum izdavanja: 15.06.2024             |
|                                          |
|  ____________      ____________          |
|  Potpis mualima    Pecat mekteba         |
+------------------------------------------+
```

---

## Napomene

1. **Nesvrstani po defaultu**: Novi ucenici idu automatski u "nesvrstane"
2. **Filter po stepenu**: Mualim vidi samo ucenike svog stepena
3. **Historija mualima**: Cuvamo ime mualima za svaki stepen u StepenCompletion
4. **Alumni su trajni**: Nikada se ne brisu automatski
5. **PDF offline**: PDF se generise na serveru, ne treba internet nakon downloada

---

## Review

### Implementirano

**Baza podataka:**
- Dodan `StudentStatus` enum (ACTIVE, GRADUATED, INACTIVE)
- Kreiran `StepenCompletion` model za pracenje zavrsetka svakog stepena
- Kreiran `Alumni` model za trajne zapise zavrsenih ucenika
- Dodata relacija i index na Student model

**API Endpoints:**
1. `GET /api/students/unassigned` - Dohvat nesvrstanih ucenika sa filterom po stepenu
2. `POST /api/students/[id]/assign` - Dodjela ucenika razredu
3. `DELETE /api/students/[id]/assign` - Uklanjanje ucenika iz razreda
4. `GET /api/students/[id]/advance` - Provjera statusa napredovanja
5. `POST /api/students/[id]/advance` - Napredovanje na sljedeci stepen
6. `POST /api/students/[id]/graduate` - Promocija u alumni (zavrsetak mekteba)
7. `GET /api/alumni` - Lista zavrsenih ucenika sa filterima
8. `GET /api/alumni/[id]` - Pojedinacni alumni profil
9. `GET /api/alumni/[id]/pdf` - Download PDF svjedocanstva

**Frontend - Moderator:**
- Nova stranica `/moderator/nesvrstani` - Pregled i dodjela nesvrstanih ucenika
- Nova stranica `/moderator/alumni` - Arhiva zavrsenih ucenika sa PDF downloadom
- Dodati linkovi na moderator dashboard

**Frontend - Mualim:**
- `AvailableStudentsCard` komponenta - Prikaz dostupnih ucenika za razred
- `StudentAdvanceButton` komponenta - Dugme za provjeru i napredovanje ucenika
- `useUnassignedStudents` hook za dohvat nesvrstanih ucenika

**Pomocene funkcije:**
- `isStepenComplete()` - Provjera zavrsenosti stepena
- `createEmptyProgress()` - Kreiranje praznog progresa za novi stepen
- `getStepenName()` - Dohvat imena stepena

### Napomene za koristenje

1. **Nesvrstani ucenici**: Novi ucenici automatski idu u "nesvrstane". Mualim ili moderator ih moraju dodijeliti razredu.

2. **Napredovanje**: Kada ucenik zavrsi sve stavke stepena, mualim moze kliknuti "Napredovanje" da ga unaprijedi. Ucenik ce tada:
   - Biti uklonjen iz razreda
   - Dobiti novi stepen (+1)
   - Imati resetovan progress za novi stepen
   - Pojaviti se u listi nesvrstanih za taj stepen

3. **Zavrsetak mekteba**: Ucenik na stepenu 4 koji zavrsi sve moze biti "proglasen zavrsenim". Time se:
   - Kreira Alumni zapis sa svim podacima
   - Student dobija status GRADUATED
   - Dostupan je PDF svjedocanstva

4. **Komponente za mualima** treba integrisati u razred page i student profile page po potrebi.
