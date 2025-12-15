# Plan 036: Višejezična podrška (Bosanski i Njemački)

## Pregled

Implementacija kompletne višejezične podrške za cijelu aplikaciju koristeći postojeći `LanguageContext` pristup. Proširenje message datoteka sa svim tekstovima iz aplikacije.

## Odluke

- ✅ Zadržati postojeći `LanguageContext` pristup (localStorage baziran)
- ✅ Samo frontend prijevodi (API poruke ostaju na bosanskom)
- ✅ Dva jezika: Bosanski (bs) i Njemački (de)

## Faze implementacije

---

## FAZA 1: Proširenje Message Datoteka ✅ ZAVRŠENO

### TODO 1.1: Dodati prijevode za Login stranicu ✅
- [x] Dodati sekciju `login` u bs.json i de.json
- [x] Stringovi: naslov, subtitle, labels, placeholders, error poruke, button tekst

### TODO 1.2: Dodati prijevode za Header/Navigaciju ✅
- [x] Dodati sekciju `header` u bs.json i de.json
- [x] Stringovi: Dashboard, Razredi, Roditeljstvo, Poruke, Profil, Postavke, Odjavi se

### TODO 1.3: Dodati prijevode za Forme ✅
- [x] Dodati sekciju `forms` u bs.json i de.json
- [x] Pokriva: CreateClassForm, EnrollStudentForm, EditProfileForms
- [x] Stringovi: labels, placeholders, validation messages, buttons

### TODO 1.4: Dodati prijevode za Dijaloge ✅
- [x] Dodati sekciju `dialogs` u bs.json i de.json
- [x] Pokriva: AssignChildDialog, AddMaterialDialog, EditMaterialDialog, ConfirmDialog, itd.

### TODO 1.5: Dodati prijevode za Dashboard komponente ✅
- [x] Dodati sekciju `dashboard` u bs.json i de.json
- [x] Pokriva: ClassesTab, QuizzesTab, MessagesTab, LearningMaterialsTab

### TODO 1.6: Dodati prijevode za zajedničke elemente ✅
- [x] Dodati sekciju `common` u bs.json i de.json
- [x] Stringovi: Spremi, Otkaži, Uredi, Obriši, Učitavanje, Greška, Uspješno, itd.

### TODO 1.7: Dodati prijevode za Moderator stranice ✅
- [x] Dodati sekciju `moderator` u bs.json i de.json
- [x] Pokriva sve moderator-specifične stranice i komponente

### TODO 1.8: Dodati prijevode za Mualim stranice ✅
- [x] Dodati sekciju `mualim` u bs.json i de.json

### TODO 1.9: Dodati prijevode za Roditelj stranice ✅
- [x] Dodati sekciju `parent` u bs.json i de.json

### TODO 1.10: Dodati prijevode za Dijete stranice ✅
- [x] Dodati sekciju `child` u bs.json i de.json

### TODO 1.11: Dodati prijevode za Kviz sistem ✅
- [x] Dodati sekciju `quiz` u bs.json i de.json

### TODO 1.12: Dodati prijevode za Super-admin stranice ✅
- [x] Dodati sekciju `superAdmin` u bs.json i de.json

---

## FAZA 2: Integracija u Komponente (U TOKU)

### TODO 2.1: Ažurirati LoginForm.tsx ✅
- [x] Importovati useLanguage hook
- [x] Zamijeniti hardkodirane stringove sa t() pozivima

### TODO 2.2: Ažurirati Header.tsx ✅
- [x] Dodati useLanguage hook
- [x] Zamijeniti navigacijske labele sa t() pozivima
- [x] Dodati LanguageSwitcher u header za admin stranice

### TODO 2.3: Ažurirati CreateClassForm.tsx ✅
- [x] Implementirati t() za sve labele i poruke

### TODO 2.4: Ažurirati EnrollStudentForm.tsx ✅
- [x] Implementirati t() za sve labele i poruke

### TODO 2.5: Ažurirati AssignChildToParentDialog.tsx ✅
- [x] Implementirati t() za sve labele i poruke

