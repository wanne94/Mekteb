# Plan 049: Implementacija Maestro E2E Testova

## Pregled
Kreiranje Maestro YAML test fajlova za DIJETE i RODITELJ mobilnu aplikaciju.

## Kontekst
- Expo React Native aplikacija
- Bundle ID: `com.mekteb.app`
- Maestro framework za E2E testiranje
- Postojeci ekrani: LoginScreen, HomeScreen, ProfileScreen, Lekcije, Kvizovi, Poruke, Odsustva

## Test Korisnici
```
DIJETE:
- Email: amir.student@mekteb.app
- Password: student123
- Organization ID: org_1

RODITELJ:
- Email: mustafa.parent@mekteb.app
- Password: roditelj123
- Organization ID: org_1
```

---

## TODO Lista

### 1. Setup i Konfiguracija
- [x] Kreirati `.maestro/` folder strukturu
- [x] Kreirati `.maestro/config.yaml` - Maestro project config

### 2. Helper Fajlovi
- [x] Kreirati `.maestro/helpers/login-dijete.yaml`
- [x] Kreirati `.maestro/helpers/login-roditelj.yaml`

### 3. Auth Flow Testovi
- [x] Kreirati `.maestro/flows/auth/01-login-dijete.yaml`
- [x] Kreirati `.maestro/flows/auth/02-login-roditelj.yaml`
- [x] Kreirati `.maestro/flows/auth/03-logout.yaml`

### 4. DIJETE Flow Testovi
- [x] Kreirati `.maestro/flows/dijete/01-dashboard.yaml`
- [x] Kreirati `.maestro/flows/dijete/02-lekcije-list.yaml`
- [x] Kreirati `.maestro/flows/dijete/03-lekcija-detalji.yaml`
- [x] Kreirati `.maestro/flows/dijete/04-kviz-list.yaml`
- [x] Kreirati `.maestro/flows/dijete/05-kviz-solving.yaml`
- [x] Kreirati `.maestro/flows/dijete/06-poruke-list.yaml`
- [x] Kreirati `.maestro/flows/dijete/07-poruke-detalji.yaml`
- [x] Kreirati `.maestro/flows/dijete/08-profil.yaml`

### 5. RODITELJ Flow Testovi
- [x] Kreirati `.maestro/flows/roditelj/01-dashboard.yaml`
- [x] Kreirati `.maestro/flows/roditelj/02-djeca-list.yaml`
- [x] Kreirati `.maestro/flows/roditelj/03-dijete-detalji.yaml`
- [x] Kreirati `.maestro/flows/roditelj/04-odsustva-list.yaml`
- [x] Kreirati `.maestro/flows/roditelj/05-odsustva-nova.yaml`
- [x] Kreirati `.maestro/flows/roditelj/06-poruke-list.yaml`
- [x] Kreirati `.maestro/flows/roditelj/07-poruke-nova.yaml`
- [x] Kreirati `.maestro/flows/roditelj/08-profil.yaml`

### 6. Dokumentacija
- [x] Kreirati `.maestro/README.md`

---

## Struktura Foldera (Finalna)
```
apps/mobile/.maestro/
├── config.yaml
├── README.md
├── helpers/
│   ├── login-dijete.yaml
│   └── login-roditelj.yaml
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

---

## Koristeni TestID Atributi

### RODITELJ Dashboard
- `roditelj-dashboard-scroll`
- `quick-action-odsustvo`
- `quick-action-poruka`
- `child-card-{id}`

### Djeca
- `djeca-list-scroll`
- `djeca-search-input`
- `child-card-{id}`

### Odsustva
- `odsustva-list-scroll`
- `filter-all`, `filter-PENDING`, `filter-APPROVED`, `filter-REJECTED`
- `fab-novo-odsustvo`
- `odsustvo-card-{id}`

### Poruke
- `poruke-list-scroll`
- `child-filter`
- `filter-all`, `filter-child-{id}`
- `fab-nova-poruka`

### Profil
- `profil-scroll`
- `settings-notifications`, `settings-privacy`, `settings-help`, `settings-about`
- `logout-button`
- `child-compact-{id}`

---

## Napomene
- Testovi koriste kombinaciju testID atributa i text selektora
- Login forma koristi text placeholder-e jer nema testID atribute
- Maestro koristi `com.mekteb.app` kao appId
- Testovi su idempotentni - svaki pocinje sa clearState

---

## Review

### Kreirani fajlovi (19 ukupno):
1. `config.yaml` - Maestro konfiguracija
2. `README.md` - Dokumentacija
3. `helpers/login-dijete.yaml` - Helper za login studenta
4. `helpers/login-roditelj.yaml` - Helper za login roditelja
5. `flows/auth/01-login-dijete.yaml` - Test login studenta
6. `flows/auth/02-login-roditelj.yaml` - Test login roditelja
7. `flows/auth/03-logout.yaml` - Test logout flow
8. `flows/dijete/01-dashboard.yaml` - Dashboard test
9. `flows/dijete/02-lekcije-list.yaml` - Lista lekcija test
10. `flows/dijete/03-lekcija-detalji.yaml` - Detalji lekcije test
11. `flows/dijete/04-kviz-list.yaml` - Lista kvizova test
12. `flows/dijete/05-kviz-solving.yaml` - Rjesavanje kviza test
13. `flows/dijete/06-poruke-list.yaml` - Lista poruka test
14. `flows/dijete/07-poruke-detalji.yaml` - Detalji poruke test
15. `flows/dijete/08-profil.yaml` - Profil test
16. `flows/roditelj/01-dashboard.yaml` - Dashboard test
17. `flows/roditelj/02-djeca-list.yaml` - Lista djece test
18. `flows/roditelj/03-dijete-detalji.yaml` - Detalji djeteta test
19. `flows/roditelj/04-odsustva-list.yaml` - Lista odsustva test
20. `flows/roditelj/05-odsustva-nova.yaml` - Novo odsustvo test
21. `flows/roditelj/06-poruke-list.yaml` - Lista poruka test
22. `flows/roditelj/07-poruke-nova.yaml` - Nova poruka test
23. `flows/roditelj/08-profil.yaml` - Profil test

### Kako pokrenuti testove:
```bash
cd apps/mobile
maestro test .maestro/flows/
```

---

## Status: ZAVRSENO
