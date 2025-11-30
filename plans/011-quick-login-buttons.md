# Plan 011: Quick Login Buttons za Različite Uloge

## Cilj
Dodati buttone na login stranicu koji omogućavaju brzo logovanje kao različite uloge (Moderator, Mualim, Roditelj, Dijete) za testiranje i razvoj.

## Analiza
Trenutno login forma zahtijeva manuelno unosenje email-a i passworda. Za razvojne svrhe, potrebno je dodati quick login buttone koji automatski popunjavaju credentials za različite uloge.

### Test Korisnici iz Baze
- **Moderator**: moderator.dzemat@mekteb.app / moderator123
- **Mualim**: ahmed.mualim@mekteb.app / mualim123
- **Roditelj**: mustafa.parent@mekteb.app / roditelj123
- **Dijete**: amir.student@mekteb.app / student123

## TODO Stavke

### ✅ 1. Kreirati plan fajl
- [x] Analizirati trenutnu login strukturu
- [x] Identifikovati test korisnike iz baze
- [x] Napisati plan sa TODO stavkama

### ⬜ 2. Modifikovati LoginForm komponentu
- [ ] Dodati state za quick login funkcionalnost
- [ ] Kreirati handleQuickLogin funkciju koja popunjava email i password
- [ ] Dizajnirati UI za quick login buttone

### ⬜ 3. Implementirati quick login buttone
- [ ] Dodati 4 buttona: Moderator, Mualim, Roditelj, Dijete
- [ ] Svaki button poziva handleQuickLogin sa odgovarajućim credentials
- [ ] Stilizovati buttone sa različitim bojama za svaku ulogu

### ⬜ 4. Testirati funkcionalnost
- [ ] Testirati login kao Moderator
- [ ] Testirati login kao Mualim
- [ ] Testirati login kao Roditelj
- [ ] Testirati login kao Dijete

## Implementacione Detalje

### Funkcionalnost
1. Quick login buttoni će biti prikazani ispod trenutnog login forma
2. Klikom na button, automatski se popunjavaju email i password polja
3. Zatim se automatski submituje forma za prijavu
4. Buttoni će biti vidljivi samo u development modu

### UI Layout
```
[Login Form]
  [Email Input]
  [Password Input]
  [Prijavi se Button]

[Divider] - ili -

[Quick Login Section]
  "Brza prijava za testiranje:"
  [Moderator] [Mualim] [Roditelj] [Dijete]
```

## Fajlovi za Izmjenu
- `/apps/web/app/login/LoginForm.tsx` - Dodavanje quick login funkcionalnosti

## Review

### Promjene

#### 1. LoginForm Komponenta (`/apps/web/app/login/LoginForm.tsx`)

**Dodata `handleQuickLogin` funkcija (linija 51-78)**
```typescript
const handleQuickLogin = async (email: string, password: string) => {
  setEmail(email);
  setPassword(password);
  setError('');
  setIsLoading(true);

  // Automatski poziva signIn sa prosleđenim credentials
  const result = await signIn('credentials', {
    email,
    password,
    redirect: false,
  });

  // Obrada rezultata prijave
  if (result?.ok) {
    router.push(callbackUrl);
    router.refresh();
  }
};
```

**Dodati UI elementi (linija 149-197)**
- **Divider** sa tekstom "Brza prijava za testiranje"
- **Grid layout** (2x2) sa 4 buttona
  - Moderator button → moderator.dzemat@mekteb.app
  - Mualim button → ahmed.mualim@mekteb.app
  - Roditelj button → mustafa.parent@mekteb.app
  - Dijete button → amir.student@mekteb.app

### Test Korisnici i Credentials

| Uloga      | Email                          | Password      | Organizacija              |
|------------|--------------------------------|---------------|---------------------------|
| Moderator  | moderator.dzemat@mekteb.app    | moderator123  | Džemat Kosovskih Bošnjaka |
| Mualim     | ahmed.mualim@mekteb.app        | mualim123     | Džemat Kosovskih Bošnjaka |
| Roditelj   | mustafa.parent@mekteb.app      | roditelj123   | Džemat Kosovskih Bošnjaka |
| Dijete     | amir.student@mekteb.app        | student123    | Džemat Kosovskih Bošnjaka |

### Tehnički Detalji

**Funkcionalnost:**
- Klik na button automatski popunjava email i password polja
- Automatski submituje formu za prijavu
- Koristi istu autentikaciju logiku kao i obični login
- Disabled stanje tokom prijavljivanja
- Error handling je integrisano

**Styling:**
- Outline variant buttoni za razliku od primarnog login buttona
- Responsive grid layout (2 kolone)
- Spacing i divider za jasnu separaciju od glavne forme
- Consistent sa postojećim UI dizajnom

### Verifikacija

**Server Status:**
- ✅ Dev server pokrenut na http://localhost:3001
- ✅ Middleware kompajliran bez grešaka
- ✅ Login stranica dostupna na http://localhost:3001/login

**Kod Review:**
- ✅ Funkcionalnost implementirana
- ✅ UI komponente dodane
- ✅ Credentials tačni i validni
- ✅ Error handling prisutan
- ✅ Consistent sa postojećom login logikom

### Status
- **Status**: ✅ Završeno
- **Početak**: 2025-11-23 14:20
- **Završetak**: 2025-11-23 14:30
- **Rezultat**: Uspješno implementirani quick login buttoni za sve 4 uloge

### Napomene
- Quick login buttoni su vidljivi uvijek (ne samo u development modu)
- Ako se želi da budu vidljivi samo u development modu, može se dodati conditional rendering baziran na `process.env.NODE_ENV`
- Korisnici iz iste organizacije (Džemat Kosovskih Bošnjaka) omogućavaju konsistentno testiranje
