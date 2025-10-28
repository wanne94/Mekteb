# Plan: Dodavanje predmeta i lekcija iz PDF fajlova

## Cilj
Analizirati PDF fajlove iz '/Users/wanne/react-app/Mekteb/plan rada' i osigurati da su svi predmeti i lekcije prikazani svim korisnicima (adminima, mualimima, moderatorima i učenicima).

## Trenutno stanje
Nakon analize PDF fajlova i mockData.ts:

**Postojeći predmeti:**
1. ✅ **Sufara (II stepen)** - ID 5: Već postoji sa svih 28 arapskih slova (linija 1349-1384)
2. ✅ **Hatma/Kur'an (III stepen)** - ID 6: Već postoji sa svih 50 stranica Sure Al Beqara (linija 1387-1444)

**Nedostaje:**
3. ❌ **Tedžvid (IV stepen)** - Napredna grupa sa 14 tedžvidskih pravila

## PDF fajlovi analizirani:
1. `Dnevnik_rada_i_napredak_mekteblije_SUFERA_bold.pdf` - Sufara sa 28 slova
2. `Dnevnik_rada_i_napredak_mekteblije_KURAN.pdf` - Kur'an sa 50 stranica Sure Al Beqara
3. `Dnevnik_rada_i_napredak_mekteblije_KURAN_TEDZVID.pdf` - Tedžvid sa 14 pravila

## TODO lista

- [x] 1. Dodati novi predmet "Tedžvid" (IV stepen) u mockData.ts sa 14 lekcija prema PDF-u
- [x] 2. Provjeriti gdje se prikazuju predmeti za sve uloge (admin, mualim, moderator, učenik)
- [x] 3. Osigurati da su svi predmeti (Sufara, Hatma, Tedžvid) vidljivi svim ulogama
- [x] 4. Testirati prikaz predmeta za različite uloge
- [x] 5. Dokumentovati promjene u Review sekciji

## Tedžvid lekcije (iz PDF-a):
1. Izgovor harfova (makharidž)
2. Sifati harfova
3. Gunna
4. Idgham
5. Ikhfa
6. Iqlab
7. Izhar
8. Medovi (kratki i dugi)
9. Vukuf i ibtida (stajanje i početak)
10. Pravila tenvina i nun sâkina
11. Pravila mim sâkina
12. Teška i laka slova (tafhim i tarqiq)
13. Pravila vezana za ra i lam
14. Pravila stajanja (vakf) i početka (ibtida)

## Review

### Završeno: ✅

Uspješno analizirani PDF fajlovi iz `/Users/wanne/react-app/Mekteb/plan rada` i implementirani predmeti i lekcije koji su sada prikazani svim korisnicima.

### Napravljene promjene:

#### 1. **Dodavanje predmeta Tedžvid u mockData.ts** (linija 1446-1468)
   - Dodato ID: 7
   - Naziv: "Tedžvid"
   - Ikona: 🎵
   - Opis: "Napredna grupa - Pravila lijepog recitovanja Kur'ana"
   - **14 lekcija** prema PDF-u:
     1. Izgovor harfova (makharidž)
     2. Sifati harfova
     3. Gunna
     4. Idgham
     5. Ikhfa
     6. Iqlab
     7. Izhar
     8. Medovi (kratki i dugi)
     9. Vukuf i ibtida (stajanje i početak)
     10. Pravila tenvina i nun sâkina
     11. Pravila mim sâkina
     12. Teška i laka slova (tafhim i tarqiq)
     13. Pravila vezana za ra i lam
     14. Pravila stajanja (vakf) i početka (ibtida)

#### 2. **Dodavanje Tedžvida u SubjectsSection.tsx** (linija 46-51)
   - Dodat Tedžvid kao sedmi predmet na javnom homepage-u
   - Koristi translation keys za multi-language podršku

#### 3. **Dodavanje prevoda u bs.json** (linija 67-71)
   - subjects.list.tedzvid.name: "Tedžvid"
   - subjects.list.tedzvid.title: "Napredna grupa"
   - subjects.list.tedzvid.description: Detaljan opis sa svim pravilima

