# Plan 047: E2E Testovi za DIJETE Mobile App

## Pregled
Kreiranje E2E testova za DIJETE (Student) mobilnu aplikaciju koristeci Maestro framework.

## Kontekst
- Expo React Native aplikacija
- JWT autentifikacija
- Trenutno dostupni ekrani: Login, Home, Profile
- Potrebni tabovi: Home, Lekcije, Kvizovi, Poruke, Profil
- Test framework: **Maestro** (preporuceno za React Native)

## Test Korisnici (iz seed podataka)
```
Student (DIJETE):
- Email: amir.student@mekteb.app
- Password: student123
- Organization ID: org_1
- Ime: Amir Mahmutovic
```

---

## TODO Lista

### 1. Setup i Konfiguracija
- [ ] Kreirati `/apps/mobile/e2e/` folder strukturu
- [ ] Kreirati `.maestro/config.yaml` konfiguraciju
- [ ] Kreirati `flows/` folder za Maestro flow fajlove
- [ ] Kreirati `helpers/` folder za zajednicke akcije (login, logout)

### 2. Auth Flow Testovi
- [ ] Kreirati `flows/auth/login-success.yaml` - uspjesan login
- [ ] Kreirati `flows/auth/login-fail-wrong-password.yaml` - neuspjesan login
- [ ] Kreirati `flows/auth/login-validation.yaml` - validacija forme
- [ ] Kreirati `flows/auth/logout.yaml` - logout flow

### 3. Dashboard Testovi
- [ ] Kreirati `flows/dijete/dashboard-home.yaml` - prikaz home ekrana
- [ ] Kreirati `flows/dijete/dashboard-welcome.yaml` - provjera welcome poruke
- [ ] Kreirati `flows/dijete/dashboard-navigation.yaml` - tab navigacija

### 4. Lekcije Testovi (placeholder - ekrani jos ne postoje)
- [ ] Kreirati `flows/dijete/lessons-list.yaml` - lista lekcija
- [ ] Kreirati `flows/dijete/lessons-filter.yaml` - filtriranje po stepenima
- [ ] Kreirati `flows/dijete/lessons-detail.yaml` - detalji lekcije

### 5. Kvizovi Testovi (placeholder - ekrani jos ne postoje)
- [ ] Kreirati `flows/dijete/quizzes-list.yaml` - lista kvizova
- [ ] Kreirati `flows/dijete/quizzes-take.yaml` - rjesavanje kviza

### 6. Poruke Testovi (placeholder - ekrani jos ne postoje)
- [ ] Kreirati `flows/dijete/messages-list.yaml` - lista poruka
- [ ] Kreirati `flows/dijete/messages-read.yaml` - citanje poruke

### 7. Profil Testovi
- [ ] Kreirati `flows/dijete/profile-view.yaml` - prikaz profila
- [ ] Kreirati `flows/dijete/profile-logout.yaml` - logout sa profila

### 8. Dokumentacija
- [ ] Kreirati README.md sa uputstvima za pokretanje testova
- [ ] Dodati npm skripte u package.json za e2e testove

---

## Struktura Foldera (Finalna)
```
apps/mobile/e2e/
├── .maestro/
│   └── config.yaml
├── flows/
│   ├── auth/
│   │   ├── login-success.yaml
│   │   ├── login-fail-wrong-password.yaml
│   │   ├── login-validation.yaml
│   │   └── logout.yaml
│   └── dijete/
│       ├── dashboard-home.yaml
│       ├── dashboard-welcome.yaml
│       ├── dashboard-navigation.yaml
│       ├── lessons-list.yaml
│       ├── lessons-filter.yaml
│       ├── lessons-detail.yaml
│       ├── quizzes-list.yaml
│       ├── quizzes-take.yaml
│       ├── messages-list.yaml
│       ├── messages-read.yaml
│       ├── profile-view.yaml
│       └── profile-logout.yaml
├── helpers/
│   └── login.yaml
└── README.md
```

## Napomene
- Maestro je idealan za React Native jer je jednostavan i podrzava YAML sintaksu
- Neki ekrani (Lekcije, Kvizovi, Poruke) jos nisu implementirani - testovi ce biti placeholder
- Testovi koriste testID atribute za pouzdane selektore
- Testovi se mogu pokrenuti sa `maestro test` komandom

---

## Status: CEKAM ODOBRENJE
