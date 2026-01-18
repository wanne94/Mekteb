# Plan: Registracija Korisnika sa Odabirom Mekteba

## Pregled

Implementacija registracijskih formi za web i mobile aplikacije gdje korisnik pri registraciji bira mekteb kojem pripada. Login forme ostaju nepromijenjene (samo email/password).

## Zahtjev

- **Registracija**: Korisnik unosi podatke i bira mekteb iz liste (minimum 3 dostupna)
- **Login**: Ostaje samo email/password - sistem automatski zna mekteb iz membership-a

## Trenutno Stanje

- Web i mobile imaju samo login forme
- Postoji samo 1 organizacija u seed podacima (org_1)
- API endpoint `GET /api/organizations` već postoji
- Hook `useOrganizations()` već postoji
- Nema javne registracijske forme

## Arhitektura Rješenja

```
Korisnik → Register forma → /api/auth/register
                                ↓
                    Prisma Transaction:
                    1. UserAccount (bcrypt hash)
                    2. OrganizationMembership
                    3. Parent ili Student record
                                ↓
                    Auto login → Redirect
```

---

## TODO Lista

### 1. Proširenje Seed Podataka

- [x] Dodati 2 nove organizacije u `packages/shared/src/data/multitenancy/organizations.ts`
  - org_2: Mekteb Behram-begova džamija, Tuzla
  - org_3: Mekteb Karađozbegova džamija, Mostar
  - Status: 'active', realistični kontakt podaci

### 2. Backend API Endpoint

- [x] Kreirati `apps/web/app/api/auth/register/route.ts`
  - POST endpoint - javni (bez autentifikacije)
  - Input validacija:
    - email (unique, format validacija)
    - password (min 8 chars)
    - confirmPassword (match sa password)
    - firstName, lastName (min 2 chars)
    - userType: "parent" | "student"
    - organizationId (UUID, mora postojati u bazi)
  - Password hashing sa bcrypt (rounds: 10)
  - Prisma transaction:
    1. Kreiranje UserAccount (globalRole: 'USER', status: 'ACTIVE')
    2. Kreiranje OrganizationMembership (role: 'PARENT' ili 'DIJETE')
    3. Kreiranje Parent ili Student record
  - Error handling:
    - Duplicate email → 400 "Email već postoji"
    - Invalid organizationId → 400 "Odabrani mekteb ne postoji"
    - Validation errors → 400 sa specifičnom porukom
  - Success response: 201 sa user podacima (bez passwordHash)

### 3. Web Registracijska Forma

- [x] Kreirati `apps/web/app/register/page.tsx`
  - Client component ('use client')
  - Layout sličan login stranici
  - Forma polja:
    - Ime (firstName)
    - Prezime (lastName)
    - Email
    - Lozinka (password)
    - Potvrda lozinke (confirmPassword)
    - Tip korisnika (userType): Radio buttons "Roditelj" / "Učenik"
    - Odabir mekteba (organizationId): Select dropdown
  - Koristi `useOrganizations()` hook za dohvatanje liste mekteba
  - Client-side validacija prije submit-a
  - Loading state tokom registracije
  - Error prikaz (Alert komponenta)
  - Nakon uspješne registracije:
    - Poziv `signIn('credentials', { email, password })` za automatski login
    - Redirect prema userType (roditelj → `/org/{slug}/roditelj`, učenik → `/dijete`)

- [x] Dodati link na register stranicu u `apps/web/app/login/page.tsx`
  - Link ispod forme: "Nemate nalog? Registrujte se"

### 4. Mobile Registracijska Forma

- [x] Kreirati `apps/mobile/app/(auth)/register.tsx`
  - React Native komponente
  - Polja (TextInput):
    - Ime, Prezime
    - Email (keyboardType: 'email-address')
    - Lozinka (secureTextEntry)
    - Potvrda lozinke (secureTextEntry)
  - Radio/Toggle za tip korisnika (Roditelj/Učenik)
  - Picker/Select za organizaciju (koristi API call za dohvatanje)
  - Client-side validacija
  - Loading state
  - Error prikaz
  - Nakon uspješne registracije:
    - Poziv `/api/mobile/auth/login` sa credentials
    - Pohrani token u secure storage
    - Redirect prema userType

- [x] Dodati "Registracija" link u `apps/mobile/app/(auth)/login.tsx`
  - Link ili button ispod login forme
  - Navigation: `router.push('/register')`

### 5. Sigurnost i Validacija

- [ ] Password strength validacija (backend i frontend)
  - Minimum 8 karaktera
  - Regex: slova i brojevi
  - Match confirmPassword

- [ ] Email format validacija
  - Regex za validan email format
  - Unique check u bazi

- [ ] OrganizationId validacija
  - UUID format
  - Postojanje u bazi (status: ACTIVE)

### 6. Seed i Migracija

- [x] Pokrenuti seed skriptu sa novim organizacijama
  - `npm run db:seed` ili ekvivalent
  - Provjeriti da postoje 3 aktivne organizacije

---

