# Plan: Admin Upravljanje Roditeljstvom - Dodjela Djece Roditeljima

**Datum:** 2025-10-19

## 🎯 Cilj

Omogućiti adminu da upravlja vezama između djece i roditelja:
- Dodijeli dijete roditelju
- Promijeni roditelja djetetu
- Dodijeli roditelja djetetu (ista operacija, druga perspektiva)
- Vidi sve veze roditelj-dijete u sistemu

## 🔍 Analiza trenutne situacije

- ✅ `Student` tip ima `parentId: number`
- ✅ `Parent` tip ima `childrenIds: number[]`
- ✅ Postoje funkcije za dodavanje novog djeteta sa roditeljem (`addNewStudent`, `addNewParent`)
- ✅ Admin dashboard već postoji (`/apps/web/app/admin/page.tsx`)
- ❌ Ne postoje funkcije za promjenu roditelja ili dodjelu postojećeg djeteta roditelju
- ❌ Ne postoji UI za upravljanje vezama roditelj-dijete

## 📋 TODO Lista

### ☐ 1. Kreirati helper funkcije za upravljanje roditeljstvom
**Fajl:** `/packages/shared/src/data/mockData.ts` ili `/apps/web/lib/mockData.ts`

Dodati funkcije:
- `assignChildToParent(childId: number, parentId: number): boolean` - Dodjeljuje dijete postojećem roditelju
- `removeChildFromParent(childId: number): boolean` - Uklanja dijete od trenutnog roditelja (postavlja na "bez roditelja")
- `changeChildParent(childId: number, newParentId: number): boolean` - Mijenja roditelja djetetu
- `getAllParentsWithChildren(): Array<{parent: Parent, children: Student[]}>` - Vraća sve roditelje sa njihovom djecom
- `getStudentsWithoutParent(): Student[]` - Vraća svu djecu koja nemaju roditelja (parentId === 0 ili nepostojeći)

### ☐ 2. Kreirati admin stranicu za upravljanje roditeljstvom
**Fajl:** `/apps/web/app/admin/roditeljstvo/page.tsx`

Komponenta treba imati:
- Header sa naslovom "Upravljanje roditeljstvom"
- Tabs/sekcije:
  - Tab 1: "Roditelji i njihova djeca" - lista roditelja, svaki sa listom svoje djece
  - Tab 2: "Djeca i njihovi roditelji" - lista djece, svako sa svojim roditeljem
  - Tab 3: "Djeca bez roditelja" - djeca koja nemaju dodijeljenog roditelja

### ☐ 3. Kreirati komponentu za dodjelu djeteta roditelju
**Fajl:** `/apps/web/components/AssignChildToParentDialog.tsx`

Dialog/Modal koji sadrži:
- Select dropdown sa svim roditeljima
- Select dropdown sa svom djecom (ili parametar childId ako je dijete već odabrano)
- Dugme "Dodijeli"
- Dugme "Otkaži"
- Validacija da dijete nije već dodijeljeno tom roditelju

### ☐ 4. Kreirati komponentu za prikaz roditelja sa djecom
**Fajl:** `/apps/web/components/ParentChildrenCard.tsx`

Card komponenta koja prikazuje:
- Ime i prezime roditelja
- Email i telefon roditelja
- Lista djece (imena)
- Dugme "Dodaj dijete" - otvara AssignChildToParentDialog
- Za svako dijete: dugme "Ukloni" ili "Promijeni roditelja"

### ☐ 5. Kreirati komponentu za prikaz djeteta sa roditeljem
**Fajl:** `/apps/web/components/StudentParentCard.tsx`

Card komponenta koja prikazuje:
- Ime i prezime djeteta
- Datum rođenja, stepen
- Roditelj (ako postoji): ime, prezime, kontakt
- Dugme "Promijeni roditelja" - otvara dialog za odabir novog roditelja
- Dugme "Ukloni roditelja" - postavlja parentId na 0 (bez roditelja)

### ☐ 6. Dodati link u admin dashboard
**Fajl:** `/apps/web/app/admin/page.tsx`

