# Plan: Reusable Student Components

## Cilj
Kreirati reusable komponente za prikaz učenika koje će biti konzistentne kroz aplikaciju, sa opcionalnim akcijama (edit/delete) zavisno od role korisnika.

## Analiza trenutnog stanja

### Postojeće komponente:
1. `components/dashboard/mualim/StudentCard.tsx` - kartica učenika (grid prikaz)
2. `components/profile-views/ViewStudentProfile.tsx` - detaljan prikaz profila
3. `components/dashboard/mualim/ClassStudentsTab.tsx` - inline tabela sa akcijama

### Problemi:
- StudentCard je u mualim folderu iako bi trebao biti reusable
- Nema edit/delete akcije na kartici
- Link je hardkodiran na mualim rutu
- Duplikacija koda za prikaz učenika

## TODO Lista

- [x] 1. Kreirati UserAvatar komponentu u shared folderu
- [x] 2. Kreirati StudentActions dropdown komponentu
- [x] 3. Kreirati ConfirmDialog komponentu
- [x] 4. Kreirati novu StudentCard u shared folderu sa proširenom funkcionalnošću
- [x] 5. Ažurirati StudentsTab da koristi novu StudentCard
- [x] 6. Ažurirati ClassStudentsTab da koristi nove komponente

## Kreirana struktura komponenti

```
components/shared/
├── StudentCard.tsx          # Grid prikaz učenika (nova verzija)
├── StudentActions.tsx       # Dropdown akcije
├── ConfirmDialog.tsx        # Potvrda akcija
├── UserAvatar.tsx           # Avatar komponenta
├── LoadingSpinner.tsx       # (već postojeća)
├── LanguageSwitcher.tsx     # (već postojeća)
├── ErrorBoundary.tsx        # (već postojeća)
├── OrganizationCard.tsx     # (već postojeća)
└── ProgressByStepen.tsx     # (već postojeća)
```

## Implementirane komponente

### 1. UserAvatar
- Prikazuje profilnu sliku korisnika ili inicijale ako nema slike
- Props: `src`, `firstName`, `lastName`, `size` (sm/md/lg/xl)
- Koristi Next.js Image komponentu za optimizaciju

### 2. StudentActions
- Dropdown menu sa akcijama za učenika
- Props za kontrolu vidljivosti: `canEdit`, `canDelete`, `canMessage`
- Callback funkcije: `onView`, `onEdit`, `onDelete`, `onMessage`
- Koristi Radix UI DropdownMenu

### 3. ConfirmDialog
- Reusable dijalog za potvrdu akcija
- Podržava `variant`: default ili destructive
- Props: `title`, `description`, `confirmText`, `cancelText`
- Podržava `children` za custom sadržaj
- `isLoading` state za async operacije

### 4. StudentCard (shared verzija)
- Proširena verzija originalne kartice
- `viewerRole` prop za dinamičan link (mualim/moderator/admin/roditelj)
- `showActions` za prikaz dropdown menija
- `canEdit`, `canDelete`, `canMessage` za kontrolu akcija
- Callback funkcije: `onEdit`, `onDelete`, `onMessage`
- `linkPath` za custom override linka
- Koristi UserAvatar i StudentActions komponente

## Ažurirane komponente

### StudentsTab.tsx
- Import promijenjen na `@/components/shared/StudentCard`
- Dodan `viewerRole="mualim"` prop

### ClassStudentsTab.tsx
- Dodan import za `ConfirmDialog` i `UserAvatar`
- Confirmation Dialog zamjenjen sa `ConfirmDialog` komponentom
- Dodan `UserAvatar` u tabeli pored imena učenika

## Primjer korištenja

```tsx
// Za mualim view (samo pregled)
<StudentCard
  student={student}
  orgSlug={orgSlug}
  viewerRole="mualim"
/>

// Za admin view (sa akcijama)
<StudentCard
  student={student}
  orgSlug={orgSlug}
  viewerRole="admin"
  showActions={true}
  canEdit={true}
  canDelete={true}
  onEdit={(s) => handleEdit(s)}
  onDelete={(s) => handleDelete(s)}
/>
```

## Review

Implementirane su 4 nove reusable komponente u `components/shared`:
1. **UserAvatar** - konzistentan prikaz avatara kroz aplikaciju
2. **StudentActions** - dropdown meni za akcije nad učenikom
3. **ConfirmDialog** - dijalog za potvrdu opasnih akcija
4. **StudentCard** - kartica učenika sa podrškom za različite uloge i akcije

Stara verzija `StudentCard` u mualim folderu može biti obrisana kada se sve reference ažuriraju na novu verziju.

Komponente podržavaju:
- Različite korisničke role (mualim, moderator, admin, roditelj)
- Kondicionalno prikazivanje akcija bazirno na permisijama
- Callback funkcije za edit, delete, message operacije
- Loading states za async operacije
