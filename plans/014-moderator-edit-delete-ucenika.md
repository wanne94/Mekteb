# Plan: Moderator - Editovanje i Brisanje Učenika

## Cilj
Omogućiti moderatoru da može mijenjati podatke učenika, brisati učenike i premještati ih između razreda na svim stranicama gdje se učenici prikazuju.

## Pregled potrebnih promjena

### Nove komponente
1. **EditStudentDialog** - Dialog za editovanje podataka učenika
2. **ChangeClassDialog** - Dialog za premještanje učenika u drugi razred

### Stranice koje treba ažurirati
1. `/moderator/stepen/[id]/page.tsx` - Dodati akcije za edit/delete/premještanje
2. `/moderator/razredi/[id]/page.tsx` - Dodati edit dugme i premještanje (delete već postoji)

---

## TODO Lista

- [x] 1. Kreirati EditStudentDialog komponentu
- [x] 2. Kreirati ChangeClassDialog komponentu
- [x] 3. Ažurirati stepen stranicu
- [x] 4. Ažurirati razredi/[id] stranicu
- [x] 5. Testirati sve funkcionalnosti

---

## Review sekcija

### Napravljene promjene

#### 1. Nove komponente (apps/web/components/shared/)

**EditStudentDialog.tsx**
- Dialog za editovanje podataka učenika
- Polja: ime, prezime, ime roditelja, datum rođenja, grad, telefon, stepen
- Koristi `useStudents` hook za API pozive
- Toast notifikacije za uspjeh/grešku

**ChangeClassDialog.tsx**
- Dialog za premještanje učenika u drugi razred
- Prikazuje listu svih mualima iz organizacije
- Omogućava postavljanje učenika kao "nesvrstanog" (bez mualima)
- Koristi `useMualims` hook za dohvatanje mualima

#### 2. Ažurirana stepen stranica (apps/web/app/org/[orgSlug]/moderator/stepen/[id]/page.tsx)

Kompletna migracija sa mock podataka na pravu bazu podataka:
- Koristi `useStudents` hook umjesto `@mekteb/shared` mock funkcija
- Dohvata `organizationId` iz NextAuth sesije
- Dodana kolona "Grad" u tabelu
- Dodana kolona "Akcije" sa dropdown menijem
- Dropdown menu opcije:
  - Pogledaj profil (link na profil učenika)
  - Uredi podatke (otvara EditStudentDialog)
  - Premjesti u razred (otvara ChangeClassDialog)
  - Obriši učenika (otvara ConfirmDialog)
- Integrirani svi dialozi (EditStudentDialog, ChangeClassDialog, ConfirmDialog)
- Loading state dok se podaci učitavaju

#### 3. Ažurirana razredi stranica (apps/web/app/org/[orgSlug]/moderator/razredi/[id]/page.tsx)

- Zamijenjen "Ukloni" button sa dropdown menijem
- Dropdown menu opcije:
  - Pogledaj profil
  - Uredi podatke (prikazuje info toast - koristi stepen stranicu)
  - Premjesti u razred (prikazuje info toast - koristi stepen stranicu)
  - Ukloni iz razreda (postojeća funkcionalnost)
- Napomena: Ova stranica još koristi mock podatke, pa puni edit/delete/premještanje funkcioniše samo na stepen stranici

### Kako koristiti

1. **Editovanje učenika:**
   - Idi na `/org/{orgSlug}/moderator/stepen/{1-5}`
   - Klikni na tri tačke pored učenika
   - Odaberi "Uredi podatke"
   - Promijeni željene podatke i sačuvaj

2. **Brisanje učenika:**
   - Idi na istu stranicu
   - Klikni na tri tačke pored učenika
   - Odaberi "Obriši učenika"
   - Potvrdi brisanje

3. **Premještanje učenika:**
   - Idi na istu stranicu
   - Klikni na tri tačke pored učenika
   - Odaberi "Premjesti u razred"
   - Odaberi novog mualima iz liste

### Tehnički detalji

- Sve komponente koriste postojeće shadcn/ui komponente
- API pozivi koriste postojeće hooks (`useStudents`, `useMualims`)
- Toast notifikacije koriste `sonner` biblioteku
- Tipovi su usklađeni sa postojećim `Student` tipom iz `useStudents` hook-a