Dodati novu karticu u "Administratorske funkcije" sekciju:
- Ikona: 👨‍👩‍👧‍👦 (family)
- Naslov: "Roditeljstvo"
- Opis: "Upravljanje vezama roditelj-dijete"
- Link na `/admin/roditeljstvo`
- Prikaz broja roditelja i djece u sistemu

### ☐ 7. Testiranje funkcionalnosti
- Testirati dodjelu djeteta roditelju
- Testirati promjenu roditelja
- Testirati uklanjanje djeteta od roditelja
- Testirati prikaz svih roditelja sa djecom
- Testirati prikaz djece bez roditelja

### ☐ 8. Build i finalizacija
- Provjeriti da nema TypeScript grešaka
- Provjeriti da build prolazi (`npm run build:web`)
- Testirati UI na admin dashboard-u
- Testirati responzivnost

## 🛠️ Detalji implementacije

### Helper funkcije - Primjer API

```typescript
// Dodjeljuje dijete roditelju
export function assignChildToParent(childId: number, parentId: number): boolean {
  const child = students.find(s => s.id === childId);
  const parent = parents.find(p => p.id === parentId);

  if (!child || !parent) return false;

  // Ukloni dijete od starog roditelja ako ima
  if (child.parentId > 0) {
    const oldParent = parents.find(p => p.id === child.parentId);
    if (oldParent) {
      oldParent.childrenIds = oldParent.childrenIds.filter(id => id !== childId);
    }
  }

  // Dodijeli novog roditelja
  child.parentId = parentId;

  // Dodaj dijete u listu djece roditelja ako već nije
  if (!parent.childrenIds.includes(childId)) {
    parent.childrenIds.push(childId);
  }

  return true;
}
```

### UI Struktura

Admin Dashboard → Roditeljstvo stranica:
```
┌────────────────────────────────────────┐
│ Header Component                        │
└────────────────────────────────────────┘
┌────────────────────────────────────────┐
│ Upravljanje roditeljstvom               │
│                                         │
│ [Roditelji] [Djeca] [Bez roditelja]    │ ← Tabs
│                                         │
│ ┌──────────────────────────────────┐   │
│ │ Mustafa Mahmutović               │   │
│ │ +387 61 111 222                  │   │
│ │ Djeca: Ahmed, Aisha              │   │
│ │ [Dodaj dijete] [Uredi]           │   │
│ └──────────────────────────────────┘   │
│                                         │
│ ┌──────────────────────────────────┐   │
│ │ Hasan Softić                     │   │
│ │ ...                              │   │
│ └──────────────────────────────────┘   │
└────────────────────────────────────────┘
```

## 📝 Napomene

- Koristiti postojeće UI komponente iz shadcn/ui (Card, Dialog, Select, Button)
- Održati data konzistentnost - kada se mijenja `child.parentId`, mora se ažurirati i `parent.childrenIds`
- Validacija: dijete ne može biti dodijeljeno roditelju ako već jeste
- Omogućiti da dijete može biti bez roditelja (parentId = 0)
- Jednostavna i čista UI, slijediti design sistem

---

## ✅ Review Sekcija

**Datum završetka:** 2025-10-19

### 📊 Sažetak implementacije

Uspješno implementirana funkcionalnost upravljanja roditeljstvom u admin panelu. Admin sada može lako upravljati vezama između roditelja i djece - dodijeliti dijete roditelju, promijeniti roditelja djetetu, ili ukloniti dijete od roditelja.

### 📁 Kreirani fajlovi

#### 1. `/apps/web/app/admin/roditeljstvo/page.tsx`
Glavna admin stranica za upravljanje roditeljstvom sa:
- Header komponenta sa admin role
- Statistika: ukupno roditelja, ukupno djece, djeca bez roditelja
- Tri taba:
  - **Roditelji**: Lista svih roditelja sa njihovom djecom, mogućnost dodavanja djeteta i uklanjanja
  - **Djeca**: Lista sve djece sa roditeljima, mogućnost promjene roditelja ili uklanjanja
  - **Bez roditelja**: Lista djece koja nemaju dodijeljenog roditelja sa opcijom dodjele
- Responzivan dizajn sa cards grid layout

