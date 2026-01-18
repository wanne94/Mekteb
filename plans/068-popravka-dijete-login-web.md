# Plan 068: Popravka Dijete Login na Webu

## Problem
Kada se korisnik loguje kao "Dijete" (quick login) na web aplikaciji, pojavljuje se poruka "Učenik nije pronađen".

## Uzrok
- Web quick login koristi email `ahmed.dijete@demo.ba` (user_9)
- Seed funkcija `seedStudents()` kreira NOVE korisnike sa emailom `ahmed.kovačević@mekteb.ba`
- Student record ima `userId` koji pokazuje na `ahmed.kovačević@mekteb.ba`, NE na `ahmed.dijete@demo.ba`
- Zato kada se `ahmed.dijete@demo.ba` loguje, nema Student record povezan sa njim

## Rješenje
Izmijeniti seed da za demo studente koristi postojeće demo korisnike iz `packages/shared/src/data/multitenancy/users.ts`.

## TODO

- [x] 1. Dodati mapiranje između demo korisnika i studenata u seed.ts
- [x] 2. Izmijeniti `seedStudents()` da koristi demo korisnike za odgovarajuće studente
- [x] 3. Pokrenuti `npx prisma db seed` da regeneriše podatke
- [x] 4. Testirati web login za dijete

## Review

### Promijenjeni fajlovi
- `apps/web/prisma/seed.ts` - Dodano mapiranje demo korisnika i izmijenjena `seedStudents()` funkcija

### Opis promjena
1. Dodana konstanta `DEMO_USER_TO_STUDENT` koja mapira student ID-ove na demo user ID-ove
2. Funkcija `seedStudents()` sada prvo provjerava da li student ima demo korisnika
3. Ako postoji demo korisnik, koristi ga umjesto kreiranja novog korisnika
4. Upsert operacija ažurira `userId` i `membershipId` za postojeće studente

### Rezultat
- Demo login `ahmed.dijete@demo.ba` sada uspješno pronalazi Student record
- Web aplikacija prikazuje podatke za Ahmeda Kovačevića nakon logina
- Mobile i web koriste iste demo kredencijale za dijete login

## Mapiranje Demo Korisnika → Studenti

| Demo Korisnik | Email | Student |
|---------------|-------|---------|
| user_9 | ahmed.dijete@demo.ba | Ahmed Kovačević (student_5) |
| user_10 | lejla.dijete@demo.ba | Lejla Kovačević (student_1) |
| user_11 | selma.dijete@demo.ba | Selma Hodžić (student_9) |
| user_12 | emir.dijete@demo.ba | Emir Softić (student_6) |
| user_13 | sara.dijete@demo.ba | Sara Softić (student_2) |
| user_14 | nejra.dijete@demo.ba | Nejra Begić (student_10) |
| user_15 | haris.dijete@demo.ba | Haris Begić (student_3) |
| user_16 | lamija.dijete@demo.ba | Lamija Mujić (student_11) |
| user_17 | faruk.dijete@demo.ba | Faruk Mujić (student_7) |
| user_18 | amina.dijete@demo.ba | Amina Čolić (student_4) |
| user_19 | dino.dijete@demo.ba | Dino Hasanović (student_8) |
