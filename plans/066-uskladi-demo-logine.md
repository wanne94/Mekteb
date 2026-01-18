# Plan 066: Uskladi demo logine između web i mobile

## Problem
- Quick login dugmad na webu i mobileu koriste različite emailove
- Ti emailovi ne postoje u bazi (seed podacima)
- Nema MODERATOR korisnika u demo podacima

## Stvarni korisnici u bazi (seed):
| Uloga | Email | Lozinka |
|-------|-------|---------|
| Admin | admin@demo.ba | Demo123! |
| Mualim | mualim@demo.ba | Demo123! |
| Mualim | amina@demo.ba | Demo123! |
| Roditelj | emir@demo.ba | Demo123! |
| Dijete | ahmed.dijete@demo.ba | Demo123! |

## TODO

- [ ] 1. Dodati MODERATOR korisnika u `packages/shared/src/data/multitenancy/users.ts`
- [ ] 2. Dodati MODERATOR membership u `packages/shared/src/data/multitenancy/memberships.ts`
- [ ] 3. Ažurirati web `LoginForm.tsx` - quick login da koristi stvarne emailove
- [ ] 4. Ažurirati mobile `login.tsx` - quick login da koristi stvarne emailove
- [ ] 5. Pokrenuti `prisma db seed` da se ažurira baza

## Novi demo korisnici (usklađeni):
| Uloga | Email | Lozinka |
|-------|-------|---------|
| Admin | admin@demo.ba | Demo123! |
| Moderator | moderator@demo.ba | Demo123! | ← NOVO
| Mualim | mualim@demo.ba | Demo123! |
| Roditelj | emir@demo.ba | Demo123! |
| Dijete | ahmed.dijete@demo.ba | Demo123! |

---

## Review
(Nakon završetka)
