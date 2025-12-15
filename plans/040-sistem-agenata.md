# Plan 040: Sistem Agenata za Mekteb Projekat

## Analiza Projekta

### Struktura
- **Monorepo** sa workspaces
- **Web App**: Next.js 15, React 19, Tailwind CSS 4, Radix UI
- **Mobile App**: React Native/Expo
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: NextAuth v5
- **Testing**: Playwright E2E

### Role u sistemu
- `dijete` - učenik
- `roditelj` - roditelj učenika
- `mualim` - učitelj
- `moderator` - administrator mekteba

### Ključni folderi
```
apps/
  web/
    app/           # Next.js App Router
    components/    # React komponente
    lib/db/        # Database funkcije
    hooks/         # React hooks
    prisma/        # Schema i migracije
  mobile/          # React Native app
packages/
  shared/          # Dijeljeni kod
```

---

## Predloženi Agenti

### 1. Frontend Agent (`@frontend`)
**Odgovornost**: UI komponente, stilovi, korisničko iskustvo
- React komponente (apps/web/components/)
- Page layouts (apps/web/app/)
- Tailwind CSS stilovi
- Radix UI integracije
- Shadcn/ui komponente
- React hooks (apps/web/hooks/)
- Forme i validacije (react-hook-form + zod)

### 2. Backend Agent (`@backend`)
**Odgovornost**: Server logika, API-ji, autentifikacija
- API rute (apps/web/app/api/)
- Server Actions
- NextAuth konfiguracija
- Business logika
- Middleware
- Error handling

### 3. Database Agent (`@database`)
**Odgovornost**: Podaci, schema, upiti
- Prisma schema (apps/web/prisma/schema.prisma)
- Database funkcije (apps/web/lib/db/)
- Migracije
- Seed podaci
- Query optimizacija
- Relacije između modela

### 4. Testing Agent (`@testing`)
**Odgovornost**: Kvalitet koda, testiranje
- Playwright E2E testovi
- Unit testovi
- Testni scenariji po ulogama
- Test reporti
- Bug reprodukcija

### 5. Mobile Agent (`@mobile`)
**Odgovornost**: Mobilna aplikacija
- React Native komponente
- Expo konfiguracija
- Platform-specifični kod (iOS/Android)
- Mobile navigacija

### 6. Architect Agent (`@architect`)
**Odgovornost**: Pregled, koordinacija, konzistentnost
- Pregleda izvještaje drugih agenata
- Provjerava konzistentnost koda
- Validira arhitektonske odluke
- Koordinira promjene između agenata
- Finalna odobrenja prije merge-a

---

## TODO

- [x] Kreirati `/agents` folder za izvještaje
- [x] Kreirati šablone izvještaja za svakog agenta
- [x] Ažurirati CLAUDE.md sa instrukcijama za agente
- [x] Definisati workflow između agenata

---

## Review

### Završeno

**Kreirani fajlovi:**
1. `/agents/README.md` - Dokumentacija sistema agenata sa šablonima
2. `/plans/040-sistem-agenata.md` - Ovaj plan
3. Ažuriran `CLAUDE.md` sa kompletnim instrukcijama za agente

### Dostupni Agenti

| Agent | Trigger | Fokus |
|-------|---------|-------|
| Frontend | `@frontend` | UI, komponente, stilovi |
| Backend | `@backend` | API, auth, server logika |
| Database | `@database` | Prisma, migracije |
| Testing | `@testing` | Playwright, E2E |
| Mobile | `@mobile` | React Native |
| Architect | `@architect` | Pregled i koordinacija |

### Kako koristiti

1. Započni poruku sa triggerom: `@frontend Napravi formu za...`
2. Agent kreira izvještaj u `/agents` folderu
3. Agent implementira promjene
4. `@architect` pregledava i odobrava

### Napomene

- Architect agent automatski pregledava rad drugih agenata
- Izvještaji se čuvaju u `/agents` folderu
- Možeš kombinovati agente: `@frontend @backend Task...`
