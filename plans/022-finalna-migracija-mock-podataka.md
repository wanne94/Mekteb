# Plan: Finalna Migracija Mock Podataka na API/Hooks

## Cilj
Ukloniti sve preostale direktne pozive mock funkcija iz `@mekteb/shared` paketa i zamijeniti ih sa API pozivima kroz postojeće hooks-e.

---

## Analiza Trenutnog Stanja

### Pronađene stranice koje još koriste mock podatke:

| Prioritet | Stranica | Mock funkcije |
|-----------|----------|---------------|
| HIGH | `mualim/ucenik/[id]/page.tsx` | `getStudentById`, `getParentById`, `getMualimById`, `updateStudentProgress`, `addStudentNote`, `addNewMessage` |
| HIGH | `dijete/profil/page.tsx` | `getStudentById`, `getUnreadStudentNotes`, `markNoteAsRead` |
| HIGH | `dijete/profil/uredi/page.tsx` | `getStudentById`, `updateStudentProfileImage` |
| HIGH | `roditelj/profil/page.tsx` | `getParentById` |
| HIGH | `roditelj/profil/uredi/page.tsx` | `getParentById`, `updateParent`, `updateParentProfileImage` |
| HIGH | `roditelj/dijete/[id]/page.tsx` | `getStudentById` + ostale |
| HIGH | `roditelj/dijete/[id]/uredi/page.tsx` | `getStudentById`, `updateStudent` |
| HIGH | `mualim/profil/page.tsx` | `getMualimById` |
| HIGH | `mualim/profil/uredi/page.tsx` | `getMualimById`, `updateMualim` |
| MEDIUM | `moderator/profil/page.tsx` | `getAdminById` |
| MEDIUM | `moderator/profil/uredi/page.tsx` | `getAdminById`, `updateAdmin` |
| MEDIUM | `roditelj/poruke/page.tsx` | `getMessagesForParent`, `markMessageAsRead` |
| MEDIUM | `roditelj/poruka/nova/page.tsx` | `sendMessageToMualim` |
| MEDIUM | `mualim/poruke/page.tsx` | `getMessagesForMualim` |
| LOW | `components/AboutSection.tsx` | `students`, `mualims`, `razredi` (za statistiku) |
| LOW | `components/CreateClassForm.tsx` | `mualims` lista |
| LOW | `lib/auth/session.ts` | `getUserById` |

---

## TODO Lista

### Faza 1: Profil Stranice (Dijete/Učenik)
- [ ] 1.1 Migrirati `dijete/profil/page.tsx` na useStudents hook
- [ ] 1.2 Migrirati `dijete/profil/uredi/page.tsx` na useStudents hook
- [ ] 1.3 Kreirati API endpoint za notes (`/api/notes`) ako ne postoji
- [ ] 1.4 Kreirati `useNotes` hook za rad sa napomenama

### Faza 2: Profil Stranice (Roditelj)
- [ ] 2.1 Migrirati `roditelj/profil/page.tsx` na useParents hook
- [ ] 2.2 Migrirati `roditelj/profil/uredi/page.tsx` na useParents hook
- [ ] 2.3 Migrirati `roditelj/dijete/[id]/page.tsx` na useStudents hook
- [ ] 2.4 Migrirati `roditelj/dijete/[id]/uredi/page.tsx` na useStudents hook

### Faza 3: Profil Stranice (Mualim)
- [ ] 3.1 Migrirati `mualim/profil/page.tsx` na useMualims hook
- [ ] 3.2 Migrirati `mualim/profil/uredi/page.tsx` na useMualims hook
- [ ] 3.3 Migrirati `mualim/ucenik/[id]/page.tsx` na hooks (useStudents, useParents, useMualims)

### Faza 4: Profil Stranice (Moderator/Admin)
- [ ] 4.1 Kreirati `useAdmins` hook ako ne postoji
- [ ] 4.2 Migrirati `moderator/profil/page.tsx` na useAdmins hook
- [ ] 4.3 Migrirati `moderator/profil/uredi/page.tsx` na useAdmins hook

### Faza 5: Poruke Sistem
- [ ] 5.1 Provjeriti/kreirati API endpoint za poruke
- [ ] 5.2 Migrirati `roditelj/poruke/page.tsx` na useMessages hook
- [ ] 5.3 Migrirati `roditelj/poruka/nova/page.tsx` na useMessages hook
- [ ] 5.4 Migrirati `mualim/poruke/page.tsx` na useMessages hook

### Faza 6: Komponente
- [ ] 6.1 Migrirati `ViewStudentProfile.tsx` - ukloniti getMualimById
- [ ] 6.2 Migrirati `ViewParentProfile.tsx` - ukloniti getStudentById
- [ ] 6.3 Migrirati `AboutSection.tsx` - koristiti API za statistiku
- [ ] 6.4 Migrirati `CreateClassForm.tsx` - koristiti useMualims hook

### Faza 7: Auth i Čišćenje
- [ ] 7.1 Migrirati `lib/auth/session.ts` - koristiti API/bazu direktno
- [ ] 7.2 Ukloniti nekorištene mock fajlove iz `packages/shared/src/data/`
- [ ] 7.3 Ažurirati exporte u `packages/shared/src/data/index.ts`

### Faza 8: Testiranje i Finalizacija
- [ ] 8.1 Testirati sve migrirane stranice
- [ ] 8.2 Provjeriti da nema grešaka u konzoli
- [ ] 8.3 Pokrenuti E2E testove

---

## Postojeći Hooks (koje možemo koristiti)

| Hook | Lokacija | Funkcionalnosti |
|------|----------|-----------------|
| `useStudents` | `hooks/useStudents.ts` | CRUD operacije za učenike |
| `useParents` | `hooks/useParents.ts` | CRUD operacije za roditelje |
| `useMualims` | `hooks/useMualims.ts` | CRUD operacije za mualime |
| `useRazredi` | `hooks/useRazredi.ts` | CRUD operacije za razrede |
| `useMessages` | `hooks/useMessages.ts` | Poruke sistem |
| `useNotes` | `hooks/useNotes.ts` | Napomene sistem |
| `useAuth` | `hooks/useAuth.ts` | Autentifikacija |

---

## Napomene

- Svi API endpoint-i već postoje u `apps/web/app/api/`
- Hooks su već implementirani i koriste te API endpoint-e
- Migracija je uglavnom zamjena direktnih mock poziva sa hook pozivima
- Za neke stranice možda treba dodati loading/error stanja

---

## Review

*Popuniti nakon završetka migracije*
