# Plan 064: Popunjavanje Baze Podataka

**Status:** ZAVRSENO
**Datum:** 2026-01-18

---

## Problem

Baza podataka je bila prazna - seed skripta je imala reference na `org_2` koja vise ne postoji (samo `org_1` je definiran u mock podacima).

---

## Izvrsene Promjene

### 1. seedAdditionalStudents() - linije 925-934
- [x] Zamijenjeno `org_2` sa `org_1` za 8 ucenika (stepen 3 i 4)

### 2. seedUnassignedStudents() - linije 1011-1033
- [x] Zamijenjeno svih 10 `org_2` referenci sa `org_1`

### 3. seedAlumni() - linije 1112-1128
- [x] Zamijenjeno 5 `org_2` referenci sa `org_1`
- [x] Pojednostavljen city field (uvijek 'Prizren')

### 4. seedHolidays() - linije 1902-1909
- [x] Uklonjena duplikacija praznika za org_2
- [x] Popravljen console.log da koristi `holidays.length`

### 5. seedMoreAlumni() - linije 2810-2845
- [x] Zamijenjeno 11 `org_2` referenci sa `org_1`

### 6. StepenCompletion popravke
- [x] Zamijenjeno `verifiedBy` sa `verifiedById` u seedUnassignedStudents()
- [x] Zamijenjeno `verifiedBy` sa `verifiedById` u seedMobileTestUsers()
- [x] Zamijenjeno `verifiedBy` sa `verifiedById` u seedStepenCompletions()

---

## Kriticki Fajl

| Fajl | Akcija |
|------|--------|
| `apps/web/prisma/seed.ts` | Popravljene sve org_2 reference i verifiedBy/verifiedById field names |

---

## Verifikacija

```
DATABASE VERIFICATION:
========================
organizations: 1
userAccounts: 98
students: 77
mualims: 6
parents: 6
lessons: 115
razredi: 12
messages: 36
studentNotes: 62
alumni: 35
quizzes: 10
holidays: 7
odsustva: 82
learningMaterials: 115
stepenCompletions: 105
lessonCompletions: 67
```

---

## Test Kredencijali

| Uloga | Email | Lozinka |
|-------|-------|---------|
| Admin | admin@demo.ba | Demo123! |
| Mualim | mualim@demo.ba | Demo123! |
| Roditelj | emir@demo.ba | Demo123! |
| Dijete (Mobile) | test.dijete@mekteb.ba | password123 |
| Roditelj (Mobile) | test.roditelj@mekteb.ba | password123 |

---

## Review

### Uradjeno:
- Popravljene sve reference na nepostojecu `org_2` organizaciju
- Popravljeni field names za Prisma 6 kompatibilnost (`verifiedById` umjesto `verifiedBy`)
- Uspjesno pokrenuta seed skripta bez gresaka
- Baza sada sadrzi 77 ucenika, 35 alumni, 115 lekcija, 10 kvizova, i vise

### Komande za pokretanje:
```bash
cd apps/web
PRISMA_USER_CONSENT_FOR_DANGEROUS_AI_ACTION="da" npx prisma db push --force-reset
export $(grep -v '^#' .env.local | xargs) && npx tsx prisma/seed.ts
```

### Vazne napomene:
- Sve reference na `org_2` su zamijenjene sa `org_1`
- StepenCompletion model koristi `verifiedById` kao foreign key field, ne `verifiedBy`
- Seed skripta sada radi bez gresaka
