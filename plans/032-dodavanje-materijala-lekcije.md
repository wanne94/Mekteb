# Plan: Dodavanje materijala u lekcije (Moderator i Mualim)

## Cilj
Omogućiti moderatorima i mualimima da dodaju materijale (tekst, link, sliku, PDF) u lekcije.

## Analiza postojećeg stanja
- ✅ `LearningMaterial` model postoji u Prisma schema (vezan za `Lesson` i `Organization`)
- ✅ API ruta `POST /api/materials` postoji ali traži `subjectId` (deprecated)
- ✅ API ruta `GET /api/lessons/[id]/materials` postoji za dohvaćanje materijala
- ✅ `LessonMaterialViewer` komponenta postoji za pregledanje materijala
- ❌ Nema UI forme za dodavanje materijala
- ❌ Nema POST API rute za `/api/lessons/[id]/materials`

## TODO Lista

- [x] 1. Kreirati `AddMaterialDialog` komponentu
  - Forma sa poljima: title, type (TEXT/LINK/IMAGE/PDF), content/fileUrl, description
  - Validacija prema tipu materijala
  - Podrška za link unos (LINK tip) - uneseni URL

- [x] 2. Ažurirati API rutu `POST /api/lessons/[id]/materials`
  - Kreirati POST handler u postojećoj ruti
  - Validirati da lekcija postoji
  - Kreirati materijal sa lessonId umjesto subjectId

- [x] 3. Proširiti `LessonMaterialViewer` komponentu
  - Dodati prop `canAddMaterial` za kontrolu prikaza dugmeta
  - Dodati dugme "Dodaj materijal" koje otvara `AddMaterialDialog`
  - Osvježiti listu materijala nakon dodavanja

- [x] 4. Integracija u stranicu razreda mualima (`/mualim/razred/[id]`)
  - Tab "Lekcije" sa prikazom broja materijala
  - Dugme "Dodaj materijal" za svaku lekciju
  - Dugme "Pregledaj" za lekcije koje imaju materijale

- [x] 5. Integracija u stranicu razreda moderatora (`/moderator/razredi/[id]`)
  - Ista funkcionalnost kao kod mualima

## Detalji implementacije

### MaterialType enum (već postoji u schema):
- IMAGE - slika (fileUrl)
- PDF - PDF dokument (fileUrl)
- TEXT - tekstualni sadržaj (content)
- LINK - eksterni link (content)

### Prava pristupa:
- Mualim: može dodavati materijale za lekcije u svojim razredima
- Moderator: može dodavati materijale za sve lekcije u organizaciji

---

## Review

### Sažetak promjena:
1. **Nova komponenta `AddMaterialDialog`** (`components/dialogs/AddMaterialDialog.tsx`)
   - Forma za dodavanje materijala sa podrškom za 4 tipa (TEXT, LINK, IMAGE, PDF)
   - Validacija URL-ova za linkove i fajlove
   - Čista forma nakon svakog otvaranja

2. **API ruta `POST /api/lessons/[id]/materials`**
   - Dodana POST metoda u postojeću rutu
   - Validacija svih obaveznih polja
   - Kreiranje materijala vezanog za lekciju

3. **Proširena `LessonMaterialViewer` komponenta**
   - Novi propovi: `canAddMaterial`, `uploadedBy`
   - Dugme "Dodaj materijal" u headeru dijaloga
   - Automatsko osvježavanje liste nakon dodavanja

4. **Mualim stranica razreda** (`/mualim/razred/[id]`)
   - Tab "Lekcije" prikazuje broj materijala za svaku lekciju
   - Dugmad "Pregledaj" i "Dodaj materijal" za svaku lekciju

5. **Moderator stranica razreda** (`/moderator/razredi/[id]`)
   - Ista funkcionalnost kao kod mualima

### Kako koristiti:
1. Mualim: Otvori razred → Tab "Lekcije" → Klikni "Dodaj materijal" na lekciji
2. Moderator: Razredi → Otvori razred → Tab "Lekcije" → Klikni "Dodaj materijal"
3. U formi odaberi tip materijala, unesi podatke i sačuvaj

---

## Update: Izmjena i brisanje materijala

### Dodatne promjene:

6. **Nova komponenta `EditMaterialDialog`** (`components/dialogs/EditMaterialDialog.tsx`)
   - Forma za izmjenu postojećeg materijala
   - Pre-popunjeni podaci iz odabranog materijala
   - Tip materijala se prikazuje kao Badge (nije moguće mijenjati tip)

7. **Proširena `LessonMaterialViewer` komponenta**
   - Dropdown meni sa opcijama "Uredi" i "Obriši" za svaki materijal
   - AlertDialog za potvrdu brisanja
   - Automatsko osvježavanje liste nakon izmjene/brisanja

### API rute (već postojale):
- `PUT /api/materials/[id]` - izmjena materijala
- `DELETE /api/materials/[id]` - brisanje materijala

### Kako koristiti izmjenu/brisanje:
1. Otvori pregled materijala za lekciju
2. Klikni na tri tačke (⋮) pored materijala
3. Odaberi "Uredi" za izmjenu ili "Obriši" za brisanje
4. Potvrdi akciju
