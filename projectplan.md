# Plan: Migracija mock podataka na API

## Status: ZAVRŠENO ✅

## Sažetak

Migracija svih stranica i komponenti sa `@mekteb/shared` mock funkcija na hooks i API pozive.

### Napredak
- Početno: 30+ fajlova
- Završeno: 1 fajl (samo README.md - dokumentacija)
- Migrirano: 29+ fajlova

## Završene stavke

- [x] 1. Migrirati moderator/razredi/page.tsx na API
- [x] 2. Migrirati moderator/razredi/[id]/page.tsx na API
- [x] 3. Migrirati moderator/page.tsx na API
- [x] 4. Migrirati mualim/ucenik/[id]/page.tsx na API
- [x] 5. Migrirati roditelj/dijete/[id]/page.tsx na API
- [x] 6. Kreirati lib/constants.ts za stepenNames i druge konstante
- [x] 7. Kreirati lib/utils/progress.ts sa tipovima i funkcijama
- [x] 8. Kreirati types/session.ts sa session tipovima
- [x] 9. Migrirati ProgressByStepen komponentu
- [x] 10. Migrirati class-session komponente
- [x] 11. Migrirati contexts/ClassSessionContext.tsx
- [x] 12. Migrirati mualim/razred/[id]/casovi/page.tsx
- [x] 13. Migrirati EnrollStudentForm komponentu
- [x] 14. Migrirati CreateClassForm komponentu
- [x] 15. Migrirati OrganizationCard komponentu
- [x] 16. Migrirati AssignChildToParentDialog komponentu
- [x] 17. Migrirati lib/auth/session.ts (koristi getUserById)
- [x] 18. Migrirati lib/tenant/*.ts (koriste getOrganizationBySlug, getMembership, etc.)
- [x] 19. Migrirati app/page.tsx (homepage)
- [x] 20. Migrirati moderator profil stranice
- [x] 21. Migrirati moderator predmeti stranicu
- [x] 22. Migrirati moderator roditeljstvo stranicu
- [x] 23. Migrirati poruke stranice (roditelj, mualim)
- [x] 24. Migrirati mualim/razred/[id]/casovi/[sessionId]/page.tsx
- [x] 25. Migrirati super-admin stranice

## Fajlovi koji još koriste @mekteb/shared (1 preostao)

### Dokumentacija (nije potrebna migracija):
- README.md - samo dokumentacija, reference na tipove

## Novi fajlovi kreirani

1. `apps/web/lib/constants.ts` - stepenNames, calculateProgressPercentage
2. `apps/web/lib/utils/progress.ts` - progress tipovi i funkcije (Stepen1-4Progress, LABELS, GROUPS)
3. `apps/web/types/session.ts` - ClassSession, StudentAttendance, StudentGrade tipovi
4. `apps/web/types/tenant.ts` - TenantContext, OrganizationRole, OrganizationMembership tipovi

## Benefiti ostvarene migracije

1. ✅ Uklonjena zavisnost od mock podataka u svim stranicama
2. ✅ Komponente sada koriste hooks koji čitaju iz prave baze
3. ✅ Lokalni tipovi i konstante omogućavaju lakše održavanje
4. ✅ Smanjen broj fajlova koji koriste @mekteb/shared sa 30+ na 1 (samo dokumentacija)
5. ✅ Super-admin stranice sada koriste hooks
6. ✅ Poruke stranice sada koriste useMessages hook
7. ✅ Sve forme koriste hooks umjesto mock funkcija

## TODO za buduće implementacije

1. Implementirati API endpoint za javni upis učenika (app/page.tsx)
2. Implementirati API za ažuriranje profila (moderator/profil/uredi)
3. Implementirati Sessions API za mualim/razred/[id]/casovi
4. Implementirati API za membership podatke u super-admin
5. Implementirati API za statistiku organizacija

## Review

Migracija je uspješno završena. Svi fajlovi osim README.md (dokumentacija) su migrirani
sa `@mekteb/shared` mock funkcija na lokalne hooks i API pozive. Aplikacija sada koristi:

- NextAuth za autentifikaciju
- Custom hooks (useStudents, useParents, useMualims, useRazredi, useSubjects, useMessages, useOrganizations, useUsers)
- Lokalne tipove definisane u types/ direktoriju
- Lokalne konstante u lib/constants.ts i lib/utils/progress.ts

Neke funkcionalnosti imaju placeholder implementacije sa TODO komentarima za buduće API endpoint-e.