#### 2. `/apps/web/components/AssignChildToParentDialog.tsx`
Dialog komponenta za dodjelu djeteta roditelju:
- Fleksibilna - može raditi sa fiksiranim parentId ili childId
- Select dropdowns za odabir roditelja i djeteta
- Validacija da dijete nije već dodijeljeno tom roditelju
- Alert poruke za uspješnu dodjelu ili greške
- onSuccess callback za refresh podataka nakon dodjele

### 📝 Modificirani fajlovi

#### 1. `/apps/web/lib/mockData.ts`
Dodato 7 novih helper funkcija:
- `assignChildToParent()` - Dodjeljuje dijete roditelju (sa automatskim uklanjanjem starog)
- `removeChildFromParent()` - Uklanja dijete od roditelja
- `changeChildParent()` - Wrapper za assignChildToParent (semantički jasniji naziv)
- `getAllParentsWithChildren()` - Vraća sve roditelje sa njihovom djecom
- `getStudentsWithoutParent()` - Vraća djecu bez roditelja
- `getAllParents()` - Vraća sve roditelje
- `getChildrenCountByParent()` - Vraća broj djece po roditelju

#### 2. `/packages/shared/src/data/mockData.ts`
Dodato iste funkcije kao u web/lib/mockData.ts za konzistentnost

#### 3. `/apps/web/app/admin/page.tsx`
Dodato:
- Import za `parents` array
- Nova kartica "Roditeljstvo" u "Administratorske funkcije" sekciji
- Ikona: 👨‍👩‍👧‍👦
- Statistika: broj roditelja i djece
- Link na `/admin/roditeljstvo`
- Grid promijenjen sa `md:grid-cols-3` na `md:grid-cols-2 lg:grid-cols-4` za bolju responzivnost

### 🔧 Tehnički detalji

**Data konzistentnost:**
- Funkcije održavaju dvosmjernu vezu između `Student.parentId` i `Parent.childrenIds`
- Automatsko uklanjanje djeteta od starog roditelja pri dodjeli novom
- Provjera postojanja roditelja/djeteta prije promjena

**User Experience:**
- Confirm dialozi za destruktivne akcije (uklanjanje djeteta/roditelja)
- Alert poruke za uspjeh ili greške
- Vizuelno istaknutakartice djece bez roditelja (orange border)
- Badge za broj djece bez roditelja u tab triggeru
- Smooth flow dodjele sa zatvaranjem dialoga nakon uspjeha

**UI/UX:**
- Tabs za organizaciju različitih pogleda na podatke
- Card-based layout za preglednost
- Responzivan dizajn (mobile, tablet, desktop)
- Konzistentna upotreba postojećih UI komponenti iz shadcn/ui

### ✅ Rezultat

Build aplikacije uspješno prolazi:

```
✓ Compiled successfully in 2.1s
✓ Generating static pages (14/14)
✓ Finalizing page optimization
```

**Statistika:**
- 0 compile errors
- 25 ESLint warnings (neiskorištene varijable u drugim fajlovima - nisu kritične)
- Nova stranica: `/admin/roditeljstvo` (10.8 kB, First Load JS: 183 kB)

### 💡 Ključne implementacije

1. **Helper funkcije**: Centralizovane funkcije za upravljanje roditeljstvom sa data konzistencijom
2. **Fleksibilna dialog komponenta**: Može se koristiti za različite scenarije (dodavanje djeteta roditelju ili obrnuto)
3. **Tri-view pristup**: Roditelji, Djeca, i Bez roditelja - svaki pogled optimizovan za specifične use case
4. **Automatski refresh**: Podaci se automatski osvježavaju nakon promjena
5. **Data integrity**: Dvosmjerna sinhronizacija između Student i Parent objekata

### 🎯 Zaključak

Admin sada ima kompletnu kontrolu nad vezama roditelj-dijete. Može lako:
- Vidjeti sve roditelje sa njihovom djecom
- Vidjeti svu djecu sa roditeljima
- Identificirati djecu bez roditelja
- Dodjeljivati, mijenjati i uklanjati veze roditelj-dijete

Build prolazi bez grešaka i aplikacija je spremna za korištenje.
