# Plan 075: Prilagođavanje Super Admin Dashboard-a

## Cilj
Prilagoditi super admin dashboard tako da:
- ❌ Ukloni "Ukupno mualima" statistiku
- ✅ Zadrži nadzor nad organizacijama
- ❌ Ukloni mogućnost dodavanja novih organizacija (dodavanje će biti ručno)

## Promjene

### Frontend Promjene

#### 1. Super Admin Dashboard (`/apps/web/app/super-admin/page.tsx`)
- [ ] Ukloniti karticu "Mualimi" iz statistike (linija 144-155)
- [ ] Ukloniti "Mualimi" iz "Distribucija Uloga" sekcije (linija 306-312)
- [ ] Ukloniti dugme "Nova organizacija" iz sekcije "Pregled Organizacija" (linija 232-236)
- [ ] Zadržati link ka stranici organizacija za nadzor

#### 2. Organizacije Stranica (`/apps/web/app/super-admin/organizations/page.tsx`)
- [ ] Ukloniti dugme "Nova organizacija" iz header-a (linija 94-99)
- [ ] Zadržati pregled svih organizacija
- [ ] Zadržati mogućnost pregleda detalja organizacije

#### 3. Nova Organizacija Stranica (`/apps/web/app/super-admin/organizations/new/page.tsx`)
- [ ] Onemogućiti pristup ovoj stranici
- [ ] Dodati poruku da se organizacije dodaju ručno
- [ ] Ili preusmeriti na glavnu stranicu organizacija

### Backend Promjene

#### 4. API Stats Endpoint (`/apps/web/app/api/super-admin/stats/route.ts`)
- [ ] Ukloniti `totalMualims` iz statistike (nije više potrebno za frontend)
- [ ] Zadržati ostale statistike

### Testing

#### 5. E2E Testovi
- [ ] Testirati da super admin ne može pristupiti formi za dodavanje organizacija
- [ ] Testirati da se statistike pravilno prikazuju bez mualima
- [ ] Testirati da super admin može pregledati organizacije

## Fajlovi koji će biti promijenjeni

```
apps/web/app/super-admin/page.tsx
apps/web/app/super-admin/organizations/page.tsx
apps/web/app/super-admin/organizations/new/page.tsx
apps/web/app/api/super-admin/stats/route.ts
apps/web/e2e/super-admin.spec.ts (novi)
```

## Napomene

- Zadržavamo API endpoint `/api/organizations` POST metodu jer može biti potreban za ručno dodavanje
- Samo uklanjamo UI pristup ovoj funkcionalnosti
- Super admin i dalje može pregledati sve organizacije i njihove detalje
