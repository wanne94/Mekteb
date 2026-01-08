# Plan 043: CORS Konfiguracija za React Native Mobile App

## Cilj
Omoguciti React Native/Expo mobilnoj aplikaciji da pristupa postojecem Next.js API-ju kroz CORS konfiguraciju.

## TODO Lista

- [ ] 1. Azuriraj `next.config.ts` - dodaj CORS headers za mobile origine
- [ ] 2. Azuriraj `middleware.ts` - handle OPTIONS preflight requests za CORS
- [ ] 3. Kreiraj `/apps/web/app/api/mobile/sync/route.ts` - endpoint za offline sync

## Detalji implementacije

### 1. next.config.ts CORS Headers
Dodati headers za:
- `exp://` - Expo Go development
- `mekteb://` - Custom scheme za production
- `http://localhost:8081` - Metro bundler
- `http://localhost:19006` - Expo web
- Wildcard za Expo Go IP adrese

### 2. middleware.ts CORS Handling
- Handle OPTIONS requests za CORS preflight
- Osigurati da mobile auth tokeni prolaze

### 3. Mobile Sync Endpoint
- GET endpoint za delta sync lekcija
- Podrska za `lastModified` timestamp
- Vraća samo promijenjene podatke

## Reference fajlovi
- `/apps/web/next.config.ts`
- `/apps/web/middleware.ts`
- `/apps/web/auth.config.edge.ts`
