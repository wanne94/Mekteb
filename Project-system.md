# Project-system - Mekteb Aplikacija

## Sadržaj
1. [Uvod i Svrha Aplikacije](#uvod-i-svrha-aplikacije)
2. [Hijerarhija Korisnika i Uloge](#hijerarhija-korisnika-i-uloge)
3. [Detaljni Opis Svake Uloge](#detaljni-opis-svake-uloge)
4. [Sistem Razreda i Predmeta](#sistem-razreda-i-predmeta)
5. [Grupa "Nesvrstani"](#grupa-nesvrstani)
6. [Upravljanje Nalozima](#upravljanje-nalozima)
7. [Autentifikacija i Login](#autentifikacija-i-login)
8. [Prisustvo i Izostanci](#prisustvo-i-izostanci)
9. [Kalendar i Raspored Časova](#kalendar-i-raspored-časova)
10. [Razredi (Nivoi Učenja)](#razredi-nivoi-učenja)
11. [Funkcionalnosti po Ulogama](#funkcionalnosti-po-ulogama)
12. [Tok Podataka i Interakcije](#tok-podataka-i-interakcije)
13. [Struktura Podataka](#struktura-podataka)

---

## Uvod i Svrha Aplikacije

**Mekteb** je digitalna platforma za upravljanje mektebom koja omogućava modernu evidenciju i praćenje napretka učenika u islamskom obrazovanju. Aplikacija zamjenjuje tradicionalne papirne evidencije digitalnim sistemom koji omogućava efikasnije praćenje prisustva, napretka učenika i komunikaciju između svih učesnika obrazovnog procesa.

### Glavni Ciljevi:
- **Digitalizacija** - Zamjena papirne evidencije digitalnom
- **Transparentnost** - Roditelji imaju uvid u napredak svoje djece u realnom vremenu
- **Efikasnost** - Mualimi brzo evidentiraju prisustvo i napredak
- **Motivacija** - Gamifikacija (bedževi, postignuća) motiviše djecu da napreduju
- **Komunikacija** - Olakšana komunikacija između mualima, roditelja i učenika

---

## Hijerarhija Korisnika i Uloge

Aplikacija ima **4 glavne uloge korisnika**, organizovane u hijerarhijsku strukturu:

```
┌─────────────────────────────────────────┐
│             ADMIN                       │
│  (Upravlja sistemom, korisnicima,      │
│   konfiguracijom)                       │
└────────────────┬────────────────────────┘
                 │
        ┌────────┴────────┐
        ▼                 ▼
   ┌─────────┐      ┌─────────┐
   │ MUALIM  │      │ MUALIM  │
   └────┬────┘      └────┬────┘
        │                │
    ┌───┴───┐        ┌───┴───┐
    ▼       ▼        ▼       ▼
┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐
│UČENIK │ │UČENIK │ │UČENIK │ │UČENIK │
└───┬───┘ └───┬───┘ └───┬───┘ └───┬───┘
    │         │         │         │
    ▼         ▼         ▼         ▼
┌─────────────────────────────────────┐
│         RODITELJ                    │
│  (Prati sve svoju djecu)            │
└─────────────────────────────────────┘
```

### Odnos između Uloga:
- **Admin** → Upravlja svim korisnicima (mualimi, roditelji, učenici), dodjeljivanjem mualima razredima
- **Mualim** → Predaje određenim razredima koje mu je admin dodijelio, ima dodijeljenu grupu učenika
- **Učenik** → Pripada jednom mualimom i jednom razredu, ima jednog roditelja
- **Roditelj** → Može imati više djece u mektebu

---

## Detaljni Opis Svake Uloge

### 1. ADMIN

**Ko je Admin?**
Administrator sistema - osoba koja upravlja konfiguracijom sistema i korisnicima. Admin **NE** radi sa operativnim podacima mekteba (prisustvo, napredak, etc.), već isključivo upravlja sistemom.

**Šta Admin radi?**
- **Upravljanje korisnicima**
  - Dodavanje/uređivanje/brisanje mualima
  - Dodavanje/uređivanje/brisanje učenika
  - Dodavanje/uređivanje/brisanje roditelja
  - Dodjeljivanje učenika mualimima
  - Dodjeljivanje učenika razredima
  - Dodjeljivanje mualima razredima
  - Uklanjanje mualima iz razreda
- **Upravljanje razredima**
  - Kreiranje novih razreda (nivoa učenja)
  - Uređivanje postojećih razreda (naziv, opis, redoslijed)
  - Brisanje razreda
- **Upravljanje predmetima**
  - Dodavanje novih predmeta u razrede
  - Uređivanje predmeta (naziv, ikona, opis)
  - Dodjeljivanje predmeta razredima
  - Brisanje predmeta
- **Upravljanje lekcijama**
  - Dodavanje lekcija unutar predmeta
  - Uređivanje lekcija (naziv, sadržaj, redoslijed)
  - Brisanje lekcija
- **Konfigurisanje sistema**
  - Sistemske postavke mekteba
  - Konfiguracija notifikacija
  - Upravljanje dozvolama

**Admin Dashboard Pregled:**
```
┌────────────────────────────────────────────┐
│ UPRAVLJANJE KORISNICIMA                    │
│ ┌──────────────────────────────┐           │
│ │ UČENICI                      │           │
│ │ - Lista svih učenika         │           │
│ │ - Dodaj novog učenika        │           │
│ │ - Uredi učenika              │           │
│ │ - Dodijeli mualimom/stepen   │           │
│ │ - Obriši učenika             │           │
│ └──────────────────────────────┘           │
│ ┌──────────────────────────────┐           │
│ │ MUALIMI                      │           │
│ │ - Lista svih mualima         │           │
│ │ - Dodaj novog mualima        │           │
│ │ - Uredi mualima              │           │
│ │ - Dodijeli mualima razrede   │           │
│ │ - Ukloni mualima iz razreda  │           │
│ │ - Obriši mualima             │           │
│ └──────────────────────────────┘           │
│ ┌──────────────────────────────┐           │
│ │ RODITELJI                     │           │
│ │ - Lista svih roditelja       │           │
│ │ - Dodaj novog roditelja      │           │
│ │ - Uredi roditelja            │           │
│ │ - Obriši roditelja           │           │
│ └──────────────────────────────┘           │
├────────────────────────────────────────────┤
│ UPRAVLJANJE RAZREDIMA                      │
│ - Lista svih razreda                       │
│ - Dodaj novi razred                        │
│ - Uredi razred (naziv, opis, redoslijed)  │
│ - Obriši razred                            │
├────────────────────────────────────────────┤
│ UPRAVLJANJE PREDMETIMA                     │
│ - Lista svih predmeta po razredima         │
│ - Dodaj novi predmet u razred              │
│ - Uredi predmet (naziv, ikona, opis)      │
│ - Premjesti predmet između razreda         │
│ - Obriši predmet                           │
├────────────────────────────────────────────┤
│ UPRAVLJANJE LEKCIJAMA                      │
│ - Lista svih lekcija po predmetima         │
│ - Dodaj novu lekciju u predmet             │
│ - Uredi lekciju (naziv, sadržaj)          │
│ - Promijeni redoslijed lekcija             │
│ - Obriši lekciju                           │
├────────────────────────────────────────────┤
│ SISTEMSKE POSTAVKE                         │
│ - Konfigurisanje mekteba (naziv, adresa)   │
│ - Upravljanje notifikacijama               │
│ - Postavke pristupa                        │
└────────────────────────────────────────────┘
```

---

### 2. MUALIM

**Ko je Mualim?**
Predavač u mektebu koji predaje jednom ili više stepena i ima dodijeljenu grupu učenika koju prati.

**Šta Mualim radi?**
- Prati napredak svoje grupe učenika
- **KLJUČNA FUNKCIONALNOST**: Brzo evidentira prisustvo učenika
- Označava prisustvo za određeni datum
- Gleda historiju prisustva po stepenima
- Kreira plan i program nastave za stepene
- Šalje poruke učenicima i roditeljima
- Evidencira izostanke učenika
- Ažurira napredak učenika po predmetima
- Piše privatne napomene o učenicima
- Prima notifikacije i poruke od roditelja

**Mualim Dashboard Pregled:**
```
┌────────────────────────────────────────────┐
│ MOJA STATISTIKA                            │
│ - Moji učenici (ukupno dodijeljenih)      │
│ - Prisustvo danas                          │
│ - Prosječan napredak mojih učenika         │
│ - Časovi danas                             │
├────────────────────────────────────────────┤
│ BRZO OZNAČAVANJE PRISUSTVA                 │
│ [Checkbox lista svih učenika]              │
│ - Odaberi datum                            │
│ - Označi prisutne/odsutne                  │
│ - Sačuvaj prisustvo                        │
├────────────────────────────────────────────┤
│ MOJI UČENICI PO STEPENIMA                  │
│ - Grupisani po stepenima                   │
│ - Kartice sa napretkom svakog učenika      │
│ - Vidi detalje učenika                     │
├────────────────────────────────────────────┤
│ PRISUSTVO DANAS                            │
│ - Prisutni učenici (lista)                │
│ - Odsutni učenici (lista)                 │
├────────────────────────────────────────────┤
│ PORUKE I NOTIFIKACIJE                      │
│ - Poruke od roditelja                      │
│ - Sistemske notifikacije                   │
└────────────────────────────────────────────┘
```

**Mualim Stepen Stranica:**
Mualim može kliknuti na svaki stepen i dobiti detaljniji pregled sa 3 taba:

**Tab 1: PREGLED**
- Statistike (ukupno učenika, prosječan napredak, završeno)
- Tabela svih učenika sa napretkom

**Tab 2: PRISUSTVO**
- Masovno označavanje prisustva za datum
- Lista dana mekteba (historija prisustva)
- Mogućnost uređivanja prisustva za prošle datume

**Tab 3: PLAN I PROGRAM**
- Kreiranje planova nastave
- Lista postojećih planova sa opisima

**Mualim Detalji Učenika:**
- Osnovni podaci učenika
- Slanje poruka (učeniku, roditelju ili oboje)
- Evidencija izostanka
- **Napredak po predmetima** (Akida, Fikh, Ahlak, Sira, Kur'an)
- Historija prisustva
- Privatne napomene mualima

---

### 3. RODITELJ

**Ko je Roditelj?**
Roditelj učenika koji može da prati napredak svoje djece u mektebu.

**Šta Roditelj radi?**
- Prati napredak sve svoje djece
- Gleda prisustvo djece
- Vidi detaljan napredak po predmetima za svako dijete
- Prima poruke i notifikacije od mualima
- Šalje poruke mualimima
- Gleda osvojene bedževe svoje djece
- Prati zadatke koje djeca imaju
- **Upravlja svojim nalogom** (profil, lozinka, postavke)
- **Upravlja nalogom svoje djece** (postavlja lozinku, ažurira podatke, postavke privatnosti)

**Roditelj Dashboard Pregled:**
```
┌────────────────────────────────────────────┐
│ MOJA DJECA                                 │
│ [Kartice za svako dijete]                  │
│  - Ime i prezime                           │
│  - Stepen                                  │
│  - Prisustvo ovaj mjesec (%)               │
│  - Ukupan napredak (%)                     │
│  - Mualim koji predaje                     │
│  - "Vidi detalje" dugme                    │
├────────────────────────────────────────────┤
│ NAPREDAK DJECE PO PREDMETIMA               │
│ Za svako dijete:                           │
│  - Akida (%)                               │
│  - Fikh (%)                                │
│  - Ahlak (%)                               │
│  - Sira (%)                                │
│  - Kur'an i Tedžvid (%)                    │
├────────────────────────────────────────────┤
│ PRISUSTVO - POSLJEDNJIH 10 ČASOVA          │
│ Za svako dijete:                           │
│  - Lista 10 posljednjih časova             │
│  - ✓ Prisutan / – Odsutan                 │
├────────────────────────────────────────────┤
│ PORUKE OD MUALIMA                          │
│ - Notifikacije                             │
│ - Poruke vezane za djecu                   │
│ - Dugme za slanje poruke mualimom          │
└────────────────────────────────────────────┘
```

---

### 4. DIJETE (Učenik)

**Ko je Dijete?**
Učenik mekteba koji pohađa nastavu i ima pristup svom personalnom dashboard-u.

**Šta Dijete vidi i radi?**
- Svoju statistiku (stepen, prisustvo, napredak)
- Napredak po svim predmetima
- Lekcije koje je završio/nije završio
- Osvojene bedževe (postignuća)
- Prisustvo
- Aktivne i završene zadatke
- Motivacione poruke
- **Upravlja svojim nalogom** (profil, lozinka, slika profila, postavke)

**Dijete Dashboard Pregled:**
```
┌────────────────────────────────────────────┐
│ DOBRODOŠLICA                               │
│ "Selam alejkum, [Ime]! 👋"                │
│ [Datum]                                    │
├────────────────────────────────────────────┤
│ MOJA STATISTIKA                            │
│ - Moj nivo (stepen)                        │
│ - Prisustvo ovaj mjesec (%)                │
│ - Moj ukupan napredak (%)                  │
├────────────────────────────────────────────┤
│ MOJI PREDMETI                              │
│ Za svaki predmet:                          │
│  - Akida 📖                                │
│  - Fikh 🕌                                 │
│  - Ahlak 🤝                                │
│  - Sira 📚                                 │
│  - Kur'an i Tedžvid 📿                     │
│                                            │
│ Za svaki predmet se prikazuje:             │
│  - Lista lekcija (sa checkboxima)          │
│  - Progress bar                            │
│  - Status (✅ Završeno, ⏳ U toku, 📋 U planu)│
├────────────────────────────────────────────┤
│ MOJA POSTIGNUĆA                            │
│ - Osvojeni bedževi sa ikonama              │
│   - 🎯 100% Prisustvo                      │
│   - ⭐ Prvi Stepen Majstor                 │
│   - 🔥 10 Dana Zaredom                     │
│   - 📖 Akida Ekspert                       │
│   - 💎 Hafiz U Razvoju                     │
├────────────────────────────────────────────┤
│ MOJE PRISUSTVO                             │
│ - Posljednjih 10 časova                    │
│ - ✓ Prisutan / – Odsutan                  │
├────────────────────────────────────────────┤
│ MOJI ZADACI                                │
│ AKTIVNI:                                   │
│  - Zadatak 1 (rok, predmet)                │
│  - Zadatak 2 (rok, predmet)                │
│ ZAVRŠENI:                                  │
│  - Zadatak 3 (ocjena)                      │
└────────────────────────────────────────────┘
```

---

## Sistem Razreda i Predmeta

Mekteb aplikacija koristi **jednostavnu hijerarhiju** organizacije gradiva:

```
RAZREDI (Nivoi učenja)
    │
    └── PREDMETI (Konkretni predmeti)
            │
            └── LEKCIJE (Pojedinačne lekcije)
```

### Hijerarhija Sistema

**RAZRED** → **PREDMET** → **LEKCIJA**

Primjer:
```
I Razred - Osnove (RAZRED)
    ├── Akida (PREDMET)
    │   ├── Šest temelja imana (LEKCIJA)
    │   ├── Allah i Njegova svojstva (LEKCIJA)
    │   └── Meleki i njihove dužnosti (LEKCIJA)
    │
    ├── Fikh (PREDMET)
    │   ├── Abdest i namaz (LEKCIJA)
    │   └── Post i njegovi propisi (LEKCIJA)
    │
    ├── Ahlak (PREDMET)
    │   ├── Iskrenost i poštenje (LEKCIJA)
    │   └── Ljubav prema roditeljima (LEKCIJA)
    │
    ├── Sira (PREDMET)
    │   └── Rođenje Muhammeda a.s. (LEKCIJA)
    │
    └── Kur'an i Tedžvid (PREDMET)
        └── Pravila učenja Kur'ana (LEKCIJA)
```

---

## Grupa "Nesvrstani"

### Koncept

Aplikacija ima **specijalni razred/grupu "Nesvrstani"** koji služi kao privremeno mjesto za učenike koji još nisu dodijeljeni nijednom mualimu.

### Kako Funkcioniše?

```
NOVI UČENIK UPISAN
       │
       ▼
┌─────────────────────┐
│  GRUPA "NESVRSTANI" │
│                     │
│  Učenici koji čekaju│
│  dodjeljivanje      │
│  mualimu            │
└──────────┬──────────┘
           │
           │ Admin ili Mualim dodjeljuje učenika
           │
           ▼
    ┌──────────┐
    │  MUALIM  │
    │  (Razred)│
    └──────────┘
```

### Karakteristike Grupe "Nesvrstani":

**1. Automatsko Dodavanje**
- Kada se novi učenik upiše u sistem, automatski se postavlja u grupu "Nesvrstani"
- Učenik ostaje u ovoj grupi dok mu admin ili mualim ne dodijeli pravog mualima

**2. Ko Može Vidjeti "Nesvrstane"?**
- **Admin** - Vidi sve nesvrstane učenike i može ih dodijeliti bilo kojem mualimu
- **Mualimi** - Mogu vidjeti listu nesvrstanih učenika i zatražiti/uzeti ih u svoj razred

**3. Upravljanje "Nesvrstanima"**

**Admin može:**
- Vidjeti listu svih nesvrstanih učenika
- Dodijeliti nesvrstane učenike određenom mualimu
- Dodijeliti stepen (razred) učeniku
- Urediti osnovne podatke o učeniku prije dodjeljivanja

**Mualim može:**
- Vidjeti listu nesvrstanih učenika
- Zatražiti da mu se dodijeli određeni učenik (zahtjev ide adminu)
- Preuzeti učenika u svoj razred (ako ima dozvolu)

**4. Status Nesvrstanih Učenika**
```
┌──────────────────────────────────────────┐
│ NESVRSTANI UČENICI                       │
├──────────────────────────────────────────┤
│ ID │ Ime          │ Stepen │ Datum Upisa│
├────┼──────────────┼────────┼────────────┤
│ 26 │ Amir Softić  │ I      │ 2025-10-14 │
│ 27 │ Lejla Hadžić │ I      │ 2025-10-15 │
│ 28 │ Edin Mujić   │ II     │ 2025-10-15 │
└──────────────────────────────────────────┘
```

**5. Tok Dodjeljivanja Učenika**

```
Scenario 1: Admin dodjeljuje učenika
┌──────────┐
│  ADMIN   │
└────┬─────┘
     │ 1. Otvara "Nesvrstani učenici"
     │ 2. Bira učenika
     │ 3. Bira mualima
     │ 4. Klikne "Dodijeli"
     ▼
┌─────────────────────────────────────┐
│  UČENIK PREBAČEN IZ "NESVRSTANI"   │
│  U RAZRED ODABRANOG MUALIMA         │
└─────────────────────────────────────┘

Scenario 2: Mualim preuzima učenika (ako ima dozvolu)
┌──────────┐
│  MUALIM  │
└────┬─────┘
     │ 1. Otvara "Nesvrstani učenici"
     │ 2. Vidi listu nesvrstanih
     │ 3. Klikne "Preuzmi" pored učenika
     │ 4. Učenik se prebacuje u njegov razred
     ▼
┌─────────────────────────────────────┐
│  UČENIK PREBAČEN U RAZRED MUALIMA  │
└─────────────────────────────────────┘
```

**6. Pravila i Rješavanje Konflikta**

**Osnovna Pravila:**
- Učenik **NE MOŽE** ostati u grupi "Nesvrstani" neograničeno dugo
- Admin dobija notifikaciju ako učenik ostane nesvrstani duže od 7 dana
- Učenici u grupi "Nesvrstani" **NE UČESTVUJU** u statistikama razreda
- **Prisustvo se NE evidentira** za nesvrstane učenike
- Napredak ostaje na 0% dok učenik nije dodijeljen

**Pravilo Rješavanja Konflikta:**

⚠️ **VAŽNO PRAVILO**: Ako više mualima pokuša da doda istog učenika u svoj razred u isto vrijeme, **PRVI MUALIM KOJI KLIKNE "PREUZMI" ILI "DODAJ" DOBIJA TOG UČENIKA**.

**Kako Funkcioniše Konflikt?**

```
Scenario: Dva mualima pokušavaju preuzeti istog učenika

┌──────────┐                     ┌──────────┐
│ MUALIM A │                     │ MUALIM B │
└────┬─────┘                     └────┬─────┘
     │ 1. Otvara "Nesvrstani"        │ 1. Otvara "Nesvrstani"
     │ 2. Vidi učenika "Ahmed"       │ 2. Vidi učenika "Ahmed"
     │ 3. Klikne "Preuzmi"           │ 3. Klikne "Preuzmi"
     │    u 10:00:01                 │    u 10:00:03
     ▼                               ▼
┌─────────────────┐         ┌─────────────────┐
│  SISTEM         │         │  SISTEM         │
│  OBRAĐUJE       │         │  OBRAĐUJE       │
│  ZAHTJEV        │         │  ZAHTJEV        │
│  MUALIMA A      │         │  MUALIMA B      │
└────┬────────────┘         └────┬────────────┘
     │                            │
     ▼                            ▼
┌────────────────────┐    ┌────────────────────┐
│ ✅ USPJEŠNO        │    │ ❌ GREŠKA          │
│ Ahmed dodat        │    │ "Ahmed je već      │
│ Mualimu A          │    │  dodijeljen        │
│                    │    │  drugom mualimu"   │
└────────────────────┘    └────────────────────┘
```

**Notifikacije:**

1. **Mualim A (Prvi - Uspjelo)**
   ```
   ✅ Uspješno ste dodali Ahmed Softić u svoj razred!
   ```

2. **Mualim B (Drugi - Nije uspjelo)**
   ```
   ⚠️ Učenik Ahmed Softić je već dodijeljen drugom mualimu.
      Molimo izaberite drugog učenika.
   ```

3. **Admin (Notifikacija o dodjeljivanju)**
   ```
   📢 Učenik Ahmed Softić je dodijeljen Mualimu A (Ahmed Hadžić)
      iz grupe "Nesvrstani".
   ```

**Zašto "Prvi Dolazi - Prvi Dobija" (First-Come-First-Served)?**

✅ **Jednostavnost** - Jasno pravilo bez komplikacija
✅ **Pravednost** - Svi mualimi imaju jednaku šansu
✅ **Brzina** - Nema potrebe za odobravanjem admina
✅ **Motivacija** - Mualimi će brže reagovati i preuzimati učenike
✅ **Transparentnost** - Svi znaju kako sistem funkcioniše

**Alternativa: Admin Odobrava Dodjeljivanje**

U nekim slučajevima, admin može odlučiti da **SVI zahtjevi za dodjeljivanje moraju ići kroz njega**:

```
┌──────────┐
│  MUALIM  │
└────┬─────┘
     │ 1. Klikne "Zatraži Učenika"
     │ 2. Navede razlog
     │ 3. Pošalje zahtjev adminu
     ▼
┌──────────┐
│  ADMIN   │
└────┬─────┘
     │ 1. Prima zahtjev
     │ 2. Odlučuje kojem mualimu dati učenika
     │ 3. Odobrava ili odbija zahtjev
     ▼
┌─────────────────────────────────────┐
│  UČENIK DODIJELJEN                  │
│  Admin je odlučio kojem mualimu     │
│  dati učenika                       │
└─────────────────────────────────────┘
```

**NAPOMENA:** Za MVP (Minimum Viable Product), koristimo **"Prvi Dolazi - Prvi Dobija"** pristup jer je jednostavniji i brži za implementaciju

**7. Benefiti Sistema "Nesvrstani"**
- ✅ Olakšava administrativni proces upisa
- ✅ Omogućava fleksibilno dodjeljivanje mualima
- ✅ Sprečava grešku dodjeljivanja pogrešnom mualimu odmah prilikom upisa
- ✅ Omogućava mualimima da sami biraju učenike (ako imaju dozvolu)
- ✅ Jasna evidencija novih učenika koji čekaju dodjeljivanje

---

## Upravljanje Nalozima

### Koncept

Mekteb aplikacija omogućava **upravljanje nalozima i profilima** za **Mualime, Roditelje i Djecu**, sa posebnim akcentom na **roditeljsku kontrolu** nad nalozima djece.

**VAŽNO:**
- ✅ **Mualim** - IMA profil (osnovni podaci, slika, postavke)
- ✅ **Roditelj** - IMA profil (osnovni podaci, slika, postavke)
- ✅ **Dijete** - IMA profil (osnovni podaci, slika, postavke)
- ❌ **Admin** - NEMA profil (čisto administrativni pristup bez ličnog profila)

### Kako Funkcioniše?

```
┌─────────────────────────────────────────────┐
│           RODITELJ                          │
│                                             │
│  Upravlja svojim nalogom:                  │
│  - Lični podaci                             │
│  - Lozinka                                  │
│  - Email i telefon                          │
│  - Postavke notifikacija                    │
│                                             │
│  ┌────────────────────────────────────┐    │
│  │  UPRAVLJA NALOGOM DJECE:           │    │
│  │  - Postavlja lozinku za dijete     │    │
│  │  - Ažurira podatke djeteta         │    │
│  │  - Postavke privatnosti            │    │
│  │  - Slika profila djeteta           │    │
│  └────────────────────────────────────┘    │
└─────────────────────────────────────────────┘
                     │
                     ▼
           ┌─────────────────┐
           │     DIJETE       │
           │                  │
           │  Može upravljati:│
           │  - Svoj profil   │
           │  - Lozinka       │
           │  - Slika profila │
           │  - Postavke      │
           └─────────────────┘
```

---

### 0. Upravljanje Nalogom - MUALIM

**Mualim ima kontrolu** nad svojim nalogom i profilom.

#### Opcije Dostupne Mualimu

```
┌────────────────────────────────────────────┐
│ MOJ PROFIL                                 │
├────────────────────────────────────────────┤
│ Lični Podaci:                              │
│  - Slika profila                           │
│  - Ime i prezime                           │
│  - Email adresa                            │
│  - Broj telefona                           │
│  - Biografija (kratki opis)                │
├────────────────────────────────────────────┤
│ Sigurnost:                                 │
│  - Promjena lozinke                        │
│  - Dvostruka autentifikacija (2FA)        │
│  - Povijest aktivnosti                     │
├────────────────────────────────────────────┤
│ Postavke Notifikacija:                     │
│  ✓ Email notifikacije (uključeno)         │
│  ✓ SMS notifikacije (uključeno)           │
│  - Obavještenje o novim učenicima          │
│  - Obavještenje od roditelja               │
│  - Obavještenje o sistemu                  │
├────────────────────────────────────────────┤
│ Privatnost:                                │
│  - Ko može vidjeti moj profil              │
│  - Postavke deljenja kontakt podataka      │
└────────────────────────────────────────────┘
```

**Tok: Mualim ažurira svoj profil**

```
┌──────────┐
│  MUALIM  │
└────┬─────┘
     │ 1. Klikne "Moj Profil" u meniju
     │ 2. Klikne "Uredi Profil"
     │ 3. Mijenja podatke (slika, bio, itd.)
     │ 4. Klikne "Sačuvaj"
     ▼
┌─────────────────────────────────────┐
│  SISTEM OBRAĐUJE                    │
│  - Validira podatke                 │
│  - Čuva u bazu podataka             │
│  - Ažurira profil                   │
└─────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────┐
│  REZULTAT                           │
│  - Profil ažuriran                  │
│  - Promjene vidljive svima          │
└─────────────────────────────────────┘
```

---

### 1. Upravljanje Nalogom - RODITELJ

**Roditelj ima POTPUNU kontrolu** nad svojim nalogom i nalozima svoje djece.

#### Upravljanje Svojim Nalogom

**Opcije dostupne roditelju:**

```
┌────────────────────────────────────────────┐
│ MOJ PROFIL                                 │
├────────────────────────────────────────────┤
│ Lični Podaci:                              │
│  - Ime i prezime                           │
│  - Email adresa                            │
│  - Broj telefona                           │
│  - Adresa                                  │
├────────────────────────────────────────────┤
│ Sigurnost:                                 │
│  - Promjena lozinke                        │
│  - Dvostruka autentifikacija (2FA)        │
│  - Povijest aktivnosti                     │
├────────────────────────────────────────────┤
│ Postavke Notifikacija:                     │
│  ✓ Email notifikacije (uključeno)         │
│  ✓ SMS notifikacije (uključeno)           │
│  - Obavještenje o prisustavu djece         │
│  - Obavještenje o napretku                 │
│  - Obavještenje o novim poukama            │
├────────────────────────────────────────────┤
│ Privatnost:                                │
│  - Ko može vidjeti moj profil              │
│  - Postavke deljenja podataka              │
└────────────────────────────────────────────┘
```

#### Upravljanje Nalogom Djece

**Roditelj može POTPUNO kontrolisati naloge svoje djece:**

```
┌────────────────────────────────────────────┐
│ UPRAVLJANJE NALOGOM DJETETA                │
├────────────────────────────────────────────┤
│ Izaberi dijete:                            │
│  [Dropdown: Ahmed, Aisha, Emir, ...]       │
├────────────────────────────────────────────┤
│ Profil Djeteta:                            │
│  - Ime i prezime djeteta                   │
│  - Datum rođenja                           │
│  - Grad                                    │
│  - Broj telefona                           │
│  - Slika profila                           │
│  - Dodaj/izmijeni sliku                    │
├────────────────────────────────────────────┤
│ Sigurnost Djeteta:                         │
│  - Postavi/promijeni lozinku djeteta       │
│  - Blokiraj pristup (privremeno)           │
│  - Resetuj lozinku                         │
│  - Povijest aktivnosti djeteta             │
├────────────────────────────────────────────┤
│ Postavke Djeteta:                          │
│  ✓ Notifikacije za dijete                 │
│  ✓ Notifikacije za roditelja o djetetu    │
│  - Privatnost profila djeteta              │
│  - Ko može slati poruke djetetu            │
└────────────────────────────────────────────┘
```

**Tok: Roditelj postavlja lozinku za dijete**

```
┌──────────┐
│ RODITELJ │
└────┬─────┘
     │ 1. Klikne "Moja Djeca" u meniju
     │ 2. Bira dijete iz liste
     │ 3. Klikne "Upravljaj Nalogom"
     │ 4. Klikne "Postavi Lozinku"
     │ 5. Unosi novu lozinku (2x)
     │ 6. Klikne "Sačuvaj"
     ▼
┌─────────────────────────────────────┐
│  SISTEM OBRAĐUJE                    │
│  - Hashuje lozinku                  │
│  - Čuva u bazu podataka             │
│  - Šalje notifikaciju roditelju     │
└─────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────┐
│  REZULTAT                           │
│  - Lozinka postavljena              │
│  - Dijete sada može da se prijavi   │
└─────────────────────────────────────┘
```

---

### 2. Upravljanje Nalogom - DIJETE

**Dijete ima kontrolu** nad svojim nalogom, ali sa ograničenjima u odnosu na roditelja.

#### Opcije Dostupne Djetetu

```
┌────────────────────────────────────────────┐
│ MOJ PROFIL                                 │
├────────────────────────────────────────────┤
│ Lični Podaci (Ograničeno):                 │
│  - Slika profila (može mijenjati)          │
│  - Ime i prezime (samo prikaz)             │
│  - Datum rođenja (samo prikaz)             │
│  - Stepen (samo prikaz)                    │
├────────────────────────────────────────────┤
│ Sigurnost:                                 │
│  - Promjena lozinke                        │
│  - Povijest aktivnosti (samo svoje)        │
├────────────────────────────────────────────┤
│ Postavke:                                  │
│  ✓ Notifikacije o zadacima                │
│  ✓ Notifikacije o bedževima               │
│  - Tema (svijetla/tamna)                   │
│  - Jezik                                   │
├────────────────────────────────────────────┤
│ NAPOMENA: Roditelj ima potpunu kontrolu    │
│ nad ovim nalogom i može mijenjati sve      │
│ postavke.                                  │
└────────────────────────────────────────────┘
```

**Tok: Dijete mijenja svoju lozinku**

```
┌──────────┐
│  DIJETE  │
└────┬─────┘
     │ 1. Klikne "Postavke" u meniju
     │ 2. Klikne "Sigurnost"
     │ 3. Klikne "Promijeni Lozinku"
     │ 4. Unosi staru lozinku
     │ 5. Unosi novu lozinku (2x)
     │ 6. Klikne "Sačuvaj"
     ▼
┌─────────────────────────────────────┐
│  SISTEM OBRAĐUJE                    │
│  - Provjeri staru lozinku           │
│  - Hashuje novu lozinku             │
│  - Čuva u bazu podataka             │
│  - Šalje notifikaciju roditelju     │
└─────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────┐
│  REZULTAT                           │
│  - Lozinka promijenjena             │
│  - Roditelj obavješten o promjeni   │
└─────────────────────────────────────┘
```

---

### 3. Razlike u Pravima Pristupa

| Funkcionalnost | Mualim (Svoj Nalog) | Roditelj (Svoj Nalog) | Roditelj (Nalog Djeteta) | Dijete (Svoj Nalog) |
|----------------|--------------------|--------------------|------------------------|---------------------|
| **Promjena Imena** | ✅ Da | ✅ Da | ✅ Da | ❌ Ne |
| **Promjena Email-a** | ✅ Da | ✅ Da | ❌ Ne | ❌ Ne |
| **Promjena Telefona** | ✅ Da | ✅ Da | ✅ Da | ❌ Ne |
| **Promjena Lozinke** | ✅ Da | ✅ Da | ✅ Da | ✅ Da |
| **Postavljanje Slike** | ✅ Da | ✅ Da | ✅ Da | ✅ Da |
| **Biografija/Opis** | ✅ Da | ❌ Ne | ❌ Ne | ❌ Ne |
| **Brisanje Naloga** | ❌ Ne (Admin) | ❌ Ne (Admin) | ❌ Ne (Admin) | ❌ Ne (Admin) |
| **Notifikacije** | ✅ Sve | ✅ Sve | ✅ Za dijete | ✅ Svoje |
| **Privatnost** | ✅ Potpuna | ✅ Potpuna | ✅ Potpuna | ⚠️ Ograničena |
| **Blokiranje Pristupa** | ❌ Ne | ❌ Ne | ✅ Da | ❌ Ne |

---

### 4. Sigurnosna Pravila

**VAŽNO:**

1. **Lozinke**
   - Minimalno 8 karaktera
   - Moraju sadržavati slova i brojeve
   - Roditelj može postaviti lozinku za dijete
   - Dijete može promijeniti svoju lozinku, ali roditelj dobija notifikaciju

2. **Notifikacije o Promjenama**
   - Svaka promjena na nalogu djeteta **MORA** obavijestiti roditelja
   - Roditelj dobija email i/ili SMS sa detaljima promjene
   - Povijest svih promjena se čuva

3. **Roditelj Kontrola**
   - Roditelj može **resetovati** lozinku djeteta u bilo kojem trenutku
   - Roditelj može **blokirati** pristup djetetu (privremeno)
   - Roditelj može vidjeti **punu historiju** aktivnosti djeteta

4. **Privatnost**
   - Roditelj UVIJEK ima pristup svim podacima djeteta
   - Dijete NE MOŽE sakriti ništa od roditelja
   - Admin može vidjeti sve podatke svih korisnika

---

### 5. Primjeri Korištenja

**Primjer 1: Roditelj postavlja prvi put nalog djetetu**

```
1. Roditelj prima email nakon što admin upiše dijete
2. Roditelj se loguje na svoj nalog
3. Klikne "Moja Djeca" → bira dijete → "Postavi Lozinku"
4. Unosi početnu lozinku za dijete
5. Dijete sada može da se loguje sa tom lozinkom
6. Roditelj dijeli lozinku sa djetetom (lično)
```

**Primjer 2: Dijete zaboravilo lozinku**

```
1. Dijete kaže roditelju da je zaboravilo lozinku
2. Roditelj se loguje na svoj nalog
3. Klikne "Moja Djeca" → bira dijete → "Resetuj Lozinku"
4. Unosi novu lozinku za dijete
5. Dijete može ponovo da se loguje
```

**Primjer 3: Dijete želi da promijeni profilnu sliku**

```
1. Dijete se loguje na svoj nalog
2. Klikne "Moj Profil" → "Promijeni Sliku"
3. Bira novu sliku sa uređaja
4. Klikne "Sačuvaj"
5. Roditelj dobija notifikaciju o promjeni
```

---

## Autentifikacija i Login

### Koncept

Mekteb aplikacija ima **4 vrste korisnika** koji se prijavljuju na različite načine i imaju različite načine postavljanja lozinki i autentifikacije.

### Kako Funkcioniše Postavljanje Lozinki?

```
┌─────────────────────────────────────────────┐
│              ADMIN                          │
│                                             │
│  - Admin PRVI dobija nalog od developera   │
│  - Admin postavlja lozinke za:             │
│    • Mualime                                │
│    • Roditelje                              │
└─────────────────┬───────────────────────────┘
                  │
        ┌─────────┴─────────┐
        ▼                   ▼
   ┌─────────┐         ┌─────────┐
   │ MUALIM  │         │ RODITELJ│
   │         │         │         │
   │ Admin   │         │ Admin   │
   │ postavlja│        │ postavlja│
   │ lozinku │         │ lozinku │
   └─────────┘         └────┬────┘
                            │
                            │ Roditelj postavlja
                            │ lozinku za dijete
                            ▼
                       ┌─────────┐
                       │ DIJETE  │
                       │         │
                       │ Roditelj│
                       │ postavlja│
                       │ lozinku │
                       └─────────┘
```

---

### 1. Admin - Početni Nalog

**Ko kreira Admin nalog?**
- Admin nalog kreira **developer** ili **sistem administrator**
- Admin je PRVI korisnik u sistemu
- Admin dobija email i početnu lozinku direktno od developera

**Prvi login Admina:**
```
┌──────────┐
│  ADMIN   │
└────┬─────┘
     │ 1. Otvara aplikaciju
     │ 2. Unosi email i početnu lozinku (dobio od developera)
     │ 3. Sistem traži da promijeni lozinku
     │ 4. Unosi novu lozinku (2x)
     │ 5. Postavlja dodatne sigurnosne opcije (2FA opcionalno)
     ▼
┌─────────────────────────────────────┐
│  ADMIN JE PRIJAVLJEN                │
│  Sada može kreirati ostale korisnike│
└─────────────────────────────────────┘
```

---

### 2. Mualim - Nalog Kreira Admin

**Ko kreira Mualim nalog?**
- **Admin** kreira nalog za svakog mualima
- Admin unosi: ime, prezime, email, telefon
- Admin **postavlja početnu lozinku** za mualima

**Tok: Admin kreira Mualim nalog**
```
┌──────────┐
│  ADMIN   │
└────┬─────┘
     │ 1. Klikne "Dodaj Novog Mualima"
     │ 2. Popunjava formu:
     │    - Ime i prezime
     │    - Email
     │    - Telefon
     │    - Postavlja početnu lozinku
     │ 3. Klikne "Kreiraj Nalog"
     ▼
┌─────────────────────────────────────┐
│  SISTEM KREIRA MUALIM NALOG         │
│  - Šalje email mualimom sa:         │
│    • Email adresom za login         │
│    • Početnom lozinkom              │
│    • Linkom za login                │
└─────────────────────────────────────┘
```

**Prvi login Mualima:**
```
┌──────────┐
│  MUALIM  │
└────┬─────┘
     │ 1. Prima email sa login podacima
     │ 2. Otvara aplikaciju
     │ 3. Unosi email i početnu lozinku
     │ 4. Sistem traži da promijeni lozinku
     │ 5. Unosi novu lozinku (2x)
     │ 6. Postavlja dodatne sigurnosne opcije (2FA opcionalno)
     ▼
┌─────────────────────────────────────┐
│  MUALIM JE PRIJAVLJEN               │
│  Može vidjeti svoj dashboard        │
└─────────────────────────────────────┘
```

---

### 3. Roditelj - Nalog Kreira Admin

**Ko kreira Roditelj nalog?**
- **Admin** kreira nalog za roditelja prilikom upisa djeteta
- Admin unosi: ime, prezime, email, telefon
- Admin **postavlja početnu lozinku** za roditelja

**Tok: Admin kreira Roditelj nalog**
```
┌──────────┐
│  ADMIN   │
└────┬─────┘
     │ 1. Klikne "Upiši Novo Dijete"
     │ 2. Popunjava formu za dijete
     │ 3. Popunjava formu za roditelja:
     │    - Ime i prezime
     │    - Email
     │    - Telefon
     │    - Postavlja početnu lozinku
     │ 4. Klikne "Upiši Dijete"
     ▼
┌─────────────────────────────────────┐
│  SISTEM KREIRA RODITELJ NALOG       │
│  - Kreira dijete u sistemu          │
│  - Kreira roditelj nalog            │
│  - Povezuje roditelja sa djetetom   │
│  - Šalje email roditelju sa:        │
│    • Email adresom za login         │
│    • Početnom lozinkom              │
│    • Linkom za login                │
│    • Informacijom da treba postaviti│
│      lozinku za dijete              │
└─────────────────────────────────────┘
```

**Prvi login Roditelja:**
```
┌──────────┐
│ RODITELJ │
└────┬─────┘
     │ 1. Prima email sa login podacima
     │ 2. Otvara aplikaciju
     │ 3. Unosi email i početnu lozinku
     │ 4. Sistem traži da promijeni lozinku
     │ 5. Unosi novu lozinku (2x)
     │ 6. Sistem traži da postavi lozinku za dijete
     │ 7. Unosi lozinku za dijete (2x)
     │ 8. Postavlja dodatne sigurnosne opcije (2FA opcionalno)
     ▼
┌─────────────────────────────────────┐
│  RODITELJ JE PRIJAVLJEN             │
│  - Može vidjeti dashboard           │
│  - Dijete sada također može da se   │
│    prijavi sa svojom lozinkom       │
└─────────────────────────────────────┘
```

---

### 4. Dijete - Nalog Postavlja Roditelj

**Ko kreira Dijete nalog?**
- **Admin** kreira nalog djeteta prilikom upisa
- **Roditelj** postavlja lozinku za dijete

**VAŽNO:** Dijete NE MOŽE da se prijavi dok roditelj ne postavi lozinku!

**Tok: Roditelj postavlja lozinku za dijete**
```
┌──────────┐
│ RODITELJ │
└────┬─────┘
     │ 1. Loguje se na svoj nalog
     │ 2. Klikne "Moja Djeca"
     │ 3. Bira dijete iz liste
     │ 4. Klikne "Postavi Lozinku"
     │ 5. Unosi lozinku za dijete (2x)
     │ 6. Klikne "Sačuvaj"
     ▼
┌─────────────────────────────────────┐
│  LOZINKA POSTAVLJENA ZA DIJETE      │
│  - Dijete sada može da se prijavi   │
│  - Roditelj dijeli lozinku sa       │
│    djetetom (lično)                 │
└─────────────────────────────────────┘
```

**Prvi login Djeteta:**
```
┌──────────┐
│  DIJETE  │
└────┬─────┘
     │ 1. Roditelj dijeli lozinku sa djetetom
     │ 2. Dijete otvara aplikaciju
     │ 3. Unosi svoj email/username i lozinku
     │ 4. Loguje se na svoj dashboard
     ▼
┌─────────────────────────────────────┐
│  DIJETE JE PRIJAVLJENO              │
│  - Vidi svoj dashboard              │
│  - Može promijeniti lozinku         │
│  - Roditelj dobija notifikaciju     │
└─────────────────────────────────────┘
```

---

### 5. Login Proces za Sve Uloge

**Standardni Login Tok:**

```
┌─────────────────────────────────────┐
│  KORISNIK OTVARA APLIKACIJU         │
└────────────────┬────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│  LOGIN EKRAN                        │
│  - Unos email/username              │
│  - Unos lozinke                     │
│  - "Zaboravili ste lozinku?" link   │
│  - Dugme "Prijavi se"               │
└────────────────┬────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│  SISTEM PROVJERA                    │
│  - Provjerava da li email postoji   │
│  - Provjerava da li je lozinka tačna│
│  - Provjerava tip korisnika         │
└────────────────┬────────────────────┘
                 │
        ┌────────┴────────┐
        ▼                 ▼
┌──────────────┐   ┌──────────────┐
│ USPJEŠAN     │   │ NEUSPJEŠAN   │
│ LOGIN        │   │ LOGIN        │
└──────┬───────┘   └──────┬───────┘
       │                  │
       ▼                  ▼
┌──────────────┐   ┌──────────────┐
│ PREUSMJERENJE│   │ PORUKA       │
│ NA DASHBOARD │   │ "Pogrešan    │
│ PREMA ULOZI: │   │  email ili   │
│ - Admin      │   │  lozinka"    │
│ - Mualim     │   └──────────────┘
│ - Roditelj   │
│ - Dijete     │
└──────────────┘
```

---

### 6. Resetovanje Lozinke

**Ko može resetovati lozinku?**

| Uloga | Ko Resetuje Lozinku |
|-------|---------------------|
| **Admin** | Sam resetuje svoju lozinku putem "Zaboravili ste lozinku?" linka |
| **Mualim** | Sam resetuje svoju lozinku putem "Zaboravili ste lozinku?" linka |
| **Roditelj** | Sam resetuje svoju lozinku putem "Zaboravili ste lozinku?" linka |
| **Dijete** | **Roditelj** resetuje lozinku djeteta putem svog dashboarda |

**Tok: Resetovanje Lozinke (Admin, Mualim, Roditelj)**

```
┌──────────────┐
│  KORISNIK    │
└──────┬───────┘
       │ 1. Klikne "Zaboravili ste lozinku?"
       │ 2. Unosi svoj email
       │ 3. Klikne "Pošalji Link"
       ▼
┌─────────────────────────────────────┐
│  SISTEM ŠALJE EMAIL                 │
│  - Link za resetovanje lozinke      │
│  - Link važi 1 sat                  │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  KORISNIK KLIKNE LINK U EMAILU      │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  EKRAN ZA NOVU LOZINKU              │
│  - Unos nove lozinke (2x)           │
│  - Dugme "Resetuj Lozinku"          │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  LOZINKA RESETOVANA                 │
│  - Korisnik može da se prijavi sa   │
│    novom lozinkom                   │
└─────────────────────────────────────┘
```

**Tok: Resetovanje Lozinke Djeteta (Roditelj)**

```
┌──────────┐
│ DIJETE   │ "Zaboravio sam lozinku!"
└────┬─────┘
     │
     ▼
┌──────────┐
│ RODITELJ │
└────┬─────┘
     │ 1. Loguje se na svoj nalog
     │ 2. Klikne "Moja Djeca"
     │ 3. Bira dijete
     │ 4. Klikne "Resetuj Lozinku"
     │ 5. Unosi novu lozinku za dijete (2x)
     │ 6. Klikne "Sačuvaj"
     ▼
┌─────────────────────────────────────┐
│  LOZINKA RESETOVANA                 │
│  - Dijete može da se prijavi sa     │
│    novom lozinkom                   │
│  - Roditelj dijeli novu lozinku sa  │
│    djetetom (lično)                 │
└─────────────────────────────────────┘
```

---

### 7. Sigurnosna Pravila

**Zahtjevi za Lozinku:**
- ✅ Minimalno **8 karaktera**
- ✅ Mora sadržavati **slova** (velika ili mala)
- ✅ Mora sadržavati **brojeve**
- ✅ Preporučeno: specijalni karakteri (!@#$%^&*)
- ❌ NE MOŽE biti ista kao email
- ❌ NE MOŽE biti jednostavna lozinka (npr. "12345678", "password")

**Dvostruka Autentifikacija (2FA):**
- Opciono za Mualime i Roditelje
- Šalje kod na telefon (SMS) ili email
- Povećava sigurnost naloga

**Sesije:**
- Korisnik ostaje prijavljen 30 dana (ako označi "Zapamti me")
- Bez "Zapamti me": Sesija ističe nakon 24 sata
- Admin sesija ističe nakon 12 sati (veća sigurnost)

---

## Prisustvo i Izostanci

### Koncept

Mekteb aplikacija razlikuje **2 različita koncepta** vezana za dolazak učenika na časove:

1. **PRISUSTVO** (Prisutan/Odsutan) - Osnovni evidencija da li je učenik bio na času
2. **IZOSTANCI** (Opravdani/Neopravdani) - Detaljnija evidencija sa razlogom za nepojavljivanje

### Kako Funkcioniše?

```
┌─────────────────────────────────────────────┐
│           DAN MEKTEBA                       │
│                                             │
│  Mualim označava PRISUSTVO za svaki čas:   │
│  ✓ Prisutan                                 │
│  – Odsutan                                  │
└─────────────────┬───────────────────────────┘
                  │
        ┌─────────┴─────────┐
        ▼                   ▼
   ┌─────────┐         ┌─────────┐
   │PRISUTAN │         │ ODSUTAN │
   │         │         │         │
   │ Učenik  │         │ Učenik  │
   │ je bio  │         │ NIJE bio│
   │ na času │         │ na času │
   └─────────┘         └────┬────┘
                            │
                            │ Roditelj ili Mualim
                            │ može dodati IZOSTANAK
                            ▼
                  ┌─────────────────┐
                  │   IZOSTANAK     │
                  │                 │
                  │ Tip:            │
                  │ • Opravdan      │
                  │ • Neopravdan    │
                  │                 │
                  │ Razlog: _____   │
                  └─────────────────┘
```

---

### 1. PRISUSTVO (Attendance)

**Šta je Prisustvo?**
- Osnovna evidencija da li je učenik bio prisutan ili odsutan na određenom času
- **Mualim** označava prisustvo za svaki "Dan mekteba"
- Samo 2 opcije: **Prisutan (✓)** ili **Odsutan (–)**

**Ko Označava Prisustvo?**
- **Mualim** - Označava prisustvo za svoje učenike
- Admin NE označava prisustvo (samo konfigurisanje sistema)

**Kada se Označava Prisustvo?**
- Na dan časa ili neposredno nakon časa
- Mualim može ažurirati prisustvo za prošle časove (u slučaju greške)

**Kako Prisustvo Funkcioniše?**

```
┌──────────┐
│  MUALIM  │
└────┬─────┘
     │ 1. Otvara "Brzo Označavanje Prisustva"
     │ 2. Vidi listu svojih učenika
     │ 3. Odabire datum (danas ili prošli datum)
     │ 4. Označava svaki učenik:
     │    ✓ Prisutan (default - svi su označeni)
     │    – Odsutan (klikne da promijeni status)
     │ 5. Klikne "Sačuvaj Prisustvo"
     ▼
┌─────────────────────────────────────┐
│  SISTEM ČUVA PRISUSTVO              │
│  - Kreira AttendanceRecord za svaki │
│    učenik sa statusom (true/false)  │
│  - Ažurira statistiku prisustva     │
│  - Obavještava roditelje (opciono)  │
└─────────────────────────────────────┘
```

**Pregled Prisustva:**

```
┌──────────────────────────────────────────────────┐
│ PRISUSTVO ZA DATUM: 2025-10-16                   │
├──────────────────────────────────────────────────┤
│ ID │ Ime Učenika      │ Status                   │
├────┼──────────────────┼──────────────────────────┤
│ 1  │ Ahmed Softić     │ ✓ Prisutan               │
│ 2  │ Lejla Hadžić     │ ✓ Prisutan               │
│ 3  │ Emir Mujić       │ – Odsutan                │
│ 4  │ Amar Kapić       │ ✓ Prisutan               │
│ 5  │ Emina Kovač      │ – Odsutan                │
└──────────────────────────────────────────────────┘
```

---

### 2. IZOSTANCI (Absences)

**Šta su Izostanci?**
- **Detaljna evidencija** o razlogu zašto učenik nije bio prisutan
- Dodaje se **samo za odsutne učenike**
- Obavezno sadrži **razlog** izostanka
- Može biti **opravdan** ili **neopravdan**

**Tipovi Izostanaka:**

| Tip Izostanka | Opis | Ko Odobrava |
|---------------|------|-------------|
| **Opravdan** | Učenik ima validan razlog (bolest, породични разлог, итд.) | Roditelj obavještava Mualima |
| **Neopravdan** | Učenik nema validan razlog ili nije obavijestio | Mualim označava ako nema razloga |

**Ko Može Evidentirati Izostanak?**

1. **Mualim** - Može dodati izostanak za bilo kojeg svog učenika
2. **Roditelj** - Može prijaviti opravdan izostanak za svoje dijete (unaprijed ili naknadno)

**Obavezna Polja za Izostanak:**
- ✅ Datum izostanka
- ✅ Učenik
- ✅ Tip izostanka (Opravdan/Neopravdan)
- ✅ Razlog izostanka (tekstualno polje)

---

### 3. Tok: Roditelj Prijavljuje Opravdan Izostanak

```
┌──────────┐
│ RODITELJ │
└────┬─────┘
     │ 1. Loguje se na svoj nalog
     │ 2. Klikne "Moja Djeca"
     │ 3. Bira dijete
     │ 4. Klikne "Prijavi Izostanak"
     │ 5. Popunjava formu:
     │    - Datum izostanka (danas ili budući datum)
     │    - Razlog (npr. "Dijete je bolesno")
     │    - Tip: Opravdan
     │ 6. Klikne "Prijavi"
     ▼
┌─────────────────────────────────────┐
│  SISTEM KREIRA IZOSTANAK            │
│  - Čuva izostanak u bazi            │
│  - Status: Opravdan                 │
│  - Obavještava mualima              │
└─────────────────────────────────────┘
     │
     ▼
┌──────────┐
│  MUALIM  │
│          │
│ Prima    │
│ notifika-│
│ ciju o   │
│ opravda- │
│ nom      │
│ izostanku│
└──────────┘
```

**Primjer - Roditelj prijavljuje izostanak dan ranije:**

```
Datum: 2025-10-15 (utorak)

Roditelj se loguje i prijavljuje izostanak za:
- Dijete: Ahmed Softić
- Datum: 2025-10-16 (srijeda - sutra)
- Razlog: "Ahmed ima zakazan ljekarski pregled"
- Tip: Opravdan

Sistem šalje notifikaciju mualimu:
"Ahmed Softić neće biti prisutan 16.10.2025. - Opravdan izostanak: Ljekarski pregled"
```

---

### 4. Tok: Mualim Evidentira Neopravdan Izostanak

```
┌──────────┐
│  MUALIM  │
└────┬─────┘
     │ 1. Označava prisustvo (učenik je odsutan)
     │ 2. Nakon 24h - ako roditelj nije prijavio razlog
     │ 3. Mualim otvara detalje učenika
     │ 4. Klikne "Evidentiraj Izostanak"
     │ 5. Popunjava formu:
     │    - Datum izostanka
     │    - Razlog (npr. "Bez obavještenja")
     │    - Tip: Neopravdan
     │ 6. Klikne "Sačuvaj"
     ▼
┌─────────────────────────────────────┐
│  SISTEM KREIRA IZOSTANAK            │
│  - Čuva izostanak u bazi            │
│  - Status: Neopravdan               │
│  - Obavještava roditelja            │
└─────────────────────────────────────┘
     │
     ▼
┌──────────┐
│ RODITELJ │
│          │
│ Prima    │
│ notifika-│
│ ciju o   │
│ neopravda│
│ nom      │
│ izostanku│
└──────────┘
```

---

### 5. Pregled Izostanaka

**Mualim Pregled:**

```
┌──────────────────────────────────────────────────────────────┐
│ IZOSTANCI ZA AHMED SOFTIĆ                                    │
├──────────────────────────────────────────────────────────────┤
│ Datum      │ Tip         │ Razlog                            │
├────────────┼─────────────┼───────────────────────────────────┤
│ 2025-10-16 │ ✓ Opravdan  │ Ljekarski pregled                 │
│ 2025-10-10 │ ✓ Opravdan  │ Porodična obaveza                 │
│ 2025-10-05 │ – Neopravdan│ Bez obavještenja                  │
│ 2025-09-28 │ ✓ Opravdan  │ Bolest (temperatura)              │
└──────────────────────────────────────────────────────────────┘

STATISTIKA IZOSTANAKA:
- Ukupno izostanaka: 4
- Opravdani: 3 (75%)
- Neopravdani: 1 (25%)
```

**Roditelj Pregled:**

```
┌──────────────────────────────────────────────────────────────┐
│ IZOSTANCI MOJE DJECE                                         │
├──────────────────────────────────────────────────────────────┤
│ Dijete: Ahmed Softić                                         │
│                                                              │
│ Datum      │ Tip         │ Razlog                            │
├────────────┼─────────────┼───────────────────────────────────┤
│ 2025-10-16 │ ✓ Opravdan  │ Ljekarski pregled                 │
│ 2025-10-10 │ ✓ Opravdan  │ Porodična obaveza                 │
│ 2025-10-05 │ – Neopravdan│ Bez obavještenja (Mualim)         │
│ 2025-09-28 │ ✓ Opravdan  │ Bolest (temperatura)              │
└──────────────────────────────────────────────────────────────┘

⚠️ UPOZORENJE: Ahmed ima 1 neopravdan izostanak!
```

---

### 6. Razlika između Prisustva i Izostanaka

| Aspekt | PRISUSTVO | IZOSTANCI |
|--------|-----------|-----------|
| **Svrha** | Osnovna evidencija dolaska | Detaljna evidencija razloga |
| **Ko Evidentira** | Mualim | Mualim ili Roditelj |
| **Kada** | Na dan časa | Može biti unaprijed ili naknadno |
| **Obavezno Polje** | Prisutan/Odsutan | Tip + Razlog |
| **Tipovi** | 2 (Prisutan, Odsutan) | 2 (Opravdan, Neopravdan) |
| **Statistika** | % prisustva | Broj opravdanih/neopravdanih |

---

### 7. Notifikacije Roditeljima

**Automatske Notifikacije:**

1. **Nakon Označavanja Prisustva** (Opciono - roditelj može uključiti u postavkama)
   - Roditelj prima obavještenje: "Ahmed je bio prisutan na času 16.10.2025."

2. **Neopravdan Izostanak**
   - Roditelj prima obavještenje: "Ahmed ima neopravdan izostanak za 16.10.2025."

3. **Threshold Upozorenja** (npr. 3 neopravdana izostanka)
   - Roditelj prima upozorenje: "⚠️ Ahmed ima 3 neopravdana izostanka. Molimo kontaktirajte mualima."

---

### 8. Pravila i Benefiti

**Pravila:**
- ✅ Svaki učenik MORA imati evidenciju prisustva za svaki "Dan mekteba"
- ✅ Izostanci se dodaju SAMO za odsutne učenike
- ✅ Razlog izostanka je OBAVEZAN
- ✅ Roditelj može prijaviti opravdan izostanak UNAPRIJED (prije dana časa)
- ✅ Mualim može promijeniti tip izostanka (npr. iz neopravdanog u opravdan ako naknadno dobije razlog)
- ⚠️ Neopravdani izostanci utiču na statistiku učenika
- ⚠️ Previše neopravdanih izostanaka može biti razlog za razgovor sa roditeljem

**Benefiti Sistema:**
- ✅ Jasna evidencija prisustva i izostanaka
- ✅ Transparentnost za roditelje
- ✅ Lakše praćenje razloga za izostanke
- ✅ Automatske notifikacije i upozorenja
- ✅ Statistika opravdanih/neopravdanih izostanaka
- ✅ Bolji uvid u discipline učenika

---

## Kalendar i Raspored Časova

### Koncept

Mekteb aplikacija koristi koncept **"Dan Mekteba"** - određeni dan u sedmici kada se održavaju časovi. Admin ili Mualim konfigurišu raspored časova, a sistem automatski vodi evidenciju i podsjeća korisnike.

### Kako Funkcioniše?

```
┌─────────────────────────────────────────────┐
│        ADMIN KONFIGURACIJA                  │
│                                             │
│  Admin postavlja globalne parametre:        │
│  • Dani u sedmici kada je mekteb            │
│  • Vrijeme početka i završetka časova       │
│  • Praznici i slobodni dani                 │
└─────────────────┬───────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────┐
│        MUALIM KONFIGURACIJA                 │
│                                             │
│  Mualim može dodatno postaviti:             │
│  • Svoje dane kada predaje                  │
│  • Vrijeme svojih časova (ako se razlikuje) │
│  • Napomene za određene dane                │
└─────────────────┬───────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────┐
│        AUTOMATSKA EVIDENCIJA                │
│                                             │
│  Sistem automatski:                         │
│  • Kreira "Dan Mekteba" za svaki zakazan dan│
│  • Podsjeća Mualima da označi prisustvo     │
│  • Obavještava Roditelje i Djecu o časovima │
└─────────────────────────────────────────────┘
```

---

### 1. Šta je "Dan Mekteba"?

**Dan Mekteba** je termin koji označava **dan kada se održavaju časovi** u mektebu.

**Primjer:**
```
Mekteb "Nur" ima nastavu:
- Subotom od 10:00 do 12:00
- Nedjeljom od 10:00 do 12:00

Znači "Dan Mekteba" je:
- Subota (10:00-12:00)
- Nedjelja (10:00-12:00)
```

**Karakteristike:**
- ✅ Admin ili Mualim postavlja koje dane u sedmici su časovi
- ✅ Može biti više dana u sedmici
- ✅ Svaki "Dan Mekteba" ima početak i završetak
- ✅ Mualim označava prisustvo za svaki "Dan Mekteba"
- ✅ Sistem automatski vodi statistiku prisustva

---

### 2. Raspored Časova

**Ko Konfigurše Raspored?**

1. **Admin** - Postavlja globalni raspored za cijeli mekteb
2. **Mualim** - Može postaviti svoj lični raspored (ako se razlikuje od globalnog)

**Admin Globalni Raspored:**

```
┌──────────┐
│  ADMIN   │
└────┬─────┘
     │ 1. Klikne "Sistemske Postavke"
     │ 2. Klikne "Raspored Časova"
     │ 3. Bira dane u sedmici:
     │    ☑ Subota
     │    ☑ Nedjelja
     │    ☐ Ponedjeljak
     │    ☐ Utorak
     │    ☐ Srijeda
     │    ☐ Četvrtak
     │    ☐ Petak
     │ 4. Postavlja vrijeme:
     │    - Početak: 10:00
     │    - Završetak: 12:00
     │ 5. Klikne "Sačuvaj Raspored"
     ▼
┌─────────────────────────────────────┐
│  RASPORED POSTAVLJEN                │
│  - Subota i Nedjelja = Dan Mekteba  │
│  - Vrijeme: 10:00 - 12:00           │
└─────────────────────────────────────┘
```

**Mualim Lični Raspored:**

```
┌──────────┐
│  MUALIM  │
└────┬─────┘
     │ 1. Klikne "Moj Raspored"
     │ 2. Vidi globalni raspored (default)
     │ 3. Može prilagoditi svoj raspored:
     │    - Dodati dodatni dan
     │    - Promijeniti vrijeme
     │    - Dodati napomenu
     │ 4. Klikne "Sačuvaj Moj Raspored"
     ▼
┌─────────────────────────────────────┐
│  LIČNI RASPORED POSTAVLJEN          │
│  - Mualim sada ima svoj raspored    │
│  - Koristi se za njegove učenike    │
└─────────────────────────────────────┘
```

---

### 3. Primjer Rasporeda

**Globalni Raspored Mekteba:**

```
┌────────────────────────────────────────────────────┐
│ RASPORED ČASOVA - MEKTEB "NUR"                     │
├────────────────────────────────────────────────────┤
│ Dan          │ Vrijeme        │ Status             │
├──────────────┼────────────────┼────────────────────┤
│ Ponedjeljak  │ –              │ NEMA NASTAVE       │
│ Utorak       │ –              │ NEMA NASTAVE       │
│ Srijeda      │ –              │ NEMA NASTAVE       │
│ Četvrtak     │ –              │ NEMA NASTAVE       │
│ Petak        │ –              │ NEMA NASTAVE       │
│ Subota       │ 10:00 - 12:00  │ ✓ DAN MEKTEBA      │
│ Nedjelja     │ 10:00 - 12:00  │ ✓ DAN MEKTEBA      │
└────────────────────────────────────────────────────┘
```

**Lični Raspored Mualima (može se razlikovati):**

```
┌────────────────────────────────────────────────────┐
│ RASPORED ČASOVA - MUALIM AHMED SOFTIĆ              │
├────────────────────────────────────────────────────┤
│ Dan          │ Vrijeme        │ Status             │
├──────────────┼────────────────┼────────────────────┤
│ Ponedjeljak  │ –              │ NEMA NASTAVE       │
│ Utorak       │ –              │ NEMA NASTAVE       │
│ Srijeda      │ 18:00 - 19:30  │ ✓ DAN MEKTEBA      │
│ Četvrtak     │ –              │ NEMA NASTAVE       │
│ Petak        │ –              │ NEMA NASTAVE       │
│ Subota       │ 10:00 - 12:00  │ ✓ DAN MEKTEBA      │
│ Nedjelja     │ –              │ NEMA NASTAVE       │
└────────────────────────────────────────────────────┘

NAPOMENA: Ovaj mualim ima časove Srijedom i Subotom
```

---

### 4. Automatsko Kreiranje "Dana Mekteba"

**Sistem automatski kreira "Dan Mekteba" za svaki zakazani dan:**

```
┌─────────────────────────────────────┐
│  SISTEM - SVAKI DAN U 00:00         │
└────────────────┬────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│  PROVJERA: Da li je danas "Dan      │
│  Mekteba" prema rasporedu?          │
└────────────────┬────────────────────┘
                 │
        ┌────────┴────────┐
        ▼                 ▼
┌──────────────┐   ┌──────────────┐
│  DA - Danas  │   │  NE - Danas  │
│  je Dan      │   │  nema        │
│  Mekteba     │   │  nastave     │
└──────┬───────┘   └──────────────┘
       │
       ▼
┌─────────────────────────────────────┐
│  SISTEM KREIRA "DAN MEKTEBA"        │
│  - Šalje notifikaciju Mualimima:    │
│    "Danas je Dan Mekteba - ne       │
│     zaboravi označiti prisustvo!"   │
│  - Šalje notifikaciju Roditeljima:  │
│    "Danas je Dan Mekteba za vaše    │
│     dijete (10:00-12:00)"           │
│  - Šalje notifikaciju Djeci:        │
│    "Danas je Dan Mekteba! 📖"       │
└─────────────────────────────────────┘
```

---

### 5. Vikendi i Slobodni Dani

**Vikendi (bez nastave):**

U većini slučajeva, mekteb ima nastavu **vikendom** (subota i nedjelja), ali u nekim slučajevima može biti i radnim danima.

**Primjer 1: Nastava vikendom**
```
Ponedeljak - Petak: NEMA NASTAVE (djeca imaju redovnu školu)
Subota - Nedjelja: DAN MEKTEBA (časovi mekteba)
```

**Primjer 2: Nastava radnim danima**
```
Ponedjeljak: NEMA NASTAVE
Utorak: DAN MEKTEBA (18:00-19:30)
Srijeda: DAN MEKTEBA (18:00-19:30)
Četvrtak: NEMA NASTAVE
Petak: NEMA NASTAVE
Subota: NEMA NASTAVE
Nedjelja: NEMA NASTAVE
```

---

### 6. Praznici i Vanredni Slobodni Dani

**Admin može dodati praznik ili slobodan dan:**

```
┌──────────┐
│  ADMIN   │
└────┬─────┘
     │ 1. Klikne "Sistemske Postavke"
     │ 2. Klikne "Praznici i Slobodni Dani"
     │ 3. Klikne "Dodaj Praznik"
     │ 4. Popunjava formu:
     │    - Naziv: "Ramazan Bajram"
     │    - Datum od: 31.03.2025
     │    - Datum do: 02.04.2025
     │    - Razlog: "Ramazan Bajram - vjerski praznik"
     │ 5. Klikne "Sačuvaj"
     ▼
┌─────────────────────────────────────┐
│  PRAZNIK DODAT                      │
│  - Sistem neće kreirati "Dan        │
│    Mekteba" za te datume            │
│  - Svi korisnici primaju            │
│    notifikaciju o prazniku          │
└─────────────────────────────────────┘
```

**Pregled Praznika:**

```
┌────────────────────────────────────────────────────────┐
│ PRAZNICI I SLOBODNI DANI - 2025                        │
├────────────────────────────────────────────────────────┤
│ Datum           │ Naziv              │ Razlog          │
├─────────────────┼────────────────────┼─────────────────┤
│ 31.03 - 02.04   │ Ramazan Bajram     │ Vjerski praznik │
│ 07.06 - 09.06   │ Kurban Bajram      │ Vjerski praznik │
│ 01.09 - 07.09   │ Ljetna Pauza       │ Ljetni odmor    │
│ 25.12 - 31.12   │ Zimska Pauza       │ Zimski odmor    │
└────────────────────────────────────────────────────────┘
```

---

### 7. Notifikacije o Časovima

**Automatske Notifikacije:**

**1. Dan Prije Časa (Podsjetnik)**
```
Primatelj: Roditelj i Dijete
Poruka: "Sutra je Dan Mekteba! 📚
         Vrijeme: 10:00 - 12:00
         Mualim: Ahmed Softić"
```

**2. Na Dan Časa (Jutro)**
```
Primatelj: Mualim, Roditelj, Dijete
Poruka (Mualim): "Danas je Dan Mekteba - ne zaboravi označiti prisustvo!"
Poruka (Roditelj): "Danas je Dan Mekteba za vaše dijete Ahmed (10:00-12:00)"
Poruka (Dijete): "Danas je Dan Mekteba! 📖 Vidimo se na času!"
```

**3. Nakon Časa (Ako Mualim Nije Označio Prisustvo)**
```
Primatelj: Mualim
Poruka: "Nisi označio prisustvo za današnji čas. Molimo označite prisustvo što prije."
```

---

### 8. Kalendar - Pregled Mjeseca

**Mualim, Roditelj i Dijete mogu vidjeti kalendar sa "Danima Mekteba":**

```
┌────────────────────────────────────────────────────────┐
│ KALENDAR - OKTOBAR 2025                                │
├────────────────────────────────────────────────────────┤
│ Pon │ Uto │ Sri │ Čet │ Pet │ Sub │ Ned │              │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┤              │
│  –  │  –  │  1  │  2  │  3  │  4📖│  5📖│              │
│  6  │  7  │  8  │  9  │ 10  │ 11📖│ 12📖│              │
│ 13  │ 14  │ 15  │ 16  │ 17  │ 18📖│ 19📖│              │
│ 20  │ 21  │ 22  │ 23  │ 24  │ 25📖│ 26📖│              │
│ 27  │ 28  │ 29  │ 30  │ 31  │  –  │  –  │              │
└────────────────────────────────────────────────────────┘

📖 = Dan Mekteba (čas)
– = Nema nastave
```

**Klik na Dan Mekteba prikazuje detalje:**

```
┌────────────────────────────────────────────────────────┐
│ DAN MEKTEBA - 04.10.2025 (Subota)                      │
├────────────────────────────────────────────────────────┤
│ Vrijeme: 10:00 - 12:00                                 │
│ Mualim: Ahmed Softić                                   │
│ Razred: I Razred - Osnove                              │
│ Prisustvo: ✓ Označeno (85% prisutnih)                  │
│ Napomena: –                                            │
└────────────────────────────────────────────────────────┘
```

---

### 9. Benefiti Kalendarskog Sistema

**Za Mualime:**
- ✅ Jasno vidi kada ima časove
- ✅ Dobija podsjetnik da označi prisustvo
- ✅ Može lako planirati nastavu unaprijed
- ✅ Vidi statistiku prisustva po danima

**Za Roditelje:**
- ✅ Tačno znaju kada djeca imaju časove
- ✅ Dobijaju podsjetnik dan prije
- ✅ Mogu planirati svoj raspored
- ✅ Vide sve časove u kalendaru

**Za Djecu:**
- ✅ Znaju kada su časovi
- ✅ Dobijaju podsjetnik
- ✅ Ne propuštaju časove
- ✅ Vide svoj napredak po danima

---

### 10. Struktura Podataka - Dan Mekteba

```typescript
interface MektebDay {
  id: number;
  date: string;              // ISO format (yyyy-mm-dd)
  dayOfWeek: number;         // 0 (nedjelja) do 6 (subota)
  startTime: string;         // HH:MM (npr. "10:00")
  endTime: string;           // HH:MM (npr. "12:00")
  mualimId?: number;         // Opciono - ako je specifično za mualima
  razredId?: number;         // Opciono - ako je specifično za razred
  attendanceMarked: boolean; // Da li je prisustvo označeno
  notes?: string;            // Napomene za taj dan
}

interface Holiday {
  id: number;
  name: string;              // Naziv praznika
  dateFrom: string;          // ISO format (yyyy-mm-dd)
  dateTo: string;            // ISO format (yyyy-mm-dd)
  reason: string;            // Razlog (vjerski praznik, ljetna pauza, itd.)
  type: "holiday" | "break"; // Tip slobodnog dana
}

interface Schedule {
  id: number;
  dayOfWeek: number;         // 0 (nedjelja) do 6 (subota)
  startTime: string;         // HH:MM
  endTime: string;           // HH:MM
  mualimId?: number;         // Opciono - globalni raspored ako nema mualimId
  isActive: boolean;         // Da li je aktivan
}
```

---

## Razredi (Nivoi Učenja)

Mekteb aplikacija koristi **5 razreda** učenja, gdje svaki razred predstavlja određeni nivo znanja:

### I Razred - Osnove
**Fokus**: Osnovne teme islamskog vjerovanja i prakse

**Predmeti u ovom razredu:**
- **Akida (📖)** - Osnove imana i vjerovanja
- **Fikh (🕌)** - Osnove namaza, posta i drugih ibadeta
- **Ahlak (🤝)** - Lijepo ponašanje prema drugima
- **Sira (📚)** - Osnove iz života Poslanika a.s.
- **Kur'an i Tedžvid (📿)** - Osnove učenja Kur'ana i kratke sure

**Ciljna grupa**: Početnici (obično djeca 7-9 godina)

### II Razred - Sufara
**Fokus**: Proširivanje znanja o ibadetima

**Predmeti u ovom razredu:**
- **Akida (📖)** - Dublje razumijevanje akide
- **Fikh (🕌)** - Prošireno znanje o namazu, postu, zekatu
- **Ahlak (🤝)** - Ahlak u različitim situacijama
- **Sira (📚)** - Proširenje znanja o Siri
- **Kur'an i Tedžvid (📿)** - Učenje sura i ajeta napamet

**Ciljna grupa**: Djeca koja su savladala I razred

### III Razred - Hatma
**Fokus**: Završavanje osnovnog programa i učenje cijelog Kur'ana

**Predmeti u ovom razredu:**
- **Akida (📖)** - Napredna akida
- **Fikh (🕌)** - Fikh propisi u detaljima
- **Ahlak (🤝)** - Napredni ahlak
- **Sira (📚)** - Kompletan pregled Sire
- **Kur'an i Tedžvid (📿)** - Hatma (čitanje cijelog Kur'ana), tedžvid

**Ciljna grupa**: Napredni učenici

### IV Razred - Ilmihal
**Fokus**: Detalji islamskih propisa

**Predmeti u ovom razredu:**
- **Akida (📖)** - Detaljno proučavanje imana
- **Ilmihal (🕌)** - Islamsko pravo u detaljima
- **Ahlak (🤝)** - Ahlak u svim aspektima života
- **Historija Islama (📚)** - Historija islama i kalifata
- **Kur'an i Tefsir (📿)** - Napredni tedžvid i tefsir

**Ciljna grupa**: Napredni učenici koji žele detaljnije znanje

### V Razred - Hifz
**Fokus**: Hafiz program - učenje Kur'ana napamet

**Predmeti u ovom razredu:**
- **Akida (📖)** - Duboko proučavanje vjerovanja
- **Fikh (🕌)** - Fikh za napredne
- **Ahlak (🤝)** - Uzvišeni ahlak
- **Historija Islama (📚)** - Duboka historija islama
- **Hifz (📿)** - Učenje Kur'ana napamet, napredni tedžvid

**Ciljna grupa**: Učenici koji žele postati hafizi

---

## Funkcionalnosti po Ulogama

### Admin Funkcionalnosti
| Funkcionalnost | Opis |
|----------------|------|
| **UPRAVLJANJE KORISNICIMA** | |
| Upravljanje učenicima | Dodavanje/uređivanje/brisanje učenika, dodjeljivanje mualimom i razredima |
| Upravljanje mualimima | Dodavanje/uređivanje/brisanje mualima, dodjeljivanje razredima |
| Dodjeljivanje mualima razredima | Dodjela mualima određenim razredima za predavanje |
| Uklanjanje mualima iz razreda | Uklanjanje dodjele mualima iz razreda |
| Upravljanje roditeljima | Dodavanje/uređivanje/brisanje roditelja |
| **UPRAVLJANJE RAZREDIMA** | |
| Kreiranje razreda | Dodavanje novih razreda (nivoa učenja) |
| Uređivanje razreda | Izmjena naziva, opisa, redoslijeda razreda |
| Brisanje razreda | Uklanjanje razreda iz sistema |
| **UPRAVLJANJE PREDMETA** | |
| Kreiranje predmeta | Dodavanje novih predmeta u razrede sa ikonom i opisom |
| Uređivanje predmeta | Izmjena naziva, ikone, opisa predmeta |
| Dodjeljivanje predmeta | Povezivanje predmeta sa razredima |
| Brisanje predmeta | Uklanjanje predmeta iz sistema |
| **UPRAVLJANJE LEKCIJA** | |
| Kreiranje lekcije | Dodavanje novih lekcija unutar predmeta |
| Uređivanje lekcije | Izmjena naziva, sadržaja, redoslijeda lekcija |
| Brisanje lekcije | Uklanjanje lekcija iz predmeta |
| **SISTEMSKE POSTAVKE** | |
| Konfigurisanje mekteba | Postavljanje osnovnih informacija o mektebu |
| Upravljanje notifikacijama | Konfigurisanje sistemskih obavještenja |
| Postavke pristupa | Upravljanje dozvolama i pristupom

### Mualim Funkcionalnosti
| Funkcionalnost | Opis |
|----------------|------|
| **Upravljanje nalogom** | Profil, lozinka, slika, postavke, notifikacije |
| Statistika grupe | Pregled statistike svojih učenika |
| **Brzo označavanje prisustva** | Checkbox lista za brzo označavanje prisustva |
| Učenici po stepenima | Pregled svojih učenika grupisanih po stepenima |
| Upravljanje stepenima | Detaljni pregled i upravljanje za svaki stepen (3 taba) |
| Evidencija prisustva | Označavanje prisustva za određeni datum |
| Historija prisustva | Pregled i uređivanje prošlog prisustva |
| Plan i program | Kreiranje planova nastave za stepene |
| Detalji učenika | Kompletna kartica svakog učenika |
| Slanje poruka | Poruke učenicima, roditeljima ili oboje |
| Evidencija izostanka | Evidentiranje izostanka za učenika |
| Ažuriranje napretka | Ažuriranje napretka učenika po predmetima |
| Privatne napomene | Pisanje privatnih bilješki o učenicima |
| Prijem notifikacija | Prijem poruka od roditelja i sistemskih obavještenja |

### Roditelj Funkcionalnosti
| Funkcionalnost | Opis |
|----------------|------|
| **Upravljanje svojim nalogom** | Profil, lozinka, slika, postavke, notifikacije |
| **Upravljanje nalogom djece** | Postavlja lozinku, ažurira podatke, privatnost |
| Pregled djece | Kartice za svako dijete sa osnovnim informacijama |
| Prisustvo | Praćenje prisustva djece |
| Napredak po predmetima | Detaljan prikaz napretka za svaki predmet |
| Poruke od mualima | Prijem i čitanje poruka od mualima |
| Slanje poruka | Mogućnost slanja poruka mualimima |
| Osvojeni bedževi | Pregled postignuća djece |
| Zadaci | Uvid u zadatke koje djeca imaju |

### Dijete (Učenik) Funkcionalnosti
| Funkcionalnost | Opis |
|----------------|------|
| **Upravljanje nalogom** | Profil, lozinka, slika, postavke (ograničeno) |
| Lični dashboard | Personalizovani prikaz sa imenom i dobrodošlicom |
| Moja statistika | Pregled svog stepena, prisustva i napretka |
| Predmeti | Detaljan prikaz svih 5 predmeta sa lekcijama |
| Napredak po predmetima | Progress bar za svaki predmet |
| Postignuća | Prikaz osvojenih bedževa i nagrada |
| Prisustvo | Uvid u svoje prisustvo |
| Zadaci | Lista aktivnih i završenih zadataka |
| Gamifikacija | Motivacione poruke, bedževi, rang na grupi |

---

## Tok Podataka i Interakcije

### 1. Upis Novog Učenika
```
┌──────────┐
│  ADMIN   │
└────┬─────┘
     │ 1. Klikne "Upiši novo dijete"
     │ 2. Popunjava formu:
     │    - Podaci o djetetu (ime, prezime, datum rođenja, grad)
     │    - Podaci o roditelju (ime, prezime, email, telefon)
     │ 3. Klikne "Upiši dijete"
     ▼
┌─────────────────────────────────────────────────┐
│           SISTEM OBRAĐUJE                       │
│  - Kreira novog roditelja (ili pronalazi postojećeg po email-u) │
│  - Kreira novo dijete i povezuje sa roditeljem  │
│  - Dodaje dijete u sistem sa default stepenom (I stepen) │
│  - Dodijeljuje default mualima (ID 1)           │
│  - Inicijalizuje prazan napredak (0% za sve predmete) │
│  - Kreira aktivnost "Novo dijete upisano"       │
└─────────────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────┐
│  REZULTAT                       │
│  - Dijete je dodato u sistem    │
│  - Roditelj dobio/povezao dijete│
│  - Mualim dobio novog učenika   │
└─────────────────────────────────┘
```

### 2. Evidentiranje Prisustva
```
┌──────────┐
│  MUALIM  │
└────┬─────┘
     │ 1. Otvara "Brzo označavanje prisustva"
     │ 2. Vidi checkbox listu svojih učenika
     │ 3. Odabire datum
     │ 4. Označava odsutne učenike (ostali su automatski prisutni)
     │ 5. Klikne "Sačuvaj prisustvo"
     ▼
┌──────────────────────────────────────────────┐
│         SISTEM OBRAĐUJE                      │
│  - Za svaki učenik kreira AttendanceRecord   │
│  - Dodaje record sa datumom i statusom       │
│  - Ažurira statistiku prisustva              │
└──────────────────────────────────────────────┘
     │
     ├──────────────────┐
     ▼                  ▼
┌──────────┐     ┌──────────┐
│ RODITELJ │     │ DIJETE   │
│          │     │          │
│ Vidi     │     │ Vidi     │
│ prisustvo│     │ prisustvo│
│ svoje    │     │ svoje    │
│ djece    │     │          │
└──────────┘     └──────────┘
```

### 3. Ažuriranje Napretka Učenika
```
┌──────────┐
│  MUALIM  │
└────┬─────┘
     │ 1. Otvara "Detalji učenika"
     │ 2. Vidi napredak po predmetima
     │ 3. Označava lekcije kao završene
     │ 4. Ažurira procenat napretka
     ▼
┌─────────────────────────────────────────────┐
│        SISTEM OBRAĐUJE                      │
│ - Ažurira progress objekat učenika          │
│ - Provjera da li je učenik zaslužio bedž    │
│ - Ako je zaslužio, dodaje bedž u listu      │
│ - Kreira notifikaciju za učenika            │
└─────────────────────────────────────────────┘
     │
     ├──────────────────┐
     ▼                  ▼
┌──────────┐     ┌──────────┐
│ RODITELJ │     │ DIJETE   │
│          │     │          │
│ Vidi     │     │ Vidi     │
│ ažurirani│     │ ažurirani│
│ napredak │     │ napredak │
│ djeteta  │     │ i bedževe│
└──────────┘     └──────────┘
```

### 4. Komunikacija između Uloga
```
┌──────────┐                          ┌──────────┐
│ RODITELJ │ ──── Šalje poruku ────▶ │  MUALIM  │
└──────────┘                          └────┬─────┘
     ▲                                     │
     │                                     │
     │ ◀───── Odgovara porukom ────────────┘
     │
     │
     │       ┌──────────┐
     └────▶  │ DIJETE   │
             │          │
             │ Prima    │
             │ poruku   │
             └──────────┘

┌──────────┐                          ┌──────────┐
│  MUALIM  │ ──── Šalje poruku ────▶ │ DIJETE   │
└──────────┘                          └──────────┘
                                            │
┌──────────┐                                │
│  MUALIM  │ ──── Šalje poruku ─────────────┤
└──────────┘                          └──────────┘
     │                                ┌──────────┐
     └────────── Šalje poruku ──────▶│ RODITELJ │
                                     └──────────┘
```

---

## Struktura Podataka

### 1. Student (Učenik)
```typescript
interface Student {
  id: number;
  firstName: string;
  lastName: string;
  fatherName: string;        // Ime roditelja
  dateOfBirth: string;       // ISO format
  city?: string;             // Grad (opcionalno)
  phone: string;
  profileImage?: string;     // URL slike profila (opcionalno)
  stepen: 1 | 2 | 3 | 4 | 5; // Stepen učenika
  mualimId: number;          // ID mualima kojem pripada
  parentId: number;          // ID roditelja
  progress: {
    akida: number;           // Napredak u Akidi (0-100)
    fikh: number;            // Napredak u Fikhu (0-100)
    ahlak: number;           // Napredak u Ahlaku (0-100)
    sira: number;            // Napredak u Siri (0-100)
    kuran: number;           // Napredak u Kur'anu (0-100)
  };
  attendance: AttendanceRecord[]; // Istorija prisustva
  badges: string[];          // Lista osvojenih bedževa
  notes?: string;            // Privatne napomene mualima
  // Postavke profila
  settings?: {
    notifications: boolean;  // Da li su notifikacije uključene
    theme?: "light" | "dark"; // Tema (svijetla/tamna)
    language?: string;       // Jezik
  };
}
```

### 2. Mualim (Predavač)
```typescript
interface Mualim {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  profileImage?: string;     // URL slike profila (opcionalno)
  bio?: string;              // Kratka biografija (opcionalno)
  razredIds: number[];       // Razredi kojima predaje (dodjeljuje admin) (npr. [1, 2])
  studentIds: number[];      // Lista ID-jeva učenika koje predaje (dodjeljuje admin)
  // Postavke profila
  settings?: {
    emailNotifications: boolean; // Email notifikacije
    smsNotifications: boolean;   // SMS notifikacije
    twoFactorAuth: boolean;      // Dvostruka autentifikacija
  };
}
```

### 3. Parent (Roditelj)
```typescript
interface Parent {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;          // Adresa (opcionalno)
  profileImage?: string;     // URL slike profila (opcionalno)
  childrenIds: number[];     // Lista ID-jeva svoje djece
  // Postavke profila
  settings?: {
    emailNotifications: boolean; // Email notifikacije
    smsNotifications: boolean;   // SMS notifikacije
    twoFactorAuth: boolean;      // Dvostruka autentifikacija
    notifyOnAttendance: boolean; // Obavještenje o prisustvu djece
    notifyOnProgress: boolean;   // Obavještenje o napretku djece
  };
}
```

### 4. Razred (Razred/Nivo učenja)
```typescript
interface Razred {
  id: number;
  name: string;              // Npr. "I Razred - Osnove"
  description: string;       // Opis razreda
  order: number;             // Redoslijed (1, 2, 3, 4, 5)
  predmetIds: number[];      // Lista ID-jeva predmeta koji pripadaju ovom razredu
}
```

### 5. Subject (Predmet)
```typescript
interface Subject {
  id: number;
  name: string;              // Npr. "Akida", "Fikh", "Ahlak"
  icon: string;              // Emoji ikona
  description: string;       // Opis predmeta
  razredId: number;          // ID razreda kojem pripada
  lessons: Lesson[];         // Lista lekcija
}

interface Lesson {
  id: number;
  title: string;             // Naslov lekcije
  description?: string;      // Opis lekcije (opcionalno)
  order: number;             // Redoslijed lekcije
  completed: boolean;        // Da li je završena
}
```

### 6. Assignment (Zadatak)
```typescript
interface Assignment {
  id: number;
  title: string;
  description: string;
  subjectId: number;         // ID predmeta
  mualimId: number;          // ID mualima koji je zadao
  studentIds: number[];      // Lista učenika kojima je zadato
  dueDate: string;           // Rok za predaju
  status: "pending" | "completed";
  grade?: string;            // Ocjena (ako je završeno)
}
```

### 7. Achievement (Bedž)
```typescript
interface Achievement {
  id: string;                // Npr. "100-percent-attendance"
  name: string;              // Naziv bedža
  icon: string;              // Emoji ikona
  description: string;       // Opis postignuća
}
```

**Dostupni Bedževi:**
- 🎯 **100% Prisustvo** - Prisutan na svakom času ovaj mjesec
- ⭐ **Prvi Stepen Majstor** - Završio I stepen sa odličnim uspjehom
- ⭐⭐ **Drugi Stepen Majstor** - Završio II stepen sa odličnim uspjehom
- ⭐⭐⭐ **Treći Stepen Majstor** - Završio III stepen sa odličnim uspjehom
- ⭐⭐⭐⭐ **Četvrti Stepen Majstor** - Završio IV stepen sa odličnim uspjehom
- 💎 **Hafiz U Razvoju** - Odlično napreduje u V stepenu - Hifz
- 📖 **Akida Ekspert** - Završio Akida predmet sa 100%
- 🔥 **10 Dana Zaredom** - Dolazio na čas 10 dana zaredom
- 🏆 **Top 3 U Grupi** - Među 3 najbolja učenika u stepenu

### 8. Notification (Notifikacija/Poruka)
```typescript
interface Notification {
  id: number;
  userId: number;
  userType: "student" | "parent" | "mualim" | "admin";
  title: string;
  message: string;
  type: "assignment" | "message" | "attendance" | "progress" | "general";
  read: boolean;
  createdAt: string;         // ISO timestamp
}
```

### 9. AttendanceRecord (Evidencija Prisustva)
```typescript
interface AttendanceRecord {
  date: string;              // ISO format (yyyy-mm-dd)
  present: boolean;          // true = prisutan, false = odsutan
}
```

### 10. Activity (Sistemska Aktivnost)
```typescript
interface Activity {
  id: number;
  type: "student_added" | "stepen_completed" | "attendance_marked" | "message_sent";
  message: string;           // Opis aktivnosti
  timestamp: string;         // Relativan timestamp (npr. "prije 2h")
}
```

---

## Hijerarhija: Razredi → Predmeti → Lekcije

### Struktura Sistema

```
RAZRED (npr. I Razred - Osnove)
    │
    ├── PREDMET: Akida (📖)
    │   ├── LEKCIJA: Šest temelja imana
    │   ├── LEKCIJA: Allah i Njegova svojstva
    │   ├── LEKCIJA: Meleki i njihove dužnosti
    │   └── LEKCIJA: Ahiret i Dan sudnji
    │
    ├── PREDMET: Fikh (🕌)
    │   ├── LEKCIJA: Abdest i namaz
    │   ├── LEKCIJA: Post i njegovi propisi
    │   ├── LEKCIJA: Zekat i sadaka
    │   └── LEKCIJA: Hadž i umra
    │
    ├── PREDMET: Ahlak (🤝)
    │   ├── LEKCIJA: Iskrenost i poštenje
    │   ├── LEKCIJA: Ljubav prema roditeljima
    │   ├── LEKCIJA: Dobročinstvo prema komšijama
    │   └── LEKCIJA: Skromnost i poniznost
    │
    ├── PREDMET: Sira (📚)
    │   ├── LEKCIJA: Rođenje Muhammeda a.s.
    │   ├── LEKCIJA: Objava i poslanstvo
    │   ├── LEKCIJA: Medinski period
    │   └── LEKCIJA: Posljednja hutba
    │
    └── PREDMET: Kur'an i Tedžvid (📿)
        ├── LEKCIJA: Pravila učenja Kur'ana
        ├── LEKCIJA: Hareke i pokretanje slova
        ├── LEKCIJA: Med i nun sa šeddom
        └── LEKCIJA: Tanvin i druge pojedinosti
```

### Predmeti po Razredima

**Tipični predmeti** (mogu se ponoviti kroz razrede sa različitim sadržajem):

**1. Akida (📖)** - Osnove islamske vjere
- Šest temelja imana
- Allah i Njegova svojstva
- Meleki i njihove dužnosti
- Ahiret i Dan sudnji

**2. Fikh (🕌)** - Pravila ibadeta i svakodnevnog života
- Abdest i namaz
- Post i njegovi propisi
- Zekat i sadaka
- Hadž i umra

**3. Ahlak (🤝)** - Lijepo ponašanje i vrijednosti
- Iskrenost i poštenje
- Ljubav prema roditeljima
- Dobročinstvo prema komšijama
- Skromnost i poniznost

**4. Sira (📚)** - Život Muhammeda alejhi selam
- Rođenje Muhammeda a.s.
- Objava i poslanstvo
- Medinski period
- Posljednja hutba

**5. Kur'an i Tedžvid (📿)** - Pravila lijepog učenja Kur'ana
- Pravila učenja Kur'ana
- Hareke i pokretanje slova
- Med i nun sa šeddom
- Tanvin i druge pojedinosti

---

## Zaključak

**Mekteb** aplikacija predstavlja cjelovit sistem za digitalno upravljanje mektebom koji povezuje sve učesnike obrazovnog procesa - administratore, muallime, roditelje i učenike. Sistem omogućava efikasno praćenje prisustva, napretka i komunikaciju, dok gamifikacija kroz bedževe motiviše djecu da napreduju u učenju.

Glavni benefiti sistema:
- ✅ Efikasna evidencija i praćenje
- ✅ Transparentnost za roditelje
- ✅ Motivacija učenika kroz gamifikaciju
- ✅ Olakšana komunikacija
- ✅ Digitalizacija administrativnih poslova
- ✅ Praćenje napretka u realnom vremenu
