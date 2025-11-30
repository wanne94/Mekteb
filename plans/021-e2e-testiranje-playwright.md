# Plan: E2E Testiranje Aplikacije sa Playwright

## Cilj
Implementirati sveobuhvatne E2E (end-to-end) testove za aplikaciju Mekteb koji automatski testiraju sve funkcionalnosti za sve korisničke uloge.

---

## TODO Lista

### Faza 1: Setup Playwright
- [x] 1.1 Instalirati Playwright u apps/web
- [x] 1.2 Konfigurirati playwright.config.ts
- [x] 1.3 Kreirati auth helper za login u testovima

### Faza 2: E2E Testovi za MODERATOR
- [x] 2.1 Test: Login kao moderator
- [x] 2.2 Test: Pregled početne stranice dashboarda
- [x] 2.3 Test: Lista svih učenika
- [x] 2.4 Test: Dodavanje novog učenika
- [x] 2.5 Test: Upravljanje razredima (lista, detalji)
- [x] 2.6 Test: Pregled mualima
- [x] 2.7 Test: Pregled roditelja
- [x] 2.8 Test: Pregled stepena

### Faza 3: E2E Testovi za MUALIM
- [x] 3.1 Test: Login kao mualim
- [x] 3.2 Test: Pregled početne stranice dashboarda
- [x] 3.3 Test: Lista svojih razreda
- [x] 3.4 Test: Pregled detalja razreda
- [x] 3.5 Test: Dodavanje učenika u razred
- [x] 3.6 Test: Pregled učenika u razredu
- [x] 3.7 Test: Pregled predmeta u razredu
- [x] 3.8 Test: Pregled napretka učenika
- [x] 3.9 Test: Pregled stepena

### Faza 4: E2E Testovi za RODITELJ
- [x] 4.1 Test: Login kao roditelj
- [x] 4.2 Test: Pregled početne stranice dashboarda
- [x] 4.3 Test: Lista svoje djece
- [x] 4.4 Test: Pregled profila djeteta
- [x] 4.5 Test: Pregled napretka djeteta
- [x] 4.6 Test: Prijava odsustva djeteta

### Faza 5: E2E Testovi za DIJETE
- [x] 5.1 Test: Login kao dijete/učenik
- [x] 5.2 Test: Pregled početne stranice dashboarda
- [x] 5.3 Test: Pregled svog napretka
- [x] 5.4 Test: Pregled dostignuća (badges)
- [x] 5.5 Test: Pregled informacija o nastavniku

### Faza 6: Finalizacija
- [x] 6.1 Dodati npm skripte za pokretanje testova
- [x] 6.2 Dodati playwright foldere u .gitignore

---

## Testni Korisnici

| Uloga | Email | Lozinka | Organizacija Slug |
|-------|-------|---------|-------------------|
| Moderator | moderator.dzemat@mekteb.app | moderator123 | dzemat-kosovskih-bosnjaka |
| Mualim | ahmed.mualim@mekteb.app | mualim123 | dzemat-kosovskih-bosnjaka |
| Roditelj | mustafa.parent@mekteb.app | roditelj123 | dzemat-kosovskih-bosnjaka |
| Dijete | amir.student@mekteb.app | student123 | dzemat-kosovskih-bosnjaka |

---

## Struktura Test Fajlova

```
apps/web/
├── e2e/
│   ├── auth.setup.ts          # Setup za autentifikaciju
│   ├── fixtures/
│   │   └── test-users.ts      # Testni korisnici
│   ├── helpers/
│   │   └── auth.helper.ts     # Helper za login
│   ├── moderator/
│   │   └── dashboard.spec.ts  # 9 testova
│   ├── mualim/
│   │   └── dashboard.spec.ts  # 10 testova
│   ├── roditelj/
│   │   └── dashboard.spec.ts  # 7 testova
│   └── dijete/
│       └── dashboard.spec.ts  # 6 testova
├── playwright/
│   └── .auth/                 # Auth storage (gitignored)
└── playwright.config.ts
```

---

## Kako Pokrenuti Testove

```bash
# Iz apps/web foldera:
cd apps/web

# Pokreni sve testove
npm run test:e2e

# Pokreni testove sa vizualnim UI-em
npm run test:e2e:ui

# Pokreni testove sa vidljivim browserom
npm run test:e2e:headed

# Pokreni samo testove za specifičnu ulogu
npm run test:e2e:moderator
npm run test:e2e:mualim
npm run test:e2e:roditelj
npm run test:e2e:dijete

# Pogledaj HTML izvještaj nakon testova
npm run test:e2e:report
```

**NAPOMENA:** Prije pokretanja testova, potrebno je:
1. Pokrenuti bazu podataka
2. Seedovati testne podatke: `npm run db:seed`

---

## Review

### Napravljene promjene:

1. **Instaliran Playwright** - `@playwright/test` dodan u devDependencies
2. **Kreiran playwright.config.ts** - Konfiguracija sa webServer opcijom koja automatski pokreće dev server
3. **Kreirana struktura e2e foldera:**
   - `fixtures/test-users.ts` - Svi testni korisnici na jednom mjestu
   - `helpers/auth.helper.ts` - Helper funkcije za login, navigaciju, čekanje
   - `auth.setup.ts` - Setup projekt za čuvanje auth stanja

4. **Kreirani testovi za sve uloge:**
   - **Moderator** (9 testova): dashboard, učenici, razredi, mualimi, roditelji, stepen
   - **Mualim** (10 testova): dashboard, razredi, učenici, predmeti, stepen
   - **Roditelj** (7 testova): dashboard, djeca, profil, napredak, odsustvo
   - **Dijete** (6 testova): dashboard, napredak, badges, nastavnik

5. **Dodane npm skripte** u package.json za pokretanje testova
6. **Ažuriran .gitignore** sa Playwright folderima

### Ukupno: 32 E2E testa

### Rezultat:
Kompletan E2E test sistem spreman za korištenje. Testovi pokrivaju sve glavne funkcionalnosti dashboarda za sve 4 korisničke uloge.
