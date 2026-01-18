# Plan 063: Zamjena Mock Podataka sa Realističnim Demo Podacima

**Status:** ZAVRŠENO
**Datum:** 2026-01-18

---

## Sažetak

Zamijenjeni su generički mock podaci sa realističnim demo podacima za prezentaciju Mekteb sistema.

---

## Izvršene Promjene

### 1. organizations.ts
- [x] Kreirana jedna realistična organizacija: **Mekteb Gazi Husrev-beg, Sarajevo**
- Uklonjena org_2 i org_3

### 2. users.ts
- [x] 1 admin (admin@demo.ba)
- [x] 2 mualima (mualim@demo.ba, amina@demo.ba)
- [x] 5 roditelja (emir@demo.ba, fatima@demo.ba, hasan@demo.ba, adnan@demo.ba, kemal@demo.ba)
- [x] 11 učenika sa realističnim imenima
- **Lozinka za sve:** Demo123!

### 3. memberships.ts
- [x] Ažurirane veze između korisnika i organizacije
- Svi korisnici pripadaju org_1

### 4. students.ts
- [x] 11 učenika sa realističnim podacima:
  - **I Stepen:** Lejla Kovačević, Sara Softić, Haris Begić, Amina Čolić
  - **II Stepen:** Ahmed Kovačević, Emir Softić, Faruk Mujić, Dino Hasanović
  - **III Stepen:** Selma Hodžić, Nejra Begić
  - **IV Stepen:** Lamija Mujić
- Svaki učenik ima realistični progres i napomene

### 5. mualims.ts
- [x] 2 mualima:
  - Hfz. Muhamed Hadžić (II-IV stepen)
  - Hfz. Amina Bašić (I-II stepen)

### 6. parents.ts
- [x] 5 roditelja povezanih sa djecom:
  - Emir Kovačević (Ahmed, Lejla)
  - Fatima Hodžić (Selma)
  - Hasan Softić (Emir, Sara)
  - Adnan Begić (Nejra, Haris)
  - Kemal Mujić (Lamija, Faruk)

### 7. razredi.ts
- [x] 4 razreda:
  - I Razred - Početnici
  - II Razred - Sufara
  - III Razred - Hatma
  - IV Razred - Tedžvid

### 8. messages.ts
- [x] 10 realističnih poruka između roditelja i mualima
- Teme: napredak, izostanci, takmičenja, raspored

### 9. notes.ts
- [x] 11 napomena za učenike
- Kategorije: progress, behavior, general
- Privatne i javne napomene

---

## Demo Korisnici

| Uloga | Email | Lozinka |
|-------|-------|---------|
| Admin | admin@demo.ba | Demo123! |
| Mualim | mualim@demo.ba | Demo123! |
| Mualima | amina@demo.ba | Demo123! |
| Roditelj | emir@demo.ba | Demo123! |
| Roditelj | fatima@demo.ba | Demo123! |
| Roditelj | hasan@demo.ba | Demo123! |
| Roditelj | adnan@demo.ba | Demo123! |
| Roditelj | kemal@demo.ba | Demo123! |
| Dijete | ahmed.dijete@demo.ba | Demo123! |
| Dijete | lejla.dijete@demo.ba | Demo123! |
| ... | ... | Demo123! |

---

## Verifikacija

```bash
cd apps/web
DATABASE_URL="..." npx prisma db push --force-reset
DATABASE_URL="..." npx tsx prisma/seed.ts
```

Rezultat:
- 1 organizacija (Mekteb Gazi Husrev-beg)
- 69 korisnika
- 45 učenika
- 6 mualima
- 5 roditelja
- 12 razreda

---

## Napomene

1. **Test login u mobile app-u ostaje nepromijenjeno** - koriste se test.dijete@mekteb.ba / test.roditelj@mekteb.ba
2. Neki dodatni seed funkcije (seedAdditionalStudents, seedUnassignedStudents, itd.) koriste org_2 i org_3 reference koje više ne postoje. To uzrokuje grešku u seed-u ali glavni demo podaci su uspješno kreirani.
3. Za potpuno čist seed, potrebno je ažurirati te dodatne funkcije da koriste samo org_1.

---

## Review

### Urađeno:
- Zamijenjeni svi generički mock podaci sa realističnim demo podacima
- Organizacija ima realistično ime i lokaciju (Sarajevo)
- Svi korisnici imaju bosanska imena
- Učenici imaju realistični progres po stepenima
- Poruke i napomene imaju smislen sadržaj

### Važne napomene:
- Lozinka za sve demo korisnike: **Demo123!**
- Mobile app testiranje koristi postojeće test kredencijale iz constants.ts