### TODO 2.6: Ažurirati AddMaterialDialog.tsx i EditMaterialDialog.tsx
- [x] AddMaterialDialog.tsx implementiran
- [ ] EditMaterialDialog.tsx (preostalo)

### TODO 2.7: Ažurirati ClassesTab.tsx
- [ ] Implementirati t() za sve labele i poruke

### TODO 2.8: Ažurirati QuizzesTab.tsx
- [ ] Implementirati t() za sve labele i poruke

### TODO 2.9: Ažurirati CreateQuizDialog.tsx
- [ ] Implementirati t() za sve labele i poruke

### TODO 2.10: Ažurirati MessagesTab.tsx
- [ ] Implementirati t() za sve labele i poruke

### TODO 2.11: Ažurirati LearningMaterialsTab.tsx
- [ ] Implementirati t() za sve labele i poruke

### TODO 2.12: Ažurirati StudentAdvanceButton.tsx
- [ ] Implementirati t() za sve labele i poruke

### TODO 2.13: Ažurirati EditStudentDialog.tsx
- [ ] Implementirati t() za sve labele i poruke

### TODO 2.14: Ažurirati ChangeClassDialog.tsx
- [ ] Implementirati t() za sve labele i poruke

### TODO 2.15: Ažurirati NajaviOdsustvoDialog.tsx
- [ ] Implementirati t() za sve labele i poruke

### TODO 2.16: Ažurirati ConfirmDialog.tsx
- [ ] Implementirati t() za default tekstove

### TODO 2.17: Ažurirati Moderator stranice
- [ ] page.tsx, razredi/page.tsx, roditeljstvo/page.tsx, alumni/page.tsx, praznici/page.tsx, itd.

### TODO 2.18: Ažurirati Mualim stranice
- [ ] page.tsx, poruke/page.tsx, razred/[id]/page.tsx, profil/page.tsx

### TODO 2.19: Ažurirati Roditelj stranice
- [ ] page.tsx, poruke/page.tsx, profil/page.tsx

### TODO 2.20: Ažurirati Dijete stranice
- [ ] page.tsx, kviz/page.tsx, profil/page.tsx

### TODO 2.21: Ažurirati Super-admin stranice
- [ ] page.tsx, organizations/page.tsx, users/page.tsx

---

## FAZA 3: LanguageSwitcher za Admin Panel

### TODO 3.1: Dodati LanguageSwitcher u Header komponentu
- [ ] Importovati LanguageSwitcher komponentu
- [ ] Pozicionirati u header (desktop i mobile verzija)

### TODO 3.2: Osigurati da LanguageProvider obuhvata cijelu aplikaciju
- [ ] Provjeriti layout.tsx da LanguageProvider wrap-a sve stranice

---

## FAZA 4: Progress Labels (Lekcije)

### TODO 4.1: Kreirati prijevode za nazive lekcija po stepenima
- [ ] Dodati sekciju `lessons` u bs.json i de.json
- [ ] Stepen 1: Šehadet, Fatiha, Sura Ihlas, itd.
- [ ] Stepen 2: Harf Elif, Ba, Ta, itd.
- [ ] Stepen 3: Stranica 1-50
- [ ] Stepen 4: Makharidž, Sifati harfova, itd.

### TODO 4.2: Ažurirati progress.ts da koristi prijevode
- [ ] Modificirati getProgressItems funkciju da prima locale parametar
- [ ] Ili koristiti t() hook gdje se poziva

---

## FAZA 5: Testiranje i Finalizacija

### TODO 5.1: Testirati sve stranice na bosanskom jeziku
- [ ] Provjeriti da svi tekstovi rade ispravno

### TODO 5.2: Testirati sve stranice na njemačkom jeziku
- [ ] Provjeriti da svi prijevodi rade ispravno

### TODO 5.3: Provjeriti localStorage persistenciju
- [ ] Jezik ostaje sačuvan nakon refresh-a

### TODO 5.4: Provjeriti responsive prikaz LanguageSwitcher-a
- [ ] Desktop i mobile verzije

