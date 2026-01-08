# Plan 005: Auth Flow i Login Ekran za Mobile Aplikaciju

## Zadatak
Implementirati auth flow i login ekran za Expo mobile aplikaciju sa:
- Auth layout bez headera
- Login forma sa email, password, organization ID
- React Hook Form + Zod validacija
- Integracija sa postojecim authStore

## Analiza
- **Postojeci authStore**: `login(user, token, organizationId)` metoda prima vec parsirane podatke
- **API client**: `api.post()` za HTTP pozive
- **UI komponente**: Button, Input, Card vec postoje
- **Routing**: Expo Router file-based, index.tsx vec radi redirect na `/(auth)/login`

## TODO Lista

- [ ] 1. Instalirati @hookform/resolvers za Zod integraciju sa React Hook Form
- [ ] 2. Kreirati `/apps/mobile/app/(auth)/_layout.tsx` - Stack layout za auth screens
- [ ] 3. Kreirati `/apps/mobile/app/(auth)/login.tsx` - Login ekran sa formom i validacijom
- [ ] 4. Testirati login flow (manualno)

## Fajlovi za Kreiranje
1. `/apps/mobile/app/(auth)/_layout.tsx`
2. `/apps/mobile/app/(auth)/login.tsx`

## Tehnicke Odluke
- Koristiti `react-hook-form` sa `zodResolver` za validaciju
- API poziv direktno u login komponenti (ne u authStore jer authStore.login prima vec parsirane podatke)
- Error handling sa try/catch i prikaz greske u UI
- KeyboardAvoidingView za iOS keyboard handling
