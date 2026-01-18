# Detaljne Razlike: Dashboard Funkcionalnosti (Web vs Mobile)

**Datum**: 2026-01-18

---

## DIJETE Dashboard

### Web Dashboard (`apps/web/app/org/[orgSlug]/dijete/page.tsx`)

**Sekcije:**
1. ✅ Dobrodošlica sa punim datumom
2. ✅ **MOJ NAPREDAK** - Kompletan progress po SVIM stepenima
   - Koristi `ProgressByStepen` komponentu
   - Prikazuje SVE lekcije grupirane po stepenima
   - Detaljan prikaz sa brojem materijala
3. ✅ **KVIZOVI** - `AvailableQuizzes` komponenta
   - Kompletna lista dostupnih kvizova
   - Filter po statusu
4. ✅ **MOJ RAZRED**
   - Razred info (naziv, stepen, mualim, broj učenika)
   - **LISTA DRUGOVA** - Svi drugovi u razredu sa imenima i stepenom
5. ✅ **NAPOMENE OD MUALIMA**
   - SVE nepročitane napomene (full list)
   - Kategorije: Progress, Behavior, General (sa ikonama)
   - Mark as Read button za svaku napomenu
   - Vremenska oznaka (timeAgo format)
   - Detaljni prikaz sa borderima i background colorom
6. ✅ Back button

### Mobile Dashboard (`apps/mobile/app/(app)/(dijete)/index.tsx`)

**Sekcije:**
1. ✅ Dobrodošlica + datum
2. ⚠️ **Moj napredak** - SAMO TRENUTNI STEPEN (jednostavna kartica)
   - Prikazuje samo completed/total za trenutni stepen
   - Nema detalje po svim stepenima
   - Nema materijale
3. ✅ **Quick Actions** (2 kartice sa ikonama)
   - Lekcije + "preostalo" count
   - Kvizovi + "dostupno" count
4. ⚠️ **Dostupni kvizovi** - PREVIEW (max 2 kviza)
   - "Vidi sve" link
5. ⚠️ **Moj razred** - Jednostavnija kartica
   - Razred info
   - Mualim info sa ikonom
   - ❌ **NEMA liste drugova**
6. ⚠️ **Napomene od mualima** - PREVIEW (max 3 napomene)
   - Samo first 3
   - Kategorije sa ikonama
   - "Označi pročitano" link
7. ✅ **Poruke preview** - Link ka inbox-u
8. ✅ Logout button

### ❌ Kritične Razlike - DIJETE Dashboard

| Funkcionalnost | Web | Mobile | Impact | Akcija |
|----------------|-----|--------|--------|--------|
| **Progress Display** | SVE stepeni detaljno | Samo trenutni stepen | 🔴 Visok | Mobile treba ProgressByStepen komponentu |
| **Lista drugova** | ✅ Prikazuje sve | ❌ Ne prikazuje | 🔴 Visok | Dodati listu drugova u Mobile |
| **Napomene** | Sve nepročitane | Preview (3) | ⚠️ Srednji | Prihvatljivo - ima link ka punoj listi? |
| **Kvizovi** | Puna lista | Preview (2) | ⚠️ Srednji | Prihvatljivo - ima "Vidi sve" |
| **Quick Actions** | ❌ Nema | ✅ Ima kartice | ℹ️ Dizajn | Mobile bolji UX |
| **Poruke preview** | ❌ Nema | ✅ Ima link | ℹ️ Dizajn | Mobile bolji UX |

---

## RODITELJ Dashboard

### Web Dashboard (`apps/web/app/org/[orgSlug]/roditelj/page.tsx`)

**Sekcije:**
1. ✅ Page Header (Title + Subtitle)
2. ✅ **MOJA DJECA** - Grid layout (2-3 kolone)
   - Child card sa:
     - ✅ Status badge ("Odličan učenik" ako progress >= 80%)
     - ✅ Ime + Stepen (lokalizirani nazivi)
     - ✅ Total Progress sa progress barom
     - ✅ Mualim ime
     - ✅ **View Details button**
     - ✅ **Report Absence button** (sa ikonom + crveni stil)
3. ✅ **NAJAVA ODSUSTVA** - Kompletna sekcija
   - ✅ Lista SVIH odsustva (Najavljeno + Evidentirano)
   - ✅ Status badge (yellow = Najavljeno, green = Evidentirano)
   - ✅ Delete button (samo za Najavljeno)
   - ✅ Razlog display
   - ✅ Formatiran datum
   - ✅ Empty state sa ikonom i hint tekstom
4. ✅ **NajaviOdsustvoDialog** - Dialog komponenta
   - ✅ Dropdown za izbor djeteta
   - ✅ Date picker
   - ✅ Razlog textarea (optional)
   - ✅ Preselected child ako se klikne iz child card-a
5. ✅ **PORUKE OD MUALIMA** - Kompletna sekcija
   - ✅ Lista prvih 5 poruka
   - ✅ Unread count badge u headeru
   - ✅ Read/Unread indicator (plava tačka)
   - ✅ Title + Content (line-clamp-2)
   - ✅ DateTime sa lokalizacijom
   - ✅ "New" badge za nepročitane
   - ✅ "All Messages" button
6. ✅ Back button

### Mobile Dashboard (`apps/mobile/app/(app)/(roditelj)/(tabs)/index.tsx`)

**Sekcije:**
1. ✅ Dobrodošlica (Esselamu alejkum + Ime roditelja)
2. ⚠️ **Quick Stats** - 2 kartice
   - ✅ Broj djece (dinamički)
   - 🔴 **"Na čekanju" hardcoded = 1** (BUG!)
