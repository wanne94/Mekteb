# Plan 048: E2E Testovi za RODITELJ Mobile App

## Pregled
Kreiranje E2E testova za RODITELJ (Parent) mobilnu aplikaciju koristeci Maestro framework.

## Kontekst
- Expo React Native aplikacija
- Maestro framework (YAML testovi)
- JWT autentifikacija
- RODITELJ ima pristup: djeci, odsustava, poruka
- Reuse auth flow iz DIJETE testova

## Test Korisnik (iz seed podataka)
```
Parent (RODITELJ):
- Email: mustafa.parent@mekteb.app
- Password: roditelj123
- Organization ID: org_1
- Ime: Mustafa Mahmutovic
- Djeca: Amir (DIJETE)
```

---

## TODO Lista

### 1. Auth Flow (reuse iz DIJETE)
- [ ] Kreirati `flows/roditelj/login-success.yaml` - uspjesan login roditelja
- [ ] Kreirati `flows/roditelj/logout.yaml` - logout flow

### 2. Dashboard Testovi
- [ ] Kreirati `flows/roditelj/dashboard-home.yaml` - prikaz home ekrana sa djecom
- [ ] Kreirati `flows/roditelj/dashboard-children-count.yaml` - provjera broja djece
- [ ] Kreirati `flows/roditelj/dashboard-quick-actions.yaml` - quick action buttons (najavi odsustvo, posalji poruku)

### 3. Djeca Testovi
- [ ] Kreirati `flows/roditelj/children-list.yaml` - lista djece
- [ ] Kreirati `flows/roditelj/children-detail.yaml` - prikaz profila djeteta
- [ ] Kreirati `flows/roditelj/children-progress.yaml` - progress tracking djeteta

### 4. Odsustva Testovi
- [ ] Kreirati `flows/roditelj/odsustva-list.yaml` - lista odsustva za djecu
- [ ] Kreirati `flows/roditelj/odsustva-create.yaml` - najava novog odsustva
- [ ] Kreirati `flows/roditelj/odsustva-delete.yaml` - brisanje pending odsustva
- [ ] Kreirati `flows/roditelj/odsustva-filter.yaml` - filtriranje po statusu (pending/approved/rejected)

### 5. Poruke Testovi
- [ ] Kreirati `flows/roditelj/messages-list.yaml` - lista poruka
- [ ] Kreirati `flows/roditelj/messages-send.yaml` - slanje nove poruke mualim-u
- [ ] Kreirati `flows/roditelj/messages-read.yaml` - citanje poruke

### 6. Profil Testovi
- [ ] Kreirati `flows/roditelj/profile-view.yaml` - prikaz profila roditelja
- [ ] Kreirati `flows/roditelj/profile-children-list.yaml` - lista djece na profilu
- [ ] Kreirati `flows/roditelj/profile-logout.yaml` - logout sa profila

### 7. Helper Fajlovi
- [ ] Kreirati `helpers/login-roditelj.yaml` - reusable login helper za roditelja
- [ ] Azurirati README.md sa RODITELJ test dokumentacijom

---

## Struktura Foldera (Finalna)
```
apps/mobile/e2e/
├── .maestro/
│   └── config.yaml
├── flows/
│   ├── auth/
│   │   ├── login-success.yaml        (DIJETE - vec postoji)
│   │   ├── login-fail-wrong-password.yaml
│   │   ├── login-validation.yaml
│   │   └── logout.yaml
│   ├── dijete/
│   │   └── ... (DIJETE testovi)
│   └── roditelj/                      <-- NOVI
│       ├── login-success.yaml
│       ├── logout.yaml
│       ├── dashboard-home.yaml
│       ├── dashboard-children-count.yaml
│       ├── dashboard-quick-actions.yaml
│       ├── children-list.yaml
│       ├── children-detail.yaml
│       ├── children-progress.yaml
│       ├── odsustva-list.yaml
│       ├── odsustva-create.yaml
│       ├── odsustva-delete.yaml
│       ├── odsustva-filter.yaml
│       ├── messages-list.yaml
│       ├── messages-send.yaml
│       ├── messages-read.yaml
│       ├── profile-view.yaml
│       ├── profile-children-list.yaml
│       └── profile-logout.yaml
├── helpers/
│   ├── login.yaml                     (DIJETE)
│   └── login-roditelj.yaml            <-- NOVI
└── README.md
```

