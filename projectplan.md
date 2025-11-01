# Plan za Popravke Kritičnih Problema - Mekteb Aplikacija

**Datum:** 2025-11-01
**Status:** Čeka odobrenje
**Procijenjeno vrijeme:** 3-5 dana

---

## Pregled Problema

Agent je identificirao **18 problema**, od čega:
- **5 Kritičnih** - HITNO (security breach, broken auth)
- **4 Visoko prioritetna** - Nedostajuća funkcionalnost
- **6 Srednjeg prioriteta** - UX i konzistentnost
- **3 Niskog prioriteta** - Poliranje

**Rizik trenutnog stanja:** 🔴 **VISOK** - Data leak između organizacija, broken auth flow
**Deployment ready:** ❌ **NE**

---

## TODO Lista - FAZA 1: KRITIČNI PROBLEMI

### Problem 1: Dva Nezavisna Auth Sistema
**Lokacije:**
- `/apps/web/app/login/page.tsx` - koristi multi-tenancy auth
- `/apps/web/lib/auth/mockAuth.ts` - legacy auth

#### Zadaci:
- [ ] 1.1 Analiza trenutne upotrebe mockAuth.ts kroz cijelu aplikaciju
- [ ] 1.2 Kreiranje unified auth sistema u `/apps/web/lib/auth/session.ts`
- [ ] 1.3 Odluka: Cookie ili localStorage za session storage (preporuka: Cookie)
- [ ] 1.4 Zamjena svih poziva getCurrentSession() sa novim session sistemom
- [ ] 1.5 Ažuriranje MualimPage da koristi novi auth
- [ ] 1.6 Ažuriranje DijetePage da koristi novi auth
- [ ] 1.7 Ažuriranje RoditeljPage da koristi novi auth (kad se kreira)
- [ ] 1.8 Brisanje `/apps/web/lib/auth/mockAuth.ts`
- [ ] 1.9 Testiranje login flow-a sa novim sistemom

**Fajlovi za izmjenu:**
- `/apps/web/app/login/page.tsx`
- `/apps/web/app/org/[orgSlug]/mualim/page.tsx`
- `/apps/web/app/org/[orgSlug]/dijete/page.tsx`
- `/apps/web/lib/auth/mockAuth.ts` (DELETE)
- `/apps/web/lib/auth/session.ts` (NEW)

---

### Problem 2: Nema Tenant Isolation (SECURITY BREACH)
**Lokacija:** `/packages/shared/src/data/helpers.ts`

**Problem:** Helper funkcije NE filtriraju po `organization_id`, što omogućava data leak između organizacija.

#### Zadaci:
- [ ] 2.1 Dodavanje `organization_id` parametra u sve get funkcije:
  - [ ] getStudentById(id, organizationId)
  - [ ] getMualimById(id, organizationId)
  - [ ] getParentById(id, organizationId)
  - [ ] getClassById(id, organizationId)
  - [ ] getStudentsByMualimId(mualimId, organizationId)
  - [ ] getClassesByMualimId(mualimId, organizationId)
  - [ ] getStudentsByClassId(classId, organizationId)
  - [ ] getStudentNotesByStudentId(studentId, organizationId)

- [ ] 2.2 Implementacija filteringa u svakoj funkciji:
  ```typescript
  // Primjer:
  export function getStudentById(id: number, organizationId: string): Student | undefined {
    return students.find((s) => s.id === id && s.organization_id === organizationId);
  }
  ```

- [ ] 2.3 Ažuriranje svih poziva ovih funkcija kroz aplikaciju
- [ ] 2.4 Testiranje tenant isolation-a

**Fajlovi za izmjenu:**
- `/packages/shared/src/data/helpers.ts`
- Sve komponente koje pozivaju ove funkcije

---

### Problem 3: Mock Data Nema organization_id Vrijednosti
**Lokacije:**
- `/packages/shared/src/data/students.ts`
- `/packages/shared/src/data/mualims.ts`
- `/packages/shared/src/data/parents.ts`
- `/packages/shared/src/data/classes.ts`
- `/packages/shared/src/data/notes.ts`

