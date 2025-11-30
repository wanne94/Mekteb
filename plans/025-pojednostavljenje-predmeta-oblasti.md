# Plan: Pojednostavljenje sistema predmeta i oblasti

## Status: ZAVRŠENO ✓

## Sažetak promjena

### 1. Prisma shema (`apps/web/prisma/schema.prisma`)
- **Dodano**: `RazredSubject` model - Many-to-Many relacija između Razred i Subject
- **Uklonjeno**: `oblastNaziv` polje iz `SubjectCompletion` modela
- **Dodane relacije**: `razredSubjects` u Razred i Subject modelima

### 2. Seed podaci (`apps/web/prisma/seed.ts`)
- Dodano seedovanje `RazredSubject` relacija
- Uklonjeno `oblastNaziv` iz SubjectCompletion seed-a

### 3. API rute
- `apps/web/app/api/completions/route.ts` - uklonjena validacija za oblastNaziv
- `apps/web/lib/db/subjects.ts` - uklonjen oblastNaziv iz CreateSubjectCompletionInput
- `apps/web/lib/validation/schemas.ts` - uklonjen oblastNaziv iz scheme

### 4. Tipovi
- `packages/shared/src/types/subject.ts` - uklonjen oblastNaziv iz SubjectCompletion
- `packages/shared/src/types/razred.ts` - uklonjen OblastPredmet interface i oblastiPredmeti

### 5. Mock podaci
- `packages/shared/src/data/completions.ts` - uklonjeni oblastNaziv iz svih completion-a
- `packages/shared/src/data/razredi.ts` - uklonjeni oblastiPredmeti iz razreda
- `packages/shared/src/data/subjects.ts` - dodan Hifz predmet (id: 8)

### 6. Komponente
- **Nova ruta**: `/org/[orgSlug]/mualim/razred/[id]/predmet/[subjectId]/page.tsx`
  - Jednostavna stranica za označavanje položenih učenika
  - Tabovi: "Označi položene" i "Materijali za učenje"
- **Obrisano**: `/org/[orgSlug]/mualim/razred/[id]/oblast/` folder
- `ClassSubjectsTab.tsx` - pojednostavljeno da prikazuje predmete direktno
- `LearningMaterialsTab.tsx` - pojednostavljeni props (bez oblastNaziv, classId, mualimId)
- `AddLearningMaterialForm.tsx` - pojednostavljeni props

### 7. Moderator stranice
- `moderator/razredi/page.tsx` - izmijenjeno da prikazuje broj predmeta umjesto oblasti

## TODO Lista

- [x] 1. Ažurirati Prisma shemu
- [x] 2. Kreirati migraciju baze
- [x] 3. Ažurirati seed.ts
- [x] 4. Ažurirati API rute i tipove
- [x] 5. Ažurirati komponente
- [x] 6. Testiranje

## Navigacijska struktura (nova)

**Prije**:
```
Razred → Oblast → Predmet → Označi položene
```

**Poslije**:
```
Razred → Predmet → Označi položene
```

## Baza podataka

Nova tabela `razred_subjects`:
```sql
CREATE TABLE razred_subjects (
  razred_id UUID REFERENCES razredi(id),
  subject_id UUID REFERENCES subjects(id),
  added_at TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (razred_id, subject_id)
);
```

## Napomene

1. Moderator razred detail stranica (`moderator/razredi/[id]/page.tsx`) još uvijek koristi stare mock funkcije za oblast CRUD. Ove funkcije treba migrirati na API-je u budućnosti.

2. `packages/shared/src/data/helpers.ts` još uvijek ima funkcije vezane za oblasti koje su deprecated - mogu se ukloniti kad se migrira moderator stranica.

3. Dev server uspješno pokreće aplikaciju.

## Benefiti

1. Jednostavnija navigacija za mualime
2. Normalizovana baza podataka (bez string polja za oblasti)
3. Manje koda za održavanje
4. Jasnija struktura za korisnike
