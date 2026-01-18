# Plan 060: Uklanjanje Mock Podataka iz Web Aplikacije

## Status: U TOKU

---

## TODO Lista

### 1. AboutSection - Hardkodirane Statistike
- [ ] Kreirati API endpoint `GET /api/public/stats`
- [ ] Ažurirati `AboutSection.tsx` da fetch-uje statistike
- **Fajlovi:**
  - `apps/web/app/api/public/stats/route.ts` (novi)
  - `apps/web/components/sections/AboutSection.tsx`

### 2. AddLearningMaterialForm - File Upload
- [ ] Kreirati API endpoint `POST /api/upload`
- [ ] Implementirati lokalni upload u `public/uploads/`
- [ ] Ažurirati formu da koristi pravi upload
- **Fajlovi:**
  - `apps/web/app/api/upload/route.ts` (novi)
  - `apps/web/components/forms/AddLearningMaterialForm.tsx`

### 3. Super Admin Dashboard - Statistike
- [ ] Kreirati API endpoint `GET /api/super-admin/stats`
- [ ] Ažurirati dashboard da koristi API
- **Fajlovi:**
  - `apps/web/app/api/super-admin/stats/route.ts` (novi)
  - `apps/web/app/super-admin/page.tsx`

### 4. Sesija Časa - Kompletna Implementacija
- [ ] Kreirati API endpoint `GET /api/sessions/[id]`
- [ ] Kreirati API endpoint `PATCH /api/sessions/[id]/attendance`
- [ ] Kreirati API endpoint `PATCH /api/sessions/[id]/topics`
- [ ] Kreirati API endpoint `PATCH /api/sessions/[id]/notes`
- [ ] Kreirati API endpoint `POST /api/sessions/[id]/grades`
- [ ] Ažurirati stranicu da koristi API
- **Fajlovi:**
  - `apps/web/app/api/sessions/[id]/route.ts` (novi)
  - `apps/web/app/api/sessions/[id]/attendance/route.ts` (novi)
  - `apps/web/app/api/sessions/[id]/topics/route.ts` (novi)
  - `apps/web/app/api/sessions/[id]/notes/route.ts` (novi)
  - `apps/web/app/api/sessions/[id]/grades/route.ts` (novi)
  - `apps/web/app/org/[orgSlug]/mualim/razred/[id]/casovi/[sessionId]/page.tsx`

### 5. Izvještaji - Prave Statistike
- [ ] Kreirati API endpoint `GET /api/reports/attendance`
- [ ] Kreirati API endpoint `GET /api/reports/trends`
- [ ] Ažurirati izvještaje da koriste API
- **Fajlovi:**
  - `apps/web/app/api/reports/attendance/route.ts` (novi)
  - `apps/web/app/api/reports/trends/route.ts` (novi)
  - `apps/web/app/org/[orgSlug]/moderator/izvjestaji/page.tsx`

### 6. Tenant Hooks - Memberships
- [ ] Implementirati fetch membership-a iz NextAuth sessiona
- [ ] Ažurirati hooks
- **Fajlovi:**
  - `apps/web/lib/tenant/hooks.ts`

### 7. Javni Upis - API Endpoint
- [ ] Kreirati API endpoint `POST /api/public/enroll`
- [ ] Ažurirati home page da koristi API
- **Fajlovi:**
  - `apps/web/app/api/public/enroll/route.ts` (novi)
  - `apps/web/app/page.tsx`

### 8. Login Form - Environment Varijable
- [ ] Kreirati env varijable za demo kredencijale
- [ ] Dodati feature flag `NEXT_PUBLIC_DEMO_MODE`
- [ ] Ažurirati LoginForm da koristi env varijable
- **Fajlovi:**
  - `.env.example` (ažurirati)
  - `apps/web/app/login/LoginForm.tsx`

---

## Redoslijed Implementacije

1. **File Upload** (#2) - osnova za ostale funkcionalnosti
2. **Sesija Časa** (#4) - kompleksna, ali kritična
3. **Izvještaji** (#5) - povezano sa sesijama
4. **Super Admin** (#3) - jednostavno
5. **AboutSection** (#1) - jednostavno
6. **Javni Upis** (#7) - jednostavno
7. **Tenant Hooks** (#6) - refaktoring
8. **Login Form** (#8) - najniži prioritet

---

## Verifikacija

- [ ] `npm run build` - provjera TypeScript grešaka
- [ ] `npm run dev` - ručno testiranje
- [ ] Landing stranica - statistike se učitavaju
- [ ] Upload materijala - fajl se pojavi u `public/uploads/`
- [ ] Super admin - brojevi nisu 0
- [ ] Sesija časa - sve funkcije rade
- [ ] Izvještaji - grafovi prikazuju podatke
- [ ] Javni upis - forma šalje podatke
- [ ] E2E testovi prolaze