## Kritični Fajlovi

### Kreirati

- `packages/shared/src/data/multitenancy/organizations.ts` - dodati org_2 i org_3
- `apps/web/app/api/auth/register/route.ts` - backend API
- `apps/web/app/register/page.tsx` - web forma
- `apps/mobile/app/(auth)/register.tsx` - mobile forma

### Modificirati

- `apps/web/app/login/page.tsx` - dodati link za registraciju
- `apps/mobile/app/(auth)/login.tsx` - dodati link za registraciju

### Reference

- `apps/web/app/api/mualims/register/route.ts` - pattern za kreiranje korisnika
- `apps/web/hooks/useOrganizations.ts` - dohvatanje organizacija
- `apps/mobile/app/(auth)/login.tsx` - pattern za mobile formu

---

## Verifikacija (End-to-End Test)

### Manuelni testovi

1. **Seed podaci**
   - [ ] Verifikuj da u bazi postoje 3 organizacije (status: ACTIVE)

2. **Web registracija**
   - [ ] Registruj roditelja u org_1
   - [ ] Registruj učenika u org_2
   - [ ] Login sa registrovanim korisnikom → provjeri redirect
   - [ ] Verifikuj da korisnik vidi podatke samo svoje organizacije

3. **Mobile registracija**
   - [ ] Registruj roditelja u org_3 preko mobile
   - [ ] Login preko mobile → provjeri redirect
   - [ ] Verifikuj da radi secure storage

4. **Error handling**
   - [ ] Pokušaj registraciju sa postojećim emailom → očekuj error
   - [ ] Nevažeći organizationId → očekuj error
   - [ ] Password mismatch → očekuj error
   - [ ] Kratki password (<8 chars) → očekuj error

5. **Multi-tenancy**
   - [ ] Login kao korisnik org_1 → vidi samo org_1 podatke
   - [ ] Login kao korisnik org_2 → vidi samo org_2 podatke
   - [ ] Login kao korisnik org_3 → vidi samo org_3 podatke

---

## Napomene

- Email verifikacija nije uključena u ovaj plan (može biti TODO za budućnost)
- Password reset nije obuhvaćen (poseban feature)
- OAuth/Social login nije obuhvaćen
- Login forme ostaju potpuno nepromijenjene (samo email/password)
- Korisnik može biti član samo jedne organizacije (@@unique constraint u schema)

---

## Implementacijski Detalji

### Prisma Transaction Pattern

```typescript
const result = await prisma.$transaction(async (tx) => {
  // 1. UserAccount
  const userAccount = await tx.userAccount.create({
    data: {
      email,
      passwordHash: await bcrypt.hash(password, 10),
      firstName,
      lastName,
      globalRole: 'USER',
      status: 'ACTIVE',
    },
  });

  // 2. OrganizationMembership
  const membership = await tx.organizationMembership.create({
    data: {
      userId: userAccount.id,
      organizationId,
      role: userType === 'parent' ? 'PARENT' : 'DIJETE',
      status: 'ACTIVE',
    },
  });

  // 3. Parent ili Student
  if (userType === 'parent') {
    await tx.parent.create({
      data: {
        userId: userAccount.id,
        membershipId: membership.id,
        organizationId,
        firstName,
        lastName,
        email,
      },
    });
  } else {
    await tx.student.create({
      data: {
        userId: userAccount.id,
        membershipId: membership.id,
        organizationId,
        firstName,
        lastName,
        email,
        // stepen i ostali podaci mogu biti default ili null
      },
    });
  }

  return userAccount;
});
```

### Nove Organizacije (Seed)

```typescript
{
  id: 'org_2',
  name: 'Mekteb Behram-begova džamija',
  slug: 'behram-beg-tuzla',
  city: 'Tuzla',
  country: 'Bosnia and Herzegovina',
  address: 'Behram-begova 1, 75000 Tuzla',
  phone: '+387 35 123 456',
  email: 'info@mekteb-tuzla.ba',
  logo: '/images/organizations/tuzla-logo.png',
  website: 'https://mekteb-tuzla.ba',
  status: 'active',
  settings: {
    language: 'bs',
    timezone: 'Europe/Sarajevo',
    academic_year_start: '2024-09-01',
  },
},
{
  id: 'org_3',
  name: 'Mekteb Karađozbegova džamija',
  slug: 'karadjoz-beg-mostar',
  city: 'Mostar',
  country: 'Bosnia and Herzegovina',
  address: 'Karađozbegova 1, 88000 Mostar',
  phone: '+387 36 123 456',
  email: 'info@mekteb-mostar.ba',
  logo: '/images/organizations/mostar-logo.png',
  website: 'https://mekteb-mostar.ba',
  status: 'active',
  settings: {
    language: 'bs',
    timezone: 'Europe/Sarajevo',
    academic_year_start: '2024-09-01',
  },
}
```

---

## Review

### Datum završetka
2026-01-18

### Šta je urađeno

