# Plan: Migracija moderator stranice - mualimi sa mock na API

## Cilj
Zamijeniti mock podatke za mualime na moderator stranici sa API pozivima.

## TODO Lista

- [x] Zamijeniti mock `mualims` import sa `useMualims` hook-om na moderator stranici
- [x] Prilagoditi prikaz mualima novoj strukturi podataka iz API-ja
- [x] Ukloniti console.log iz mualim detail stranice
- [x] Testirati prikaz liste mualima i detalja

## Review

### Izmjene koje su napravljene:

1. **moderator/page.tsx**:
   - Uklonjen import `mualims` iz `@mekteb/shared`
   - Dodan import `useMualims` hook-a
   - Dodan poziv `useMualims` hook-a sa `organizationId`
   - Ažuriran loading state da uključi `mualimLoading`
   - Prilagođen prikaz mualima:
     - Koristi `mualim.students?.length` umjesto `mualim.studentIds.length`
     - Izvlači stepene iz učenika dinamički umjesto `stepenIds`
     - Koristi pravilne ID-ove iz baze (string format: `mualim_1`)

2. **hooks/useMualims.ts**:
   - Ažuriran `Mualim` interface da uključi `students` i `razredi` relacije
   - Dodani interfejsi `MualimStudent` i `MualimRazred`

3. **moderator/korisnik/mualim/[id]/page.tsx**:
   - Popravljen problem sa `user.role` - sada koristi `getRoleInOrganization(orgSlug)?.toLowerCase()`
   - Uklonjeni svi console.log-ovi
   - Ispravljen redirect za korisnike sa pogrešnom ulogom

4. **Popravka runtime greške na moderator/page.tsx**:
   - Na liniji 187, `r.studentIds` mogao je biti `undefined`
   - Dodano optional chaining: `(r.studentIds?.length || 0)`

5. **Ažuriranje ViewMualimProfile komponente**:
   - Uklonjen import `Mualim` i `getStudentById` iz `@mekteb/shared`
   - Kreiran lokalni `MualimForView` interface koji podržava API strukturu
   - Zamijenjeno `mualim.studentIds.map()` sa `mualim.students || []`
   - Zamijenjeno `mualim.stepenIds` sa dinamički izračunatim `uniqueStepeni`

6. **Ažuriranje moderator/korisnik/mualim/[id]/page.tsx**:
   - Dodan `students` u `mualimForView` objekt koji se prosljeđuje komponenti

### Napomene:
- Mualimi se sada učitavaju iz PostgreSQL baze preko API-ja
- ID-ovi u bazi su string format (`mualim_1`, `mualim_2`) umjesto numeričkih
- Stepeni se sada dinamički izvlače iz liste učenika koje mualim podučava

### Status: ZAVRŠENO ✓
