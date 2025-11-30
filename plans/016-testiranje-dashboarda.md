# Plan: Testiranje svih dashboarda aplikacije

## Cilj
Sistematski testirati sve dashboarde u aplikaciji, proveriti funkcionisanje API endpointa i hooks-ova, te dokumentovati sve pronađene greške i probleme.

## Todo Lista

- [x] 1. Provjera dev servera i logova
  - Provjeri status dev servera (background bash 6646b5)
  - Analiziraj logove za compile greške
  - Provjeri da li postoje runtime greške

- [x] 2. Analiza koda - Pregled komponenti
  - Pročitaj kod za Moderator dashboard
  - Pročitaj kod za Mualim dashboard
  - Pročitaj kod za Roditelj dashboard
  - Pročitaj kod za Dijete dashboard
  - Identifikuj potencijalne probleme u kodu

- [x] 3. Analiza API endpointa
  - Provjeri sve API route fajlove (/api/students, /api/parents, /api/users, /api/subjects, /api/stats, /api/messages, /api/materials, /api/notes, /api/completions)
  - Provjeri da li postoje greške u implementaciji
  - Dokumentuj očekivano ponašanje

- [x] 4. Analiza hooks-ova
  - Provjeri sve custom hooks (useStudents, useParents, useMualims, useRazredi, useSubjects, useStatistics, useMessages, useMaterials, useNotes, useCompletions)
  - Provjeri integraciju sa API-jima
  - Dokumentuj potencijalne probleme

- [ ] 5. Testiranje - Moderator Dashboard
  - Provjeri da li se stranica učitava
  - Testiraj sve funkcionalnosti
  - Dokumentuj greške

- [ ] 6. Testiranje - Mualim Dashboard
  - Provjeri da li se stranica učitava
  - Testiraj sve funkcionalnosti i tabove
  - Dokumentuj greške

- [ ] 7. Testiranje - Roditelj Dashboard
  - Provjeri da li se stranica učitava
  - Testiraj sve funkcionalnosti
  - Dokumentuj greške

- [ ] 8. Testiranje - Dijete Dashboard
  - Provjeri da li se stranica učitava
  - Testiraj sve funkcionalnosti
  - Dokumentuj greške

- [ ] 9. Kreiranje detaljnog izvještaja
  - Sumiranje svih pronađenih problema
  - Kategorizacija po ozbiljnosti (Critical, High, Medium, Low)
  - Predlozi za popravke

- [ ] 10. Finalni pregled i review sekcija

---

## Review Sekcija
(Biće popunjena nakon završetka testiranja)
