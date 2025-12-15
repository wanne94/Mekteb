# Plan 028: MCP Analiza i Popravke Projekta

## Pregled Analize

Izvršena je detaljna analiza projekta korišćenjem MCP alata. Projekat je Next.js 15 monorepo sa PostgreSQL bazom, NextAuth autentifikacijom i multi-tenant arhitekturom.

---

## TODO Lista - Implementacija API Endpointa

### 1. API za uklanjanje roditelj-dijete veze
- [x] Kreirati API endpoint `PUT /api/students/[id]/parent`
- [x] Ažurirati frontend da koristi novi API

### 2. API za dodavanje/uklanjanje učenika iz razreda
- [x] Kreirati API endpoint `POST /api/razredi/[id]/students` (dodavanje)
- [x] Kreirati API endpoint `DELETE /api/razredi/[id]/students/[studentId]` (uklanjanje)
- [x] Ažurirati frontend da koristi nove API-je

### 3. API za ažuriranje profila
- [x] Kreirati API endpoint `PUT /api/users/[id]` (ažuriranje profila)
- [x] Ažurirati frontend da koristi novi API

### 4. API za kreiranje organizacije
- [x] Implementirati `POST /api/organizations` endpoint
- [x] Ažurirati frontend da koristi novi API

### 5. Session/Časovi API (opcionalno - kompleksno)
- [ ] Kreirati model ClassSession u Prisma schema
- [ ] Implementirati CRUD API za sesije

---

## Završene Stavke

### 1. API za uklanjanje roditelj-dijete veze ✅
- Kreiran: `apps/web/app/api/students/[id]/parent/route.ts`
- Metode: PUT (ažuriranje), DELETE (uklanjanje)
- Ažuriran frontend: `moderator/roditeljstvo/page.tsx`

### 2. API za dodavanje/uklanjanje učenika iz razreda ✅
- Kreiran: `apps/web/app/api/razredi/[id]/students/route.ts`
- Metode: POST (dodavanje više učenika), DELETE (uklanjanje jednog učenika)
- Ažuriran frontend: `moderator/razredi/[id]/page.tsx`

### 3. API za ažuriranje profila ✅
- Postojeći API: `apps/web/app/api/users/[id]/route.ts` (već ima PUT metodu)
- Ažuriran frontend: `moderator/profil/uredi/page.tsx`
- Sada koristi API za ažuriranje imena, prezimena i profilne slike

### 4. API za kreiranje organizacije ✅
- Postojeći API: `apps/web/app/api/organizations/route.ts` (već ima POST metodu)
- Ažuriran frontend: `super-admin/organizations/new/page.tsx`
- Sada koristi stvarni API umjesto simulacije

---

## Review

### Sažetak Promjena

U ovom planu implementirano je 4 nedostajuća API endpointa i ažurirani su frontend komponenti da ih koriste:

1. **Novi API fajlovi:**
   - `apps/web/app/api/students/[id]/parent/route.ts` - upravljanje roditelj-dijete vezom
   - `apps/web/app/api/razredi/[id]/students/route.ts` - upravljanje učenicima u razredu

2. **Ažurirani Frontend fajlovi:**
   - `apps/web/app/org/[orgSlug]/moderator/roditeljstvo/page.tsx`
   - `apps/web/app/org/[orgSlug]/moderator/razredi/[id]/page.tsx`
   - `apps/web/app/org/[orgSlug]/moderator/profil/uredi/page.tsx`
   - `apps/web/app/super-admin/organizations/new/page.tsx`

### Preostali TODO-ovi (niži prioritet)

Sljedeći TODO-ovi nisu implementirani jer su kompleksniji ili manje kritični:
- Session/Časovi API - zahtijeva novo Prisma model i migraciju
- Javni API za upis učenika - zahtijeva dodatnu analizu sigurnosti
- Tenant context validacija - napredna sigurnosna funkcionalnost

### Napomene

- Svi novi API-ji prate postojeći obrazac u projektu
- Koriste se postojeće utility funkcije za logovanje i error handling
- Frontend komponente ažurirane da koriste fetch API sa proper error handling
