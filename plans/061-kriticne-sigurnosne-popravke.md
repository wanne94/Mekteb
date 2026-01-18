# Plan 061: Kritične Sigurnosne Popravke

## Status: ZAVRŠENO ✅

---

## Faza 1: API Sigurnost (KRITIČNO)

- [x] **1.1** Kreirati centralni auth wrapper (`apps/web/lib/middleware/api-auth.ts`)
- [x] **1.2** Popraviti `auth.config.edge.ts` - definisati public API rute
- [x] **1.3** Popraviti CORS u `middleware.ts` - ograničiti dozvoljene origine
- [x] **1.4** Dodati auth na prioritetne API rute:
  - [x] `apps/web/app/api/students/route.ts`
  - [x] `apps/web/app/api/students/[id]/route.ts`
  - [x] `apps/web/app/api/mualims/register/route.ts`
  - [x] `apps/web/app/api/organizations/route.ts`
  - [x] `apps/web/app/api/messages/route.ts`

---

## Faza 2: Mobile App Popravke

- [x] **2.1** Ukloniti test kredencijale iz `login.tsx` - prikazuju se samo u `__DEV__` mode
- [x] **2.2** Implementirati token refresh u `client.ts`
- [x] **2.3** Environment varijable za API URL - kreiran `app.config.js`
- [x] **2.4** Popraviti race condition u `authStore.ts`

---

## Faza 3: Database Popravke

- [x] **3.1** Dodati onDelete Cascade za LearningMaterial
- [x] **3.2** Dodati nedostajuće indexe (Message, StudentNote, LessonCompletion, Odsustvo)
- [x] **3.3** Popraviti StepenCompletion FK - dodana relacija na Mualim

---

## Promijenjeni Fajlovi

| Fajl | Status | Opis |
|------|--------|------|
| `apps/web/lib/middleware/api-auth.ts` | NOVI | Centralni auth wrapper za web API |
| `apps/web/auth.config.edge.ts` | MODIFICIRAN | Definisane public API rute |
| `apps/web/middleware.ts` | MODIFICIRAN | CORS ograničen na dozvoljene origine |
| `apps/web/app/api/students/route.ts` | MODIFICIRAN | Dodat withOrgAuth wrapper |
| `apps/web/app/api/students/[id]/route.ts` | MODIFICIRAN | Dodat withOrgAuth wrapper |
| `apps/web/app/api/mualims/register/route.ts` | MODIFICIRAN | Dodat withOrgAuth wrapper, MODERATOR only |
| `apps/web/app/api/organizations/route.ts` | MODIFICIRAN | Dodat withApiAuth wrapper |
| `apps/web/app/api/messages/route.ts` | MODIFICIRAN | Dodat withOrgAuth wrapper |
| `apps/mobile/app/(auth)/login.tsx` | MODIFICIRAN | Test kredencijali samo u __DEV__ |
| `apps/mobile/lib/api/client.ts` | MODIFICIRAN | Token refresh interceptor |
| `apps/mobile/app.config.js` | NOVI | Dinamička Expo konfiguracija |
| `apps/mobile/lib/store/authStore.ts` | MODIFICIRAN | Race condition fix |
| `apps/web/prisma/schema.prisma` | MODIFICIRAN | Indexi, FK, CASCADE |

---

## Review

### Sažetak Promjena

#### API Sigurnost
1. **Kreiran centralni auth wrapper** (`api-auth.ts`):
   - `withApiAuth` - za rute koje zahtijevaju samo autentifikaciju
   - `withOrgAuth` - za rute koje zahtijevaju autentifikaciju + organizacijski pristup
   - Validacija role-based pristupa (MODERATOR, MUALIM, PARENT, DIJETE)
   - Helper funkcije za standardne error response-e

2. **CORS popravljen**:
   - Umjesto `'*'`, dozvoljeni samo specifični origini
   - Podržava localhost development, Expo, i produkcijski URL
   - Dinamički određuje origin na osnovu request headera

3. **Auth config**:
   - Definirane public API rute (auth, mobile login, health)
   - API rute prolaze kroz edge middleware ali auth se validira na route nivou

#### Mobile App
1. **Test kredencijali**:
   - Quick login sekcija se prikazuje samo u `__DEV__` mode
   - Kredencijali se čitaju iz environment varijabli
   - Organizacijski ID također iz env varijabli

2. **Token refresh**:
   - Implementiran automatski token refresh na 401
   - Queue sistem za zahtjeve dok se token osvježava
   - Graceful handling kada refresh token istekne

3. **Race condition fix**:
   - `_checkingAuth` flag sprječava konkurentne pozive
   - `_authCheckAborted` flag omogućava prekid iz logout()
   - Svi async koraci provjeravaju da li je operacija prekinuta

#### Database
1. **LearningMaterial**: `onDelete: Cascade` na lesson relaciju
2. **Novi indexi**:
   - Message: `fromUserId`, `organizationId`
   - StudentNote: `mualimId`
   - LessonCompletion: `mualimId`, `completedAt`
   - Odsustvo: `status`
3. **StepenCompletion**: `verifiedById` sada ima FK na Mualim

### Važne Napomene

1. **Potrebna migracija**:
   ```bash
   cd apps/web
   npx prisma migrate dev --name security_and_index_fixes
   ```

2. **Backend token refresh endpoint**: Potrebno je kreirati `/api/mobile/auth/refresh` endpoint ako ne postoji

3. **Environment varijable za produkciju**:
   - `EXPO_PUBLIC_API_URL` - API URL za produkciju
   - `NEXT_PUBLIC_APP_URL` - Web app URL za CORS

4. **Testiranje**: Preporučuje se testirati:
   - Login/logout flow na mobilnoj aplikaciji
   - API pristup bez sesije (treba dobiti 401)
   - API pristup s pogrešnom organizacijom (treba dobiti 403)
   - Token refresh nakon isteka access tokena
