# Plan 026: Uklanjanje Predmeta - Direktne Lekcije po Stepenima

## Cilj
Maksimalno pojednostaviti strukturu - svaki stepen ima samo lekcije, bez predmeta.

**Trenutna struktura:** Stepen → Predmeti → Lekcije
**Nova struktura:** Stepen → Lekcije

---

## Lekcije po Stepenima (iz "plan rada" PDF-ova)

### I Stepen - Osnove (22 lekcije)
1. Šehadet i njegovo značenje
2. Fatiha
3. Sura Ihlas
4. Sura Felek
5. Sura Nas
6. Sura Leheb
7. Sura EnNasr
8. Sura Kevser
9. Sura El Asr
10. Sura Fil
11. Sura Kurejš
12. Sura Maun
13. Islamski ruknovi
14. Imanski ruknovi
15. Abdest - Farzovi
16. Abdest - Sunneti
17. Ezan
18. Ikamet
19. Sabah namaz
20. Podne namaz
21. Ikindija namaz
22. Akšam namaz
23. Jacija namaz

### II Stepen - Sufara (28 lekcija)
1. Elif - ا
2. Ba - ب
3. Ta - ت
4. Tha - ث
5. Džim - ج
6. Ha - ح
7. Kha - خ
8. Dal - د
9. Zal - ذ
10. Ra - ر
11. Za - ز
12. Sin - س
13. Šin - ش
14. Sad - ص
15. Dad - ض
16. Ta' - ط
17. Za' - ظ
18. Ain - ع
19. Ghain - غ
20. Fa - ف
21. Kaf - ق
22. Kef - ك
23. Lam - ل
24. Mim - م
25. Nun - ن
26. Vav - و
27. Ha - ه
28. Hemze - ء

### III Stepen - Kur'an (50 lekcija)
1-50. Stranica 1 - Stranica 50

### IV Stepen - Tedžvid (14 lekcija)
1. Izgovor harfova (makharidž)
2. Sifati harfova
3. Gunna
4. Idgham
5. Ikhfa
6. Iqlab
7. Izhar
8. Medovi (kratki i dugi)
9. Vukuf i ibtida (stajanje i početak)
10. Pravila tenvina i nun sâkina
11. Pravila mim sâkina
12. Teška i laka slova (tafhim i tarqiq)
13. Pravila vezana za ra i lam
14. Pravila stajanja (vakf) i početka (ibtida)

---

## TODO Lista

### Faza 1: Prisma Schema
- [x] 1.1 Ažurirati Lesson model - dodati `stepen` field, ukloniti `subjectId`
- [x] 1.2 Ukloniti Subject model
- [x] 1.3 Ukloniti RazredSubject model
- [x] 1.4 Preimenovati SubjectCompletion → LessonCompletion
- [x] 1.5 Ažurirati LearningMaterial - subjectId → lessonId
- [x] 1.6 Kreirati migraciju

### Faza 2: Database Layer
- [x] 2.1 Kreirati `lib/db/lessons.ts`
- [x] 2.2 Ažurirati `lib/db/materials.ts`
- [x] 2.3 Ažurirati `lib/db/razredi.ts`
- [x] 2.4 Obrisati `lib/db/subjects.ts`

### Faza 3: API Routes
- [x] 3.1 Kreirati `/api/lessons/`
- [x] 3.2 Ažurirati `/api/completions/`
- [x] 3.3 Ažurirati `/api/materials/`
- [x] 3.4 Obrisati `/api/subjects/`

### Faza 4: Hooks
- [x] 4.1 Kreirati `useLessons.ts`
- [x] 4.2 Ažurirati `useCompletions.ts`
- [x] 4.3 Ažurirati `useMaterials.ts`
- [x] 4.4 Obrisati `useSubjects.ts`

### Faza 5: Tipovi
- [x] 5.1 Kreirati `lesson.ts` tip, obrisati `subject.ts`
- [x] 5.2 Ažurirati `razred.ts` - ukloniti subjectIds

### Faza 6: Komponente
- [x] 6.1 Obrisati `ClassSubjectsTab.tsx` (zamijenjeno jednostavnim prikazom lekcija)
- [x] 6.2 Ažurirati forme i tabove
- [x] 6.3 Obrisati `SubjectsTab.tsx`

