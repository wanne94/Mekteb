# Maestro E2E Tests - Mekteb Mobile

Maestro E2E testovi za Mekteb mobilnu aplikaciju.

## Pregled

Ova folder sadrzi Maestro YAML testove za testiranje DIJETE (Student) i RODITELJ (Parent) korisnickih tokova.

## Struktura

```
.maestro/
├── config.yaml              # Maestro konfiguracija
├── README.md                # Ovaj fajl
├── helpers/
│   ├── login-dijete.yaml    # Helper za login kao dijete
│   └── login-roditelj.yaml  # Helper za login kao roditelj
└── flows/
    ├── auth/
    │   ├── 01-login-dijete.yaml
    │   ├── 02-login-roditelj.yaml
    │   └── 03-logout.yaml
    ├── dijete/
    │   ├── 01-dashboard.yaml
    │   ├── 02-lekcije-list.yaml
    │   ├── 03-lekcija-detalji.yaml
    │   ├── 04-kviz-list.yaml
    │   ├── 05-kviz-solving.yaml
    │   ├── 06-poruke-list.yaml
    │   ├── 07-poruke-detalji.yaml
    │   └── 08-profil.yaml
    └── roditelj/
        ├── 01-dashboard.yaml
        ├── 02-djeca-list.yaml
        ├── 03-dijete-detalji.yaml
        ├── 04-odsustva-list.yaml
        ├── 05-odsustva-nova.yaml
        ├── 06-poruke-list.yaml
        ├── 07-poruke-nova.yaml
        └── 08-profil.yaml
```

## Instalacija Maestro

```bash
# macOS
curl -Ls "https://get.maestro.mobile.dev" | bash

# Linux
curl -Ls "https://get.maestro.mobile.dev" | bash

# Windows (koristi WSL)
wsl -d Ubuntu -e bash -c "curl -Ls 'https://get.maestro.mobile.dev' | bash"
```

## Pokretanje Testova

### Preduvjeti

1. Pokrenuti Expo development server:
   ```bash
   cd apps/mobile
   npx expo start
   ```

2. Pokrenuti backend API:
   ```bash
   cd apps/web
   npm run dev
   ```

3. Imati pokrenutog iOS Simulator ili Android Emulator

### Pokretanje svih testova

```bash
cd apps/mobile
maestro test .maestro/flows/
```

### Pokretanje specificnih testova

```bash
# Samo auth testove
maestro test .maestro/flows/auth/

# Samo DIJETE testove
maestro test .maestro/flows/dijete/

# Samo RODITELJ testove
maestro test .maestro/flows/roditelj/

# Pojedinacni test
maestro test .maestro/flows/auth/01-login-dijete.yaml
```

### Pokretanje sa Maestro Studio (vizualni debugger)

```bash
maestro studio
```

## Test Korisnici

### DIJETE (Student)
- **Email:** amir.student@mekteb.app
- **Password:** student123
- **Organization ID:** org_1
- **Ime:** Amir Mahmutovic

### RODITELJ (Parent)
- **Email:** mustafa.parent@mekteb.app
- **Password:** roditelj123
- **Organization ID:** org_1
- **Ime:** Mustafa Mahmutovic
- **Djeca:** Amir

## TestID Atributi

Testovi koriste kombinaciju testID atributa i text selektora.

### Dostupni testID-evi:

#### RODITELJ Dashboard
- `roditelj-dashboard-scroll` - Glavni scroll container
- `quick-action-odsustvo` - Brza akcija za odsustvo
- `quick-action-poruka` - Brza akcija za poruku
- `child-card-{id}` - Kartica djeteta

#### Djeca
- `djeca-list-scroll` - Lista djece scroll
- `djeca-search-input` - Pretraga djece
- `child-card-{id}` - Kartica djeteta

#### Odsustva
- `odsustva-list-scroll` - Lista odsustva scroll
- `filter-all`, `filter-PENDING`, `filter-APPROVED`, `filter-REJECTED` - Filteri
- `fab-novo-odsustvo` - FAB za novo odsustvo
- `odsustvo-card-{id}` - Kartica odsustva

#### Poruke
- `poruke-list-scroll` - Lista poruka scroll
- `child-filter` - Filter po djetetu
- `filter-all`, `filter-child-{id}` - Filteri
- `fab-nova-poruka` - FAB za novu poruku

#### Profil
- `profil-scroll` - Profil scroll
- `settings-notifications`, `settings-privacy`, `settings-help`, `settings-about` - Postavke
- `logout-button` - Dugme za odjavu
- `child-compact-{id}` - Kompaktna kartica djeteta

## Debugging

### Koristenje Maestro Studio

```bash
maestro studio
```
Otvara interaktivni UI za pisanje i debugging testova.

### Koristenje screenshot-a

Dodaj u test:
```yaml
- screenshot: "debug-screenshot"
```

### Koristenje pauze

```yaml
- pause: 5000  # Pauza 5 sekundi
```

## Poznati Problemi

1. **Login forma nema testID atribute** - Testovi koriste text placeholder-e za selekciju input polja
2. **Neki ekrani su placeholder** - Lekcije, Kvizovi, Poruke ekrani mozda nemaju punu funkcionalnost
3. **Ovisnost o test podacima** - Testovi pretpostavljaju da postoje seed podaci u bazi

## Dodavanje Novih Testova

1. Kreiraj novi YAML fajl u odgovarajucem folderu
2. Koristi postojece helper-e za login
3. Prati naming konvenciju: `XX-naziv-testa.yaml`
4. Dodaj komentare sa opisom i tags-ovima

Primjer:
```yaml
# Test: Opis testa
# =================
# Detaljniji opis sta test radi
#
# Steps:
# 1. Korak 1
# 2. Korak 2
#
# Tags: tag1, tag2
# ---

appId: com.mekteb.app

---

- launchApp:
    clearState: true

- runFlow: ../../helpers/login-dijete.yaml

# Tvoji test koraci...
```

## Kontinuirana Integracija

Za CI/CD, koristi:

```bash
# Headless mod (bez UI)
maestro test .maestro/flows/ --format junit --output results.xml
```

## Kontakt

Za pitanja ili probleme, kontaktirajte razvojni tim.