#### Zadaci:
- [ ] 3.1 Dodavanje organization_id u mock students data
- [ ] 3.2 Dodavanje organization_id u mock mualims data
- [ ] 3.3 Dodavanje organization_id u mock parents data
- [ ] 3.4 Dodavanje organization_id u mock classes data
- [ ] 3.5 Dodavanje organization_id u mock notes data
- [ ] 3.6 Raspodjela podataka između org_1 i org_2
- [ ] 3.7 Verifikacija da svi podaci imaju organization_id

**Mapping plan:**
- Org 1 ("Džemat Kosovskih Bošnjaka"): ID org_1
- Org 2 ("Medžlis Islamske Zajednice Malmö"): ID org_2

---

### Problem 4: Enrollment Ne Dodaje organization_id
**Lokacija:**
- `/apps/web/app/page.tsx` (enrollment form handler)
- `/packages/shared/src/data/helpers.ts` (addNewStudent funkcija)

#### Zadaci:
- [ ] 4.1 Ažuriranje addNewStudent() da prima organizationId parametar
- [ ] 4.2 Dodavanje organization_id u novi Student objekat
- [ ] 4.3 Ažuriranje addNewParent() da prima organizationId parametar
- [ ] 4.4 Dodavanje organization_id u novi Parent objekat
- [ ] 4.5 Ažuriranje enrollment form handlera da prosleđuje organizationId
- [ ] 4.6 Testiranje enrollment flow-a

**Kod izmjena (primjer):**
```typescript
const newStudent: Student = {
  id: newStudentId,
  organization_id: data.organizationId,  // DODATI
  name: data.studentName,
  // ... rest
};
```

---

### Problem 5: Session Mismatch (Cookie vs localStorage)
**Povezano sa Problemom 1**

#### Zadaci:
- [ ] 5.1 Standardizacija session storage-a (preporuka: Cookie)
- [ ] 5.2 Ažuriranje login stranice da konzistentno koristi odabrani metod
- [ ] 5.3 Ažuriranje middleware-a da čita iz odabranog metoda
- [ ] 5.4 Uklanjanje localStorage koda ako se odaberu cookies
- [ ] 5.5 Testiranje session persistence-a

---

## TODO Lista - FAZA 2: VISOKI PRIORITET

### Problem 6: Roditelj Dashboard Ne Postoji
**Potreban fajl:** `/apps/web/app/org/[orgSlug]/roditelj/page.tsx`

#### Zadaci:
- [ ] 6.1 Kreiranje roditelj dashboard stranice
- [ ] 6.2 Implementacija logike za preuzimanje liste djece
- [ ] 6.3 Kreiranje komponente za prikaz liste djece
- [ ] 6.4 Linkovi ka profilu svakog djeteta
- [ ] 6.5 Dodavanje navigacije i osnovnih informacija
- [ ] 6.6 Testiranje roditelj flow-a

---

### Problem 7: Hardcoded Fallback-ovi (Security Risk)
**Lokacije:**
- `/apps/web/app/org/[orgSlug]/mualim/page.tsx:16`
- `/apps/web/app/org/[orgSlug]/dijete/page.tsx:28`

**Kod:**
```typescript
const mualimId = session?.userId || 1;  // ❌ OPASNO
const studentId = session?.userId || 1; // ❌ OPASNO
```

#### Zadaci:
- [ ] 7.1 Uklanjanje fallback-a na ID 1 iz MualimPage
- [ ] 7.2 Dodavanje proper error handlinga kada session ne postoji
- [ ] 7.3 Redirect na login ako nema session-a
- [ ] 7.4 Uklanjanje fallback-a iz DijetePage
- [ ] 7.5 Kreiranje error komponente za "Not authenticated" stanje

---

### Problem 8: Nedoslednost u Role Naming

#### Zadaci:
- [ ] 8.1 Odluka: parent vs roditelj, dijete vs student
- [ ] 8.2 Standardizacija kroz type definicije
- [ ] 8.3 Ažuriranje role mappinga
- [ ] 8.4 Ažuriranje middleware validacije
- [ ] 8.5 Provjera konzistentnosti kroz cijelu aplikaciju

---

### Problem 9: Broken Route Pattern za Učenik Profile

**Problem:**
- Link generiše: `/org/{slug}/mualim/razred/{id}/ucenik/{id}`
- Actual route: `/org/{slug}/mualim/ucenik/{id}`