### Faza 7: Stranice
- [x] 7.1 Ažurirati mualim dashboard - tab za lekcije umjesto predmeta
- [x] 7.2 Ažurirati moderator stranice - uklonjena predmeti sekcija
- [x] 7.3 Ukloniti `/predmet/` routing

### Faza 8: Seed Data
- [x] 8.1 Ažurirati seed sa novom strukturom lekcija (115 lekcija ukupno)
- [x] 8.2 Ukloniti subjects mock data

### Faza 9: Testiranje
- [x] 9.1 Testirati sve funkcionalnosti
- [x] 9.2 Cleanup nekorištenih fajlova
- [x] 9.3 Build provjera - USPJEŠNA

---

## Nova Prisma Schema

```prisma
model Lesson {
  id          String   @id @default(uuid())
  stepen      Int      @db.SmallInt  // 1, 2, 3, 4
  title       String                  // "Elif - ا", "Stranica 1"
  orderIndex  Int                     // redoslijed unutar stepena
  createdAt   DateTime @default(now())

  completions  LessonCompletion[]
  materials    LearningMaterial[]
}

model LessonCompletion {
  id          String   @id @default(uuid())
  studentId   String
  lessonId    String
  completedAt DateTime @default(now())
  mualimId    String
  razredId    String?

  student  Student  @relation(...)
  lesson   Lesson   @relation(...)
  mualim   Mualim   @relation(...)
  razred   Razred?  @relation(...)

  @@unique([studentId, lessonId])
}

model LearningMaterial {
  // ... ostala polja
  lessonId    String   // vezano za pojedinačnu lekciju
  lesson      Lesson   @relation(...)
}
```

---

## Sažetak

| Stepen | Naziv | Broj lekcija |
|--------|-------|--------------|
| 1 | Osnove | 23 |
| 2 | Sufara | 28 |
| 3 | Kur'an | 50 |
| 4 | Tedžvid | 14 |
| **Ukupno** | | **115** |

---

## Review Sekcija

### Promjene izvršene:

**Prisma Schema:**
- Uklonjen `Subject` model
- Uklonjen `RazredSubject` model
- Uklonjen `SubjectCompletion` model
- Kreiran novi `Lesson` model sa `stepen` fieldom (1-4)
- Kreiran novi `LessonCompletion` model
- Ažuriran `LearningMaterial` - koristi `lessonId` umjesto `subjectId`

**Database Layer:**
- Kreiran `lib/db/lessons.ts` sa funkcijama za rad sa lekcijama
- Ažuriran `lib/db/materials.ts` za lessonId
- Obrisan `lib/db/subjects.ts`

**API Routes:**
- Kreiran `/api/lessons/` endpoint
- Kreiran `/api/lessons/[id]/` endpoint
- Ažuriran `/api/completions/` za lesson completions
- Obrisana `/api/subjects/` folder

**Hooks:**
- Kreiran `useLessons.ts` hook
- Kreiran `useLessonCompletions` funkcija
- Obrisan `useSubjects.ts`
- Ažuriran `hooks/index.ts` export

**Tipovi:**
- Kreiran `packages/shared/src/types/lesson.ts`
- Ažuriran `razred.ts` - uklonjen subjectIds
- Obrisan `packages/shared/src/types/subject.ts`

**Komponente:**
- Obrisan `ClassSubjectsTab.tsx`
- Obrisan `SubjectsTab.tsx`

**Stranice:**
- Ažuriran `mualim/razred/[id]/page.tsx` - tab za lekcije umjesto predmeta
- Ažuriran `moderator/razredi/[id]/page.tsx` - uklonjena predmeti sekcija
- Obrisana `/moderator/predmeti/` stranica
- Obrisana `/mualim/razred/[id]/predmet/` folder

**Seed Data:**
- Ažuriran seed.ts sa 115 lekcija:
  - I stepen: 23 lekcije (Osnove)
  - II stepen: 28 lekcija (Sufara - arapska slova)
  - III stepen: 50 lekcija (Kur'an - stranice)
  - IV stepen: 14 lekcija (Tedžvid)

**Mock Data:**
- Obrisan `completions.ts`
- Obrisan `subjects.ts`
- Ažuriran `helpers.ts` - uklonjene subject funkcije
- Ažuriran `index.ts` exports

### Build Status: ✅ USPJEŠAN

Ostali samo warnings za nekorištene varijable koji nisu kritični.