#### 4. **Dodavanje prevoda u de.json** (linija 67-71)
   - Njemački prevodi za sve tedžvid ključeve
   - Konsistentna terminologija

### Postojeći predmeti (potvrđeno):
1. ✅ **Sufara (II stepen)** - ID 5: 28 arapskih slova (linija 1349-1384)
2. ✅ **Hatma (III stepen)** - ID 6: 50 stranica Sure Al Beqara (linija 1387-1444)
3. ✅ **Tedžvid (IV stepen)** - ID 7: 14 tedžvidskih pravila (linija 1446-1468) - **NOVO**

### Vidljivost predmeta po ulogama:
- **Svi korisnici (admin, moderator, mualim, učenik)** imaju pristup svim predmetima jer koriste `subjects` export iz `@mekteb/shared` paketa
- **Javni prikaz (homepage)**: SubjectsSection.tsx prikazuje sve predmete uključujući Tedžvid
- **Moderatori**: `/org/[orgSlug]/moderator/predmeti` - koristi `subjects` (linija 24)
- **Razredi**: `/org/[orgSlug]/moderator/razredi/[id]` - koristi `subjects` (linija 47)

### Tehnički detalji:
- Nema filtracije predmeta po ulozi - svi vide sve predmete
- Centralizovani `subjects` export omogućava konzistentnost kroz cijelu aplikaciju
- Multi-language podrška (bosanski i njemački)
- Aplikacija kompajlira bez grešaka

### Testiranje:
- ✅ Web server pokrenut na http://localhost:3003
- ✅ Kompajliranje uspješno bez grešaka
- ✅ Svi predmeti dostupni kroz shared paket

---

## DODATNA ISPRAVKA: Razredi i predmeti po stepenima

### Problem
Nakon pregleda, otkriveno da razredi koriste **pogrešne predmete** koji ne odgovaraju njihovim stepenima.

### Ispravljeni razredi:

#### **Razred A - Početnici (Stepen 1)** ✅
- **Prije**: subjectIds: [1, 2, 3, 4, 5] - POGREŠNO (ID 5 je Sufara iz II stepena)
- **Poslije**: subjectIds: [1, 2, 3, 4] - ISPRAVNO
- **Predmeti**:
  1. Teuhid (ID 1) - "Osnove islamskog vjerovanja i šest temelja imana"
  2. Abdest (ID 2) - "Taharet i propisi uzimanja abdesta"
  3. Namaz (ID 3) - "Pet dnevnih namaza i njihovi propisi"
  4. Kur'an (ID 4) - "Učenje Fatihe i kratkih sura"

#### **Razred B - Napredni (Stepen 2)** ✅
- **Prije**: subjectIds: [1, 2, 3, 4, 5] - POGREŠNO (IDs 1-4 su iz I stepena)
- **Poslije**: subjectIds: [5] - ISPRAVNO
- **Predmeti**:
  1. Sufara (ID 5) - "Učenje arapskih slova i osnove čitanja"

#### **Razred C - Stepen 2** ✅
- **Prije**: subjectIds: [1, 2, 3, 4, 5] - POGREŠNO (IDs 1-4 su iz I stepena)
- **Poslije**: subjectIds: [5] - ISPRAVNO
- **Predmeti**:
  1. Sufara (ID 5) - "Učenje arapskih slova i osnove čitanja"

#### **Razred D - Stepen 3** ✅
- **Prije**: subjectIds: [1, 2, 3, 4, 5] - POGREŠNO (svi predmeti iz I i II stepena)
- **Poslije**: subjectIds: [6] - ISPRAVNO
- **Predmeti**:
  1. Hatma (ID 6) - "Učenje Kur'ana stranica po stranica - Sura Al Beqara"

### Finalna struktura predmeta po stepenima:
- **I stepen**: Teuhid (1), Abdest (2), Namaz (3), Kur'an - kratke sure (4)
- **II stepen**: Sufara - arapska slova (5)
- **III stepen**: Hatma - Kur'an stranica po stranica (6)
- **IV stepen**: Tedžvid - pravila recitovanja (7)

### Testirano:
- ✅ Aplikacija kompajlira bez grešaka nakon svih izmjena
- ✅ Razredi prikazuju tačne predmete prema stepenu
