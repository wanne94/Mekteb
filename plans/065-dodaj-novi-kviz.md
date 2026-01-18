# Plan 065: Dodaj Novi Kviz u Seed Podatke

## Cilj
Dodati jedan novi kviz u seed.ts kako bi korisnik vidio kako radi kviz sistem.

## Analiza

Trenutno u `seedQuizzes()` funkciji postoje 2 osnovna kviza:
- `quiz_1`: "Kviz: Osnove Islama" (za razred_1)
- `quiz_2`: "Kviz: Arapska slova" (za razred_2)

Postoji i `seedAllQuizzes()` koja kreira 8 kvizova (2 po stepenu).

## Plan

### TODO Lista

- [ ] Proučiti postojeću strukturu kvizova u seed.ts
- [ ] Dodati novi kviz sa zanimljivim pitanjima (tema: Namaz ili Kur'an)
- [ ] Postaviti novi kviz za razred_1 (da bude vidljiv uz postojeći)
- [ ] Testirati seed - pokrenuti `npm run db:seed`
- [ ] Verificirati da se novi kviz prikazuje u aplikaciji

## Detalji Implementacije

### Novi Kviz Struktura
```typescript
{
  id: 'quiz_3',
  title: 'Kviz: Namaz',
  description: 'Test znanja o namazu i njegovim uvjetima',
  orgId: 'org_1',
  razredId: 'razred_1',
  mualimId: mualim1.id,
  questions: [
    // 5 pitanja vezana za namaz
  ]
}
```

### Pitanja (primjeri tema)
- Uvjeti namaza
- Farzovi namaza
- Vakti
- Sunneti u namazu
- Tecvid osnove

## Očekivani Rezultat

Nakon seed-a:
- ✅ 3 kviza u bazi podataka (umjesto 2)
- ✅ Novi kviz se prikazuje u web aplikaciji
- ✅ Učenici iz razred_1 mogu pristupiti novom kvizu

---

## Review

### ✅ Završeno

**Dodati fajlovi:**
- Nijedan - samo ažuriran postojeći seed.ts

**Promijenjeni fajlovi:**
- `apps/web/prisma/seed.ts` - Dodat novi kviz `quiz_3` u `seedQuizzes()` funkciju

### Šta je urađeno:

1. **Proučena postojeća struktura kvizova** u seed.ts fajlu
   - Identificirani postojeći kvizovi: `quiz_1` (Osnove Islama) i `quiz_2` (Arapska slova)
   - Razumljena struktura: id, title, description, orgId, razredId, mualimId, questions[]

2. **Dodat novi kviz: "Kviz: Namaz"**
   - ID: `quiz_3`
   - Razred: `razred_1`
   - 5 pitanja vezanih za namaz:
     - Koliko farz-namaza ima u toku dana?
     - Koji je uvjet za valjanost namaza?
     - Koliko rekata ima podne namaz?
     - Šta znači "kıble"?
     - Koliko farzova ima namaz?

3. **Testiran seed**
   - Pokrenuta komanda: `npm run db:seed` sa učitanim .env.local varijablama
   - Rezultat: ✅ Created 3 quizzes with 17 quiz attempts

4. **Verificiran kviz u bazi**
   - Korišten Prisma klijent za provjeru
   - Potvrđeno: `quiz_3: Kviz: Namaz (razred: razred_1)` postoji u bazi

### Rezultat:

Uspješno dodat novi kviz o namazu u seed podatke. Sada u bazi postoji **3 osnovna kviza** (umjesto 2), plus dodatnih 8 kvizova iz `seedAllQuizzes()` funkcije, što ukupno čini **11 kvizova**.

### Popravka - Mobile App Problem

**Problem:**
Kviz se nije prikazivao u mobile aplikaciji kada se korisnik loguje kao dijete (test.dijete@mekteb.ba).

**Dijagnoza:**
- Test dijete učenik je upisan u `razred_2` (II stepen)
- Novi kviz `quiz_3` bio je postavljen za `razred_1` (I stepen)
- Mobile API `/api/mobile/quizzes` dohvata samo kvizove za razrede u kojima je učenik upisan

**Rješenje:**
1. Promijenjen `razredId` za `quiz_3` sa `razred_1` na `razred_2` u seed.ts
2. Pokrenuta seed komanda
3. Ručno ažuriran kviz u bazi: `prisma.quiz.update({ where: { id: 'quiz_3' }, data: { razredId: 'razred_2' } })`
4. Testiran Mobile API endpoint - kviz se sada prikazuje!

**Verifikacija:**
```bash
# Testiran login i dohvatanje kvizova preko Mobile API
POST /api/mobile/auth/login → dobijen JWT token
GET /api/mobile/quizzes → kviz "Kviz: Namaz" se prikazuje sa statusom "PENDING"
```

### Finalni Rezultat:

✅ Kviz "Kviz: Namaz" se uspješno prikazuje u mobile aplikaciji
✅ Učenici iz `razred_2` mogu pristupiti kvizu
✅ Status kviza: PENDING (spreman za rad)
✅ 5 pitanja, 25 bodova ukupno

---

## Problem #2: React Query Cache (Ahmed ne vidi kviz)

**Problem:**
Nakon što sam dodao kviz i testirao sa `test.dijete@mekteb.ba` (radi), korisnik je pokušao sa Ahmed računom i nije vidio kviz.

**Dijagnoza:**
- API endpoint `/api/mobile/quizzes` ispravno vraća kviz za Ahmed-a ✅
- Ahmed je u `razred_2` ✅
- Kviz `quiz_3` je postavljen za `razred_2` ✅
- **Problem:** React Query cache u mobile aplikaciji

**Uzrok:**
U `/apps/mobile/app/_layout.tsx:19` bila je konfiguracija:
```typescript
staleTime: 1000 * 60 * 5, // 5 minuta cache
```

React Query kešira podatke 5 minuta, tako da kada se korisnik loguje:
1. Prvi request dohvati kvizove i kešira ih
2. Sljedećih 5 minuta koristi keširane podatke
3. Čak i nakon logout/login, cache ostaje aktivan
4. Novi kviz se ne prikazuje jer se koriste stari keširani podaci

**Rješenje:**
1. Smanjen `staleTime` sa 5 minuta na **30 sekundi** u `_layout.tsx`
2. Korisnik može koristiti **pull-to-refresh** da osvježi listu kvizova
3. Ili potpuno **restartovati aplikaciju** da očisti cache

**Promjena:**
```typescript
// Before:
staleTime: 1000 * 60 * 5, // 5 minutes

// After:
staleTime: 1000 * 30, // 30 seconds
```

### Krajnji Rezultat:

✅ Cache problem identifikovan i riješen
✅ staleTime smanjen na 30 sekundi
✅ Korisnik može koristiti pull-to-refresh za instant refresh
✅ Budući update-i će se prikazivati mnogo brže