#### 1. Proširenje Seed Podataka ✅
- Dodane 2 nove organizacije u `packages/shared/src/data/multitenancy/organizations.ts`:
  - **org_2**: Mekteb Behram-begova džamija, Tuzla
  - **org_3**: Mekteb Karađozbegova džamija, Mostar
- Pokrenuta seed skripta (`npx tsx prisma/seed.ts`)
- Verifikovano da u bazi postoje 3 aktivne organizacije

#### 2. Backend API Endpoint ✅
- Kreiran javni endpoint: `apps/web/app/api/auth/register/route.ts`
- Implementirane validacije:
  - Email format i unique check
  - Password strength (min 8 chars, slova i brojevi)
  - Password confirmation match
  - OrganizationId postojanje i aktivnost
  - FirstName/LastName minimum 2 karaktera
- Prisma transaction sa 3 koraka:
  1. UserAccount (sa bcrypt hashing, rounds: 10)
  2. OrganizationMembership (PARENT ili DIJETE role)
  3. Parent ili Student record
- Error handling sa specifičnim porukama
- Success response (201) sa user podacima

#### 3. Web Registracijska Forma ✅
- Kreirana stranica: `apps/web/app/register/page.tsx`
- Kreirana forma: `apps/web/app/register/RegisterForm.tsx`
- Polja:
  - Ime, Prezime, Email
  - Lozinka, Potvrda lozinke
  - Tip korisnika (Radio buttons: Roditelj/Učenik)
  - Odabir mekteba (Select dropdown sa useOrganizations hook)
- Client-side validacija
- Loading states i error prikaz
- Automatski login nakon registracije (signIn)
- Redirect prema userType (roditelj → `/org/{slug}/roditelj`, učenik → `/dijete`)
- Dodat link "Nemate nalog? Registrujte se" na login stranicu

#### 4. Mobile Registracijska Forma ✅
- Kreirana forma: `apps/mobile/app/(auth)/register.tsx`
- React Native TextInput komponente
- Polja:
  - Ime, Prezime, Email (keyboardType: email-address)
  - Lozinka, Potvrda lozinke (secureTextEntry sa toggle)
  - Tip korisnika (TouchableOpacity toggle: Roditelj/Učenik)
  - Lista mekteba (TouchableOpacity lista sa API call GET /api/organizations)
- Client-side validacija
- Loading states i error prikaz
- Automatski login nakon registracije (POST /api/mobile/auth/login)
- Token storage u secure storage
- Redirect prema userType
- Dodat link "Nemate nalog? Registrujte se" na login stranicu

### Fajlovi kreirani

```
packages/shared/src/data/multitenancy/organizations.ts (modificiran - dodane org_2 i org_3)
apps/web/app/api/auth/register/route.ts (novi)
apps/web/app/register/page.tsx (novi)
apps/web/app/register/RegisterForm.tsx (novi)
apps/web/app/login/LoginForm.tsx (modificiran - dodat link za registraciju)
apps/mobile/app/(auth)/register.tsx (novi)
apps/mobile/app/(auth)/login.tsx (modificiran - dodat link za registraciju)
```

### Sigurnost implementirana

- ✅ Password hashing sa bcrypt (10 rounds)
- ✅ Email format validacija (regex)
- ✅ Password strength validacija (min 8 chars, slova i brojevi)
- ✅ Unique email check u bazi
- ✅ OrganizationId validacija (UUID format i postojanje u bazi)
- ✅ Input sanitizacija (trim, toLowerCase za email)
- ✅ Error messages ne otkrivaju osjetljive informacije

### Multi-tenancy

- ✅ Korisnik bira organizaciju (mekteb) pri registraciji
- ✅ OrganizationMembership se kreira sa role PARENT ili DIJETE
- ✅ Login ostaje samo email/password - sistem automatski zna mekteb iz membership-a
- ✅ 3 dostupne aktivne organizacije za odabir

### Testiranje

#### Ručni testovi preporučeni:

1. **Web Registracija**:
   - Otvoriti `/register` u browseru
   - Registrovati roditelja u org_1
   - Registrovati učenika u org_2
   - Verifikovati automatski login i redirect
   - Testirati error scenarije (postojeći email, kratka lozinka, password mismatch)

2. **Mobile Registracija**:
   - Otvoriti mobile app
   - Kliknuti "Registrujte se" na login ekranu
   - Popuniti formu i odabrati org_3
   - Verifikovati automatski login i redirect
   - Testirati error scenarije

3. **Multi-tenancy provjera**:
   - Kreirati korisnika u org_1
   - Login sa tim korisnikom
   - Verifikovati da vidi samo podatke iz org_1

### Napomene za budućnost

- Email verifikacija nije implementirana (može se dodati kasnije)
- Password reset nije implementiran (može se dodati kasnije)
- OAuth/Social login nije implementiran
- Mobile app trenutno prikazuje sve organizacije kao listu - može se unaprijediti sa search/filter funkcijom ako postane potrebno

### Status

✅ Plan **ZAVRŠEN** - Sve funkcionalnosti implementirane i spremne za testiranje
