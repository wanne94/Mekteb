# Plan 029: Testiranje Buttona i Linkova Dashboard-a

## Cilj
Sistematično testiranje svih buttona, linkova i navigacionih elemenata u dashboard-u aplikacije Mekteb. Identifikacija broken linkova i nepostojećih stranica.

## Scope
- Dashboard stranice: dijete, moderator, mualim, roditelj
- Header komponenta
- Sve komponente koje se koriste u dashboard-ima

## TODO Lista

### 1. Analiza strukture stranica
- [ ] Kreirati mapu svih postojećih ruta u file sistemu
- [ ] Dokumentovati sve stranice po ulogama (dijete, moderator, mualim, roditelj)

### 2. Testiranje Header komponente
- [ ] Analizirati sve linkove u Header.tsx
- [ ] Provjeriti da li sve rute postoje (profil, postavke, poruke)
- [ ] Dokumentovati nalaze

### 3. Testiranje Dijete Dashboard-a
- [ ] Pročitati dijete/page.tsx
- [ ] Identificirati sve Button i Link komponente
- [ ] Provjeriti da li ciljne stranice postoje
- [ ] Testirati kviz linkove
- [ ] Dokumentovati probleme

### 4. Testiranje Moderator Dashboard-a
- [ ] Pročitati moderator/page.tsx
- [ ] Identificirati sve Button i Link komponente
- [ ] Provjeriti linkove ka razredima, roditeljstvu, stepenima
- [ ] Dokumentovati probleme

### 5. Testiranje Mualim Dashboard-a
- [ ] Pročitati mualim/page.tsx i povezane komponente (ClassesTab, MessagesTab)
- [ ] Identificirati sve navigacijske elemente
- [ ] Provjeriti linkove ka razredima, porukama, učenicima
- [ ] Dokumentovati probleme

### 6. Testiranje Roditelj Dashboard-a
- [ ] Pročitati roditelj/page.tsx
- [ ] Identificirati sve Button i Link komponente
- [ ] Provjeriti linkove ka djeci, porukama
- [ ] Dokumentovati probleme

### 7. Testiranje povezanih komponenti
- [ ] Provjeriti shared komponente (NaredniTerminCard, ProgressByStepen, itd.)
- [ ] Identificirati navigacijske elemente u njima
- [ ] Dokumentovati probleme

### 8. Kreiranje izvještaja
- [ ] Kreirati detaljan izvještaj sa svim nalazima
- [ ] Grupirati probleme po prioritetu
- [ ] Predložiti konkretna rješenja

### 9. Review
- [ ] Finalni pregled svih nalaza
- [ ] Sažetak promjena i preporuka

## Napomene
- Testiram samo postojanje stranica u file sistemu, NE pokrećem server
- Fokus na Button sa router.push() i Link sa href atributima
- Dokumentujem sve broken linkove i nepostojeće stranice