3. ✅ **Brze akcije** - 2 kartice
   - ✅ Najavi odsustvo (link na novo odsustvo screen)
   - ✅ Poruka mualim-u (link na poruke)
4. ⚠️ **Vaša djeca** - Lista (nije grid)
   - Child card sa:
     - ✅ Avatar sa inicijalima
     - ✅ Ime + Stepen + Mualim ime
     - ✅ Progress procenat (desni ugao)
     - ✅ Progress bar (na dnu)
     - ❌ **NEMA View Details button**
     - ❌ **NEMA Report Absence button**
     - ❌ **NEMA Status badge**
     - ✅ Card je touchable (ide na child details)
   - ✅ Empty state
5. ❌ **NEMA ODSUSTVA sekcije**
6. ❌ **NEMA PORUKE sekcije**
7. ✅ Logout button

### ❌ Kritične Razlike - RODITELJ Dashboard

| Funkcionalnost | Web | Mobile | Impact | Akcija |
|----------------|-----|--------|--------|--------|
| **Odsustva sekcija** | ✅ Prikazuje sve | ❌ Ne prikazuje | 🔴 KRITIČNO | Dodati preview odsustva na dashboard |
| **Poruke sekcija** | ✅ Prikazuje prvih 5 | ❌ Ne prikazuje | 🔴 KRITIČNO | Dodati preview poruka na dashboard |
| **"Na čekanju" stat** | ✅ Dinamički | 🔴 Hardcoded "1" | 🔴 BUG | Fix - dohvatiti pravi broj iz API |
| **Child Card - View Details** | ✅ Ima button | ❌ Nema button | ⚠️ Srednji | Card je touchable, prihvatljivo |
| **Child Card - Report Absence** | ✅ Ima button | ❌ Nema button | 🔴 Visok | Dodati Report Absence button |
| **Child Card - Status Badge** | ✅ "Odličan učenik" | ❌ Nema | ℹ️ Nizak | Nice to have |
| **Quick Stats kartice** | ❌ Nema | ✅ Ima | ℹ️ Dizajn | Mobile dobar UX |
| **Brze akcije kartice** | ❌ Nema | ✅ Ima | ℹ️ Dizajn | Mobile dobar UX |

---

## Sažetak Kritičnih Razlika

### 🔴 PRIORITET 1 - Blocker za Production

#### DIJETE Dashboard:
1. **Progress Display** - Mobile prikazuje samo trenutni stepen, ne SVE stepene
   - **Impact**: Korisnik ne vidi kompletan napredak
   - **Fix**: Implementirati ProgressByStepen ili sličnu komponentu za mobile

2. **Lista drugova u razredu** - Mobile ne prikazuje drugove
   - **Impact**: Učenik ne zna ko je sa njim u razredu
   - **Fix**: Dodati listu drugova na mobile dashboard

#### RODITELJ Dashboard:
1. **Odsustva sekcija** - Mobile dashboard NE prikazuje odsustva
   - **Impact**: Roditelj ne vidi najave odsustva na glavnoj stranici
   - **Fix**: Dodati preview odsustva (npr. prvih 3-5) na dashboard

2. **Poruke sekcija** - Mobile dashboard NE prikazuje poruke
   - **Impact**: Roditelj ne vidi nove poruke od mualima
   - **Fix**: Dodati preview poruka (npr. prvih 3-5) na dashboard

3. **"Na čekanju" stat** - Hardcoded "1" umjesto pravog broja
   - **Impact**: Netačni podaci prikazani korisniku
   - **Fix**: Dohvatiti pravi broj pending odsustva iz API

4. **Report Absence button** - Nema na child card-u
   - **Impact**: Korisnik mora ići na Brze akcije da najavi odsustvo
   - **Fix**: Dodati Report Absence button na svaki child card

### ⚠️ PRIORITET 2 - Važno

#### DIJETE Dashboard:
- **Napomene preview** - Mobile prikazuje samo 3, Web sve
  - Prihvatljivo ako postoji link ka full listi napomena

#### RODITELJ Dashboard:
- **Child Card - View Details button** - Nema explicit button
  - Prihvatljivo jer card je touchable i ide na details

### ℹ️ PRIORITET 3 - Nice to Have

- **Status badge** za odličnog učenika (Web ima, Mobile nema)
- **Quick Actions/Stats** kartice (Mobile ima bolji UX)

---

## Preporuke

### Za Mobile App - DIJETE Dashboard:
1. ✅ Zadržati Quick Actions kartice (dobar UX)
2. ✅ Zadržati Poruke preview link
3. 🔴 Dodati kompletan Progress Display (ProgressByStepen ili ekvivalent)
4. 🔴 Dodati listu drugova u razredu
5. ⚠️ Razmotriti full list napomena umjesto preview-a

### Za Mobile App - RODITELJ Dashboard:
1. 🔴 Dodati Odsustva preview sekciju (prvih 3-5)
2. 🔴 Dodati Poruke preview sekciju (prvih 3-5)
3. 🔴 Fix "Na čekanju" stat - dohvatiti iz API
4. 🔴 Dodati Report Absence button na child card
5. ℹ️ Razmotriti Status badge za odličnog učenika

---

**Zaključak:**

Mobile aplikacija ima **bolji UX** sa Quick Actions i Stats karticama, ali **nedostaju kritične preview sekcije** (Odsustva i Poruke za roditelja, kompletan Progress i Lista drugova za dijete) koje čine dashboard manje informativnim od web verzije.

**Prioritet:** Implementirati Odsustva i Poruke preview sekcije za roditelja, kao i kompletan Progress i Listu drugova za dijete.
