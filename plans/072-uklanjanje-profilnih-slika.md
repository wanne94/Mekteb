# Plan 072: Uklanjanje Profilnih Slika

## Status: U TOKU ⏳

---

## Cilj

Ukloniti sve funkcionalnosti vezane za profilne slike korisnika (upload, prikaz, edit) jer se još ne koriste.

---

## Identifikovani Fajlovi

### Komponente za Prikaz Profila
- [x] `components/profile-views/ViewStudentProfile.tsx`
- [x] `components/profile-views/ViewParentProfile.tsx`
- [x] `components/profile-views/ViewMualimProfile.tsx`

### Dijete Stranice
- [ ] `app/org/[orgSlug]/dijete/profil/page.tsx`
- [ ] `app/org/[orgSlug]/dijete/profil/uredi/page.tsx` (OBRISATI?)

### Roditelj Stranice
- [ ] `app/org/[orgSlug]/roditelj/profil/page.tsx`
- [ ] `app/org/[orgSlug]/roditelj/profil/uredi/page.tsx` (OBRISATI?)
- [ ] `app/org/[orgSlug]/roditelj/dijete/[id]/profil/page.tsx`
- [ ] `app/org/[orgSlug]/roditelj/dijete/[id]/uredi/page.tsx` (OBRISATI?)

### Mualim Stranice
- [ ] `app/org/[orgSlug]/mualim/profil/page.tsx`
- [ ] `app/org/[orgSlug]/mualim/profil/uredi/page.tsx` (OBRISATI?)

### Moderator Stranice
- [ ] `app/org/[orgSlug]/moderator/profil/page.tsx`
- [ ] `app/org/[orgSlug]/moderator/profil/uredi/page.tsx` (OBRISATI?)

### Forme i Komponente
- [ ] `components/forms/profile/EditProfileImageForm.tsx` (OBRISATI?)
- [ ] `components/shared/StudentCard.tsx`

---

## Što Treba Uraditi

### 1. Ukloniti iz View Komponenti
- Ukloniti `<Card>` za profilnu sliku
- Ostaviti samo inicijale kao prikaz (ili ukloniti i to)
- Ukloniti `profileImage` prop/interface field

### 2. Ukloniti iz Profil Stranica
- Ukloniti Card za profilnu sliku
- Ukloniti dugme "Uredi sliku"
- Ukloniti link ka `/profil/uredi`

### 3. Obrisati Edit Stranice
- Obrisati sve `/uredi` stranice koje su samo za slike
- Ili ukloniti samo upload forme ako ima drugih opcija

### 4. Ukloniti iz Komponenti
- StudentCard - ukloniti Image prikaz
- EditProfileImageForm - obrisati komponentu

---

## Pattern za Inicijale

Zadržat ću ovaj pattern za prikaz inicijala:

```tsx
<div className="w-12 h-12 rounded-full bg-slate-300 flex items-center justify-center">
  <span className="text-sm font-bold text-slate-600">
    {firstName.charAt(0)}{lastName.charAt(0)}
  </span>
</div>
```

---

## Promjene koje NE pravim

- NE diram Prisma schema (zadržavam `profileImage` polje)
- NE diram API endpoints (mogu ostati)
- NE diram hooks (mogu zadržati `profileImage` u tipovima)

**Razlog:** Možda kasnije dodamo slike, pa je lakše zadržati backend strukturu.

---

## Faze Implementacije

### Faza 1: View Komponente (Core)
1. ViewStudentProfile
2. ViewParentProfile
3. ViewMualimProfile

### Faza 2: Profil Stranice
1. Dijete profil
2. Roditelj profil
3. Mualim profil
4. Moderator profil

### Faza 3: Uklanjanje Edit Stranica
1. Provjeriti koje stranice imaju samo upload slika
2. Obrisati nepotrebne stranice

### Faza 4: Cleanup
1. StudentCard komponenta
2. EditProfileImageForm komponenta (obrisati)

---

## Status

- [x] Faza 1 - Završeno (ViewStudentProfile, ViewParentProfile, ViewMualimProfile)
- [x] Faza 2 - Završeno (Uklonjene slike iz svih profil stranica)
- [x] Faza 3 - Edit stranice (nema potrebe, već uklonjeno u Fazi 2)
- [ ] Faza 4 - Cleanup komponenti (EditProfileImageForm, StudentCard)
- [x] Faza 5 - Uklanjanje polja "Grad" - ZAVRŠENO

---

## Faza 5: Uklanjanje Polja "Grad"

Korisnik je tražio da se ukloni polje "Grad" jer nije bitno.

### Komponente za izmjenu:
- [x] ViewStudentProfile.tsx - Uklonjen grad iz prikaza
- [x] dijete/profil/page.tsx - Uklonjen grad
- [x] roditelj/dijete/[id]/uredi/page.tsx - Uklonjen grad iz edit forme
- [x] EditChildProfileForm - Uklonjen grad iz forme
