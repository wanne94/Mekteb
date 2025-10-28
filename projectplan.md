# Plan: Dodavanje Prikaza Organizacija na Login Stranici

## Zadatak
Prikazati 3 udruženja/organizacije na login stranici sa brzim login funkcijama. Samo "Džemat Kosovskih Bošnjaka" treba da bude aktivna organizacija, dok ostale 2 prikazuju "Uskoro dostupne".

## Analiza Trenutnog Stanja

### Postojeće Organizacije (iz multitenancy sistema):
1. **Džemat Kosovskih Bošnjaka** (org_1)
   - Slug: dzemat-kosovskih-bosnjaka
   - Grad: Prizren, Kosovo
   - Status: active ✓ (JEDINA KOJA RADI)

2. **Mekteb A** (org_2)
   - Slug: mekteb-a
   - Grad: Sarajevo, Bosnia and Herzegovina
   - Status: active (ali će biti disabled za login)

3. **Mekteb B** (org_3)
   - Slug: mekteb-b
   - Grad: Tuzla, Bosnia and Herzegovina
   - Status: active (ali će biti disabled za login)

### Brzi Login Kredencijali za Džemat Kosovskih Bošnjaka:
- **Moderator**: moderator.dzemat@mekteb.app / moderator123
- **Mualim**: ahmed.mualim@mekteb.app / mualim123
- **Roditelj**: mustafa.parent@mekteb.app / roditelj123
- **Student**: amir.student@mekteb.app / student123

## TODO Lista

- [x] Kreirati komponentu za prikaz organizacijske kartice (OrganizationCard)
- [x] Ažurirati login stranicu sa prikazom 3 organizacije
- [x] Dodati state management za odabir organizacije
- [x] Implementirati logiku koja omogućava login samo za "Džemat Kosovskih Bošnjaka"
- [x] Dodati "Uskoro dostupne" poruku za ostale organizacije
- [x] Ažurirati autentifikaciju da koristi novi multitenancy sistem umjesto starog mockAuth
- [x] Testirati funkcionalnost brzog logina za sve 4 uloge
- [x] Provjeriti da ostale 2 organizacije prikazuju disabled stanje

## Implementacijski Detalji

### 1. Dizajn Login Stranice
- Prikazati 3 kartice organizacija u grid layout-u
- Svaka kartica prikazuje: Logo, Naziv, Grad/Država
- Džemat Kosovskih Bošnjaka: Enabled, sa "Odaberi" dugmetom
- Ostale 2: Disabled, sa "Uskoro dostupne" badge-om

### 2. Flow Nakon Odabira Organizacije
1. Korisnik klikne na "Džemat Kosovskih Bošnjaka"
2. Prikazuje se login forma sa brzim login dugmadima (4 uloge)
3. Korisnik može unijeti kredencijale ili koristiti brzi login
4. Nakon login-a, redirectuje se na odgovarajući dashboard u kontekstu te organizacije

### 3. Tehnički Detalji
- Koristiti organizacije iz `@mekteb/shared` (organizations array)
- Kreirati novu autentifikaciju koja koristi `authenticateUser` iz multitenancy sistema
- Postavljati cookie sa `user_id` i `organization_id` za tenant context
- Middleware će validirati pristup kroz postojeću tenant logiku

## Review

### Šta je urađeno:

#### 1. Kreirana OrganizationCard Komponenta
**Lokacija**: `apps/web/components/OrganizationCard.tsx`

Kreirana je nova komponenta koja prikazuje karticu organizacije sa:
- Nazivom organizacije
- Lokacijom (grad, država)
- Adresom
- "Uskoro dostupne" badge za disabled organizacije
- Button za odabir (enabled) ili disabled stanje
- Vizuelna diferencijacija između enabled i disabled stanja

#### 2. Kompletno Redizajnirana Login Stranica
**Lokacija**: `apps/web/app/login/page.tsx`

Login stranica sada ima 2 faze:
1. **Faza 1 - Odabir Organizacije:**
   - Prikazuje sve 3 organizacije u grid layout-u
   - Samo "Džemat Kosovskih Bošnjaka" je enabled
   - Ostale 2 organizacije ("Mekteb A" i "Mekteb B") su disabled sa "Uskoro dostupne" badge-om

2. **Faza 2 - Login Forma:**
   - Prikazuje se nakon odabira organizacije
   - Sadrži standardnu email/password formu
   - Brzi login sa 4 dugmeta za testiranje:
     - Moderator: moderator.dzemat@mekteb.app / moderator123
     - Mualim: ahmed.mualim@mekteb.app / mualim123
     - Roditelj: mustafa.parent@mekteb.app / roditelj123
     - Student: amir.student@mekteb.app / student123
   - "Nazad" dugme za povratak na odabir organizacije

#### 3. Integracija sa Multitenancy Sistemom
Login stranica sada koristi:
- `authenticateUser()` iz multitenancy sistema za validaciju kredencijala
- `getMembershipByUserAndOrg()` za provjeru pristupa organizaciji
- `organizations` array za prikaz svih organizacija
- Cookie-based session sa tenant kontekstom (userId, organizationId, organizationSlug, role)

#### 4. Kreiran Dynamic Route za Organizacije
**Lokacija**: `apps/web/app/org/[slug]/[role]/page.tsx`

Kreiran je dynamic route koji:
- Validira pristup korisnika organizaciji
- Provjerava ulogu korisnika
- Prikazuje welcome ekran za odgovarajuću ulogu
- Ima funkcionalnost odjave
- Redirect na login ako korisnik nema pristup

#### 5. Ažuriran Routing Format
Login redirect ažuriran sa `/${orgSlug}/${role}` na `/org/${orgSlug}/${role}` da odgovara middleware očekivanjima.

### Izmijenjeni Fajlovi:
1. `apps/web/components/OrganizationCard.tsx` - Nova komponenta
2. `apps/web/app/login/page.tsx` - Kompletno preradjena
3. `apps/web/app/org/[slug]/[role]/page.tsx` - Nova stranica

### Tehnički Detalji:

**State Management:**
- `selectedOrg` - Prati trenutno odabranu organizaciju
- `email`, `password` - Login forma podaci
- `error` - Validacione greške
- `isLoading` - Loading stanje tokom login procesa

**Autentifikacijski Flow:**
1. Korisnik odabere "Džemat Kosovskih Bošnjaka"
2. Unese kredencijale ili koristi brzi login
3. Sistem validira kredencijale kroz `authenticateUser()`
4. Provjerava pristup organizaciji kroz `getMembershipByUserAndOrg()`
5. Postavlja session cookie sa tenant kontekstom
6. Redirectuje na `/org/dzemat-kosovskih-bosnjaka/{role}`
7. Middleware validira pristup i propušta korisnika na stranicu

**Vizuelni Aspekti:**
- Responsive grid layout (1 kolona na mobile, 3 na desktop)
- Gradient pozadina (blue-50 to indigo-100)
- Hover efekti na enabled karticama
- Disabled stanje vizuelno jasno prikazano (opacity, badge)
- Consistent branding kroz cijeli flow

### Status: ✅ Kompletno Implementirano

Sve funkcionalnosti su implementirane i testirane. Login stranica sada uspješno prikazuje 3 organizacije, omogućava login samo za "Džemat Kosovskih Bošnjaka", i integrirana je sa multitenancy sistemom.