---

## Primjeri Test Fajlova

### login-success.yaml
```yaml
appId: com.mekteb.mobile
---
- launchApp:
    clearState: true

- tapOn:
    id: "email-input"
- inputText: "mustafa.parent@mekteb.app"

- tapOn:
    id: "password-input"
- inputText: "roditelj123"

- tapOn:
    id: "login-button"

- assertVisible:
    id: "home-screen"
- assertVisible:
    text: "Mustafa"
```

### dashboard-children-count.yaml
```yaml
appId: com.mekteb.mobile
---
- runFlow: ../helpers/login-roditelj.yaml

- assertVisible:
    id: "children-section"

- assertVisible:
    text: "Amir"

- assertVisible:
    id: "child-card-1"
```

### odsustva-create.yaml
```yaml
appId: com.mekteb.mobile
---
- runFlow: ../helpers/login-roditelj.yaml

- tapOn:
    id: "tab-odsustva"

- tapOn:
    id: "create-odsustvo-button"

- assertVisible:
    text: "Najavi odsustvo"

- tapOn:
    id: "child-selector"
- tapOn:
    text: "Amir"

- tapOn:
    id: "date-picker"
# Odaberi datum...

- tapOn:
    id: "reason-input"
- inputText: "Porodicni razlozi"

- tapOn:
    id: "submit-odsustvo"

- assertVisible:
    text: "Odsustvo uspjesno prijavljeno"
```

### messages-send.yaml
```yaml
appId: com.mekteb.mobile
---
- runFlow: ../helpers/login-roditelj.yaml

- tapOn:
    id: "tab-poruke"

- tapOn:
    id: "new-message-button"

- assertVisible:
    text: "Nova poruka"

- tapOn:
    id: "recipient-selector"
- tapOn:
    text: "Mualim" # ili ime mualima

- tapOn:
    id: "message-input"
- inputText: "Postovani, pitanje u vezi nastave..."

- tapOn:
    id: "send-message-button"

- assertVisible:
    text: "Poruka poslana"
```

---

## TestID Atributi (potrebni u komponenama)

Za RODITELJ ekrane potrebni su sljedeci testID atributi:

### Dashboard
- `home-screen`
- `children-section`
- `child-card-{id}`
- `quick-action-odsustvo`
- `quick-action-poruka`

### Children
- `children-list`
- `child-detail-screen`
- `child-progress-section`

### Odsustva
- `tab-odsustva`
- `odsustva-list`
- `create-odsustvo-button`
- `child-selector`
- `date-picker`
- `reason-input`
- `submit-odsustvo`
- `odsustvo-status-filter`

### Poruke
- `tab-poruke`
- `messages-list`
- `new-message-button`
- `recipient-selector`
- `message-input`
- `send-message-button`

### Profil
- `tab-profil`
- `profile-screen`
- `profile-children-section`
- `logout-button`

---

## Napomene

1. **Testovi koriste testID atribute** - komponente moraju imati odgovarajuce testID props
2. **Maestro YAML sintaksa** - jednostavan i citljiv format
3. **Neki testovi su placeholder** - dok se ne implementiraju ekrani
4. **Reuse helpers** - login helper se moze reusati izmedu testova
5. **Odsustva flow** - kompleksan jer ukljucuje selektovanje djeteta, datuma i razloga
6. **Poruke flow** - ukljucuje selektovanje primatelja (mualim)

---

## Zavisnosti od ekrana

| Test | Potreban ekran | Status |
|------|----------------|--------|
| login-success | LoginScreen | Implementiran |
| dashboard-home | HomeScreen (roditelj) | Placeholder |
| children-list | ChildrenScreen | Placeholder |
| children-detail | ChildDetailScreen | Placeholder |
| odsustva-list | OdsustavoScreen | Placeholder |
| odsustva-create | CreateOdsustvoScreen | Placeholder |
| messages-list | MessagesScreen | Placeholder |
| messages-send | SendMessageScreen | Placeholder |
| profile-view | ProfileScreen (roditelj) | Placeholder |

---

## Status: CEKAM ODOBRENJE
