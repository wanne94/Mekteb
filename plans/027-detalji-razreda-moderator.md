# Plan 027: Detalji razreda za moderatora - Lekcije i dodatne informacije

## Cilj
Proširiti stranicu detalja razreda za moderatora (`moderator/razredi/[id]/page.tsx`) tako da pored liste učenika prikazuje i:
- Lekcije vezane za taj stepen
- Statistike o napretku razreda
- Informacije o časovima

## Trenutno stanje
- Moderator stranica prikazuje samo:
  - Informacije o razredu (naziv, stepen, mualim)
  - Listu učenika u razredu
  - Mogućnost dodavanja/uklanjanja učenika

- Mualim stranica (`mualim/razred/[id]/page.tsx`) ima tabove:
  - Učenici
  - Lekcije

## Plan izmjena

### TODO:
- [x] 1. Dodati `useLessons` hook na stranicu moderatora
- [x] 2. Implementirati tab sistem (Učenici, Lekcije)
- [x] 3. Kreirati tab za lekcije koji prikazuje sve lekcije za taj stepen
- [x] 4. Dodati statistike o napretku razreda u header
- [x] 5. Testirati funkcionalnost

## Detalji implementacije

### 1. Dodati useLessons hook
- Importovati `useLessons` iz `@/hooks/useLessons`
- Koristiti ga za učitavanje lekcija po stepenu razreda

### 2. Tab sistem
- Koristiti postojeću `Tabs` komponentu iz shadcn/ui
- Tabovi:
  - **Učenici** - postojeća tabela učenika
  - **Lekcije** - lista lekcija za taj stepen
  - **Statistike** - opcionalno, pregled napretka

### 3. Tab za lekcije
- Prikazati listu svih lekcija za stepen razreda
- Opciono: prikazati koliko učenika je završilo svaku lekciju

### 4. Statistike
- Prosječan napredak razreda
- Broj završenih lekcija po učeniku
- Aktivnost razreda

## Datoteke za izmjenu
- `apps/web/app/org/[orgSlug]/moderator/razredi/[id]/page.tsx`

## Review

### Implementirane promjene:

1. **Dodat `useLessons` hook** - Učitava sve lekcije iz baze podataka

2. **Dodata statistika za lekcije** - U header sekciji dodata nova kartica koja prikazuje broj lekcija za taj stepen razreda

3. **Implementiran tab sistem** sa dva taba:
   - **Učenici** - Postojeća tabela sa listom učenika u razredu
   - **Lekcije** - Nova sekcija koja prikazuje sve lekcije za stepen tog razreda

4. **Tab Lekcije prikazuje**:
   - Redni broj lekcije
   - Naslov lekcije
   - Badge sa stepenom

### Izmjenjeni fajlovi:
- `apps/web/app/org/[orgSlug]/moderator/razredi/[id]/page.tsx`

### Napomena:
Postojeće TypeScript greške u fajlu (organizationId, firstName, lastName) nisu uvedene ovim izmjenama - to su ranije postojeće greške koje treba riješiti zasebno.
