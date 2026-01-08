# Plan 048: Mobile Roditelj (Parent) API Endpoints

## Opis
Implementacija API endpoints za RODITELJ (Parent) mobilnu aplikaciju. Ovi endpoints omogucavaju roditeljima da pregledaju profil, djecu sa progressom, najave odsustva i komuniciraju sa mualimima.

## TODO Lista

### 1. Parent Profile Endpoint
- [x] Kreirati `/apps/web/app/api/mobile/parent/me/route.ts`
- GET `/api/mobile/parent/me`
- Vraca: id, firstName, lastName, email, organizationId, childrenCount

### 2. Parent Children List Endpoint
- [x] Kreirati `/apps/web/app/api/mobile/parent/children/route.ts`
- GET `/api/mobile/parent/children`
- Vraca listu djece sa progressom i mualimom

### 3. Child Details Endpoint
- [x] Kreirati `/apps/web/app/api/mobile/parent/children/[id]/route.ts`
- GET `/api/mobile/parent/children/:id`
- Vraca detaljne info o djetetu
- Ownership provjera: parent.id === child.parentId

### 4. Odsustva List & Create Endpoint
- [x] Kreirati `/apps/web/app/api/mobile/odsustva/route.ts`
- GET `/api/mobile/odsustva?childId=X&status=NAJAVLJENO`
- POST `/api/mobile/odsustva` - Najava odsustva
- Ownership provjera za childId

### 5. Odsustvo Delete Endpoint
- [x] Kreirati `/apps/web/app/api/mobile/odsustva/[id]/route.ts`
- DELETE `/api/mobile/odsustva/:id`
- Dozvoljeno samo za NAJAVLJENO odsustva
- Ownership provjera

### 6. Messages Send Endpoint
- [x] Kreirati `/apps/web/app/api/mobile/messages/send/route.ts`
- POST `/api/mobile/messages/send`
- Slanje poruka mualimima

### 7. Update Messages Route za Roditelje
- [x] Azurirati `/apps/web/app/api/mobile/messages/route.ts` da podrzi RODITELJ role
- [x] Azurirati `/apps/web/app/api/mobile/messages/[id]/read/route.ts` da podrzi RODITELJ role

## Security Zahtjevi
- JWT token obavezan
- role === "RODITELJ" provjera
- organizationId match
- Ownership provjera (parent.id === child.parentId)

## Prisma Modeli (koriste se)
- Parent
- Student
- Odsustvo
- Message
- Lesson
- LessonCompletion
- QuizAttempt
- StudentNote

---

## Review

### Sazetak Promjena

Implementirani su svi API endpoints za RODITELJ mobilnu aplikaciju:

1. **Parent Profile** (`/api/mobile/parent/me`)
   - Vraca profil roditelja sa brojem djece

2. **Parent Children** (`/api/mobile/parent/children`)
   - Lista djece sa progressom po stepenu
   - Ukljucuje mualima za svako dijete

3. **Child Details** (`/api/mobile/parent/children/[id]`)
   - Detalji o djetetu ukljucujuci:
     - Zavrene lekcije
     - Rezultate kvizova
     - Napomene od mualima (samo public notes)
   - Ownership provjera implementirana

4. **Odsustva** (`/api/mobile/odsustva`)
   - GET: Lista odsustva sa filter po childId i status
   - POST: Kreiranje odsustva za range datuma
   - Automatski kreira odsustvo za svaki dan u range-u
   - Handla unique constraint (ne dupla postojeca odsustva)

5. **Odsustvo Delete** (`/api/mobile/odsustva/[id]`)
   - Brisanje samo NAJAVLJENO odsustva
   - Ownership provjera

6. **Messages Send** (`/api/mobile/messages/send`)
   - Slanje poruka mualimima
   - Validacija da je recipient mualim u istoj organizaciji

7. **Messages** (azurirano)
   - GET i PATCH sada podrzavaju i DIJETE i RODITELJ role

### Novi Fajlovi

```
apps/web/app/api/mobile/
  parent/
    me/route.ts
    children/
      route.ts
      [id]/route.ts
  odsustva/
    route.ts
    [id]/route.ts
  messages/
    send/route.ts
```

### Azurirani Fajlovi

```
apps/web/app/api/mobile/messages/route.ts
apps/web/app/api/mobile/messages/[id]/read/route.ts
```

### Napomene

- Svi endpoints koriste JWT autentifikaciju
- Svi endpoints provjeravaju role === "RODITELJ"
- Ownership provjera implementirana za sve child-related operacije
- TypeScript kompilacija uspjesna (nema gresaka u mobile API fajlovima)
- Odsustva koriste OdsustvoStatus enum (NAJAVLJENO/EVIDENTIRANO) umjesto PENDING/APPROVED/REJECTED