---

## Procjena obima

| Kategorija | Broj stringova | Status |
|------------|----------------|--------|
| Login | ~15 | Čeka |
| Header/Nav | ~10 | Čeka |
| Forme | ~50 | Čeka |
| Dijalozi | ~40 | Čeka |
| Dashboard | ~30 | Čeka |
| Common | ~20 | Čeka |
| Moderator | ~25 | Čeka |
| Mualim | ~15 | Čeka |
| Roditelj | ~15 | Čeka |
| Dijete | ~15 | Čeka |
| Kviz | ~20 | Čeka |
| Super-admin | ~10 | Čeka |
| Lekcije | ~115 | Čeka |
| **UKUPNO** | **~380** | **Čeka** |

## Komponente za ažuriranje

| Kategorija | Komponente |
|------------|------------|
| Layout | Header.tsx, HomeHeader.tsx |
| Login | LoginForm.tsx, login/page.tsx |
| Forme | CreateClassForm.tsx, EnrollStudentForm.tsx, EditMualimProfileForm.tsx, EditParentProfileForm.tsx |
| Dijalozi | AssignChildToParentDialog.tsx, AddMaterialDialog.tsx, EditMaterialDialog.tsx, NajaviOdsustvoDialog.tsx, ChangeClassDialog.tsx, EditStudentDialog.tsx, ConfirmDialog.tsx, CreateQuizDialog.tsx |
| Dashboard | ClassesTab.tsx, QuizzesTab.tsx, MessagesTab.tsx, LearningMaterialsTab.tsx, StudentAdvanceButton.tsx, AvailableStudentsCard.tsx |
| Stranice | 20+ stranica u org/[orgSlug]/ direktoriju |

---

## Review sekcija

### Sažetak promjena

**Faza 1 - ZAVRŠENA:**
- Prošireni bs.json sa ~400+ prijevoda (od ~258 na ~920 linija)
- Prošireni de.json sa odgovarajućim njemačkim prijevodima
- Dodane sekcije: login, header, common, forms, dialogs, dashboard, moderator, mualim, parent, child, quiz, superAdmin, validation, errors, lessons

**Faza 2 - DJELOMIČNO ZAVRŠENA:**
- ✅ LoginForm.tsx - svi stringovi prevedeni
- ✅ Header.tsx - navigacija + LanguageSwitcher dodan (desktop i mobile)
- ✅ CreateClassForm.tsx - labele, placeholderi, validacija
- ✅ EnrollStudentForm.tsx - svi koraci forme (3 koraka)
- ✅ AssignChildToParentDialog.tsx - sve labele i poruke
- ✅ AddMaterialDialog.tsx - svi tipovi materijala

**Faza 3 - ZAVRŠENA:**
- LanguageSwitcher komponenta već postojala
- Dodan u Header za desktop i mobile verziju
- LanguageProvider već obuhvata cijelu aplikaciju

### Važne napomene
- Sistem prijevoda koristi postojeći LanguageContext (localStorage baziran)
- Jezik se bira putem zastavica (BS/DE) u headeru
- API poruke ostaju na bosanskom (samo frontend prijevodi)
- Preostale komponente će nastaviti prikazivati bosanske stringove dok se ne integriraju

### Komponente sa završenom integracijom
1. LoginForm.tsx
2. Header.tsx (sa LanguageSwitcher)
3. CreateClassForm.tsx
4. EnrollStudentForm.tsx
5. AssignChildToParentDialog.tsx
6. AddMaterialDialog.tsx

### Sljedeći koraci (preostalo za Fazu 2)
- EditMaterialDialog.tsx
- ClassesTab.tsx, QuizzesTab.tsx, CreateQuizDialog.tsx
- MessagesTab.tsx, LearningMaterialsTab.tsx
- StudentAdvanceButton.tsx, EditStudentDialog.tsx, ChangeClassDialog.tsx
- NajaviOdsustvoDialog.tsx, ConfirmDialog.tsx
- Sve page.tsx datoteke u org/[orgSlug]/ direktoriju
