# Plan: Omogućavanje login stranice sa postojećim cookie-em

## Problem
Kada korisnik ima postojeći cookie (sesiju) i klikne na "Prijava", ništa se ne dešava jer middleware automatski redirecta sa `/login` na home page.

## Rješenje
1. [x] Ukloniti automatski redirect sa login stranice u middleware-u
2. [x] Dodati opciju za odjavu na LoginForm ako je korisnik već ulogovan

## Implementacija

### 1. Middleware izmjena
- Ukloniti redirect logiku za login stranicu kada je korisnik ulogovan
- Dozvoliti pristup /login stranici svima

### 2. LoginForm izmjena
- Dodati provjeru da li je korisnik već ulogovan
- Prikazati informaciju o trenutnom korisniku i dugme za odjavu
- Omogućiti izbor novog korisnika

## Review

### Promjene:

1. **middleware.ts** - Uklonjen redirect sa `/login` stranice kada je korisnik već ulogovan. Sada svi mogu pristupiti login stranici.

2. **LoginForm.tsx** - Dodano:
   - Import `useSession` i `signOut` iz next-auth/react
   - Import ikona `LogOut` i `User` iz lucide-react
   - State `isLoggingOut` za praćenje statusa odjave
   - Funkcija `handleLogout()` za odjavu korisnika
   - Alert komponenta koja prikazuje trenutno ulogovanog korisnika sa dugmetom "Odjavi se"

### Kako sada radi:
- Korisnik može pristupiti `/login` stranici čak i ako je već ulogovan
- Na login stranici se prikazuje plava poruka sa imenom/emailom trenutnog korisnika
- Korisnik može kliknuti "Odjavi se" da se odjavi i izabere novog korisnika
- Alternativno, može direktno kliknuti na jednu od quick login opcija (novi login će zamijeniti staru sesiju)