#### Zadaci:
- [ ] 9.1 Odluka: koji pattern koristiti
- [ ] 9.2 Ako zadržati nested: kreirati `/mualim/razred/[id]/ucenik/[id]/page.tsx`
- [ ] 9.3 Ili: ažurirati link generation da koristi `/mualim/ucenik/[id]`
- [ ] 9.4 Testiranje linkova

---

## TODO Lista - FAZA 3: SREDNJI PRIORITET

### Problem 10: Redirect Logic Nakon Login-a
- [ ] 10.1 Implementacija čitanja `redirect` query parametra
- [ ] 10.2 Redirect na originalnu stranicu nakon login-a
- [ ] 10.3 Fallback na default role page

### Problem 11: Strožija Role Validacija
- [ ] 11.1 Ažuriranje validateTenantAccess() funkcije
- [ ] 11.2 Provjera da role match-uje sa path role-om
- [ ] 11.3 Proper error handling za role mismatch

### Problem 12: Standardizacija params Handlinga
- [ ] 12.1 Odluka: React.use() vs useEffect
- [ ] 12.2 Konverzija svih stranica na odabrani metod
- [ ] 12.3 Server components gdje je moguće

### Problem 13: Unused Imports Clean Up
- [ ] 13.1 Uklanjanje unused importa iz RoditeljPage
- [ ] 13.2 Provjera drugih stranica
- [ ] 13.3 ESLint provjera

### Problem 14: Learning Materials Integracija
- [ ] 14.1 Dodavanje Learning Materials tab-a u odgovarajuće stranice
- [ ] 14.2 Povezivanje sa backend-om
- [ ] 14.3 Testiranje funkcionalnosti

### Problem 15: Parent Lookup Tenant Isolation
- [ ] 15.1 Dodavanje organization_id u findParentByEmail()
- [ ] 15.2 Testiranje

---

## Redoslijed Izvršavanja

**Dan 1-2: Auth i Session**
1. Problem 1 (Dva auth sistema) → Zadaci 1.1-1.9
2. Problem 5 (Session mismatch) → Zadaci 5.1-5.5

**Dan 2-3: Tenant Isolation**
3. Problem 3 (Mock data) → Zadaci 3.1-3.7
4. Problem 2 (Helper funkcije) → Zadaci 2.1-2.4
5. Problem 4 (Enrollment) → Zadaci 4.1-4.6

**Dan 4: Visoki Prioritet**
6. Problem 7 (Fallback-ovi) → Zadaci 7.1-7.5
7. Problem 6 (Roditelj dashboard) → Zadaci 6.1-6.6

**Dan 5: Finalizacija**
8. Problem 8 (Role naming) → Zadaci 8.1-8.5
9. Problem 9 (Route patterns) → Zadaci 9.1-9.4
10. Testiranje cijele aplikacije

---

## Napomene

### Principi:
- **Jednostavnost:** Svaka izmjena utiče na što manje koda
- **Sigurnost:** Tenant isolation je prioritet #1
- **Konzistentnost:** Jedan auth sistem, jedna naming convention
- **Testiranje:** Nakon svake faze testirati da sve radi

### Rizici:
- Breaking changes u auth sistemu mogu privremeno poremetiti pristup
- Izmjene u helper funkcijama utiču na sve komponente
- Mock data izmjene zahtijevaju pažljivu raspodjelu

### Mitigacija:
- Raditi u fazama, testirati nakon svake
- Commit-ovati nakon svake uspješne faze
- Imati backup plan

---

## Review Sekcija
*Ova sekcija će biti popunjena nakon završetka svakog taska.*

### Napredak:
- [ ] FAZA 1: KRITIČNI PROBLEMI (0/5 završeno)
- [ ] FAZA 2: VISOKI PRIORITET (0/4 završeno)
- [ ] FAZA 3: SREDNJI PRIORITET (0/6 završeno)

**Ukupno:** 0/48 zadataka završeno

---

## Sljedeći Korak

**Čeka odobrenje korisnika** ✋

Da li se slažeš sa ovim planom? Da li želiš neke izmjene ili mogu da počnem sa radom?
