# Plan 054: Prosirenje Profil taba za DIJETE u mobile aplikaciji

## Analiza

Profil tab vec postoji na lokaciji `apps/mobile/app/(app)/(tabs)/profil.tsx` sa solidnom implementacijom.

### Sto vec postoji:
- Header sekcija (Avatar, ime, email, stepen badge)
- Napredak sekcija (ukupan progress, broj zavrsenih lekcija)
- Progress bar
- Settings sekcija (Obavjestenja, Pomoc, O aplikaciji)
- Logout dugme sa confirmation alertom
- RefreshControl za pull-to-refresh

### Sto nedostaje prema zahtjevima:
1. **Badge-ovi sekcija** - Lista osvojenih badge-ova sa ikonama
2. **Statistika sekcija** - Broj zavrsenih kvizova, prosjecan score
3. **Komponente u `components/dijete/` folderu** - Zahtjev trazi separatne komponente

## TODO Lista

- [ ] 1. Kreirati folder `apps/mobile/components/dijete/`
- [ ] 2. Kreirati `ProfileHeader.tsx` komponentu
- [ ] 3. Kreirati `ProgressCard.tsx` komponentu
- [ ] 4. Kreirati `BadgesList.tsx` komponentu sa badge ikonama
- [ ] 5. Kreirati `StatsCard.tsx` komponentu za kviz statistike
- [ ] 6. Kreirati index.ts export fajl za komponente
- [ ] 7. Azurirati `profil.tsx` da koristi nove komponente i dodati Badge/Stats sekcije

## Badge ikone mapiranje:
- ustrajnost: trophy icon
- marljivost: star icon
- pomocnik: users icon
- najbolji_ucenik: award icon

## Napomene
- Koristim NativeWind/Tailwind za styling
- Komponente trebaju biti reusable
- Zadrzavam postojecu funkcionalnost
