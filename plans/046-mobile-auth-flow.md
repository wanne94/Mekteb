# Plan 046: Mobile Auth Flow - Login Screen & JWT Authentication

## Kontekst
Core infrastructure je implementirana (authStore, UI komponente, API client). Sada implementiramo auth flow sa login ekranom i backend JWT endpointima.

## TODO Lista

- [x] 1. Instalirati `@hookform/resolvers` za Zod integraciju sa React Hook Form
- [x] 2. Kreirati `/apps/mobile/app/(auth)/_layout.tsx` - Stack layout za auth screens
- [x] 3. Kreirati `/apps/mobile/app/(auth)/login.tsx` - Login screen sa formom
- [x] 4. Instalirati `jsonwebtoken` i `@types/jsonwebtoken` u web aplikaciju
- [x] 5. Kreirati `/apps/web/app/api/mobile/auth/login/route.ts` - Login endpoint
- [x] 6. Kreirati `/apps/web/app/api/mobile/auth/verify/route.ts` - Token verify endpoint

## Reference Fajlovi
- `/apps/mobile/lib/store/authStore.ts` - Auth store sa login metodom
- `/apps/mobile/components/ui/Button.tsx` - Button komponenta
- `/apps/mobile/components/ui/Input.tsx` - Input komponenta
- `/apps/mobile/lib/api/client.ts` - API client sa interceptors
- `/apps/web/app/api/auth/login/route.ts` - Postojeći web login endpoint (referenca)

---

## Review

### Mobile App - Kreirani Fajlovi

#### 1. `/apps/mobile/app/(auth)/_layout.tsx`
- Stack layout za auth screens
- Bez headera
- Background: `#f8fafc` (background-light)
- Animation: `slide_from_right`

#### 2. `/apps/mobile/app/(auth)/login.tsx`
**Komponente:**
- Logo/Naslov "Mekteb" na vrhu
- Login forma sa 3 polja (email, password, organizationId)
- React Hook Form + Zod validacija
- Error prikaz ispod forme
- Loading state na dugmetu
- KeyboardAvoidingView za iOS/Android

**Validacija:**
```typescript
const loginSchema = z.object({
  email: z.string().min(1, "Email je obavezan").email("Nevažeći email format"),
  password: z.string().min(6, "Lozinka mora imati najmanje 6 karaktera"),
  organizationId: z.string().min(1, "Organization ID je obavezan"),
});
```

**Flow:**
1. Korisnik popuni formu
2. API poziv na `/api/mobile/auth/login`
3. Ako uspješno, poziva `authStore.login()` sa user data i token
4. Auth store sprema u SecureStore
5. Automatski redirect na role-based screen (via `app/index.tsx`)

**Instaliran Package:**
- `@hookform/resolvers@5.2.2` - Za Zod integraciju

---

### Backend - Kreirani Fajlovi

#### 3. `/apps/web/app/api/mobile/auth/login/route.ts`
**Funkcionalnost:**
- POST endpoint za mobile login
- Prihvata: `{ email, password, organizationId }`
- Vraća: `{ success, token, user, organizationId }`

**Validacija:**
1. Provjerava email/password/organizationId
2. Provjerava da li postoji UserAccount
3. Provjerava da li je account aktivan (status === 'ACTIVE')
4. Verificira password sa bcrypt
5. Provjerava da li user ima membership u organizaciji
6. Provjerava da li je membership aktivan
7. **Provjerava da li je role DIJETE ili PARENT** (samo ove dvije role mogu koristiti mobile app)

**JWT Token Generacija:**
```typescript
jwt.sign(
  {
    userId: userAccount.id,
    email: userAccount.email,
    role: membership.role === "PARENT" ? "RODITELJ" : "DIJETE",
    organizationId,
    type: "mobile",
  },
  secret,
  { expiresIn: "30d" }
);
```

**Response Format:**
```typescript
{
  success: true,
  token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  user: {
    id: 123,
    email: "dijete@example.com",
    firstName: "Muhamed",
    lastName: "Hasić",
    role: "DIJETE" | "RODITELJ",
    profileImage: "https://..."  // optional
  },
  organizationId: "org_123"
}
```

#### 4. `/apps/web/app/api/mobile/auth/verify/route.ts`
**Funkcionalnost:**
- GET endpoint za verifikaciju tokena
- Čita Authorization header: `Bearer <token>`
- Verificira JWT token sa `jwt.verify()`
- Provjerava da li je token.type === "mobile"

**Response (Success):**
```typescript
{
  valid: true,
  user: {
    userId: "123",
    email: "dijete@example.com",
    role: "DIJETE",
    organizationId: "org_123"
  }
}
```

**Response (Error):**
- `401` - Token nije pronađen / Nevažeći token / Token istekao
- `500` - Server greška

**Instaliran Package:**
- `jsonwebtoken@9.0.2` - Za JWT token generaciju i verifikaciju
- `@types/jsonwebtoken@9.0.7` - TypeScript tipovi

---

## Tehnički Detalji

### JWT Token Structure
```json
{
  "userId": "string",
  "email": "string",
  "role": "DIJETE" | "RODITELJ",
  "organizationId": "string",
  "type": "mobile",
  "iat": 1234567890,
  "exp": 1234567890
}
```

### Auth Flow Dijagram

```
┌──────────────┐
│ Mobile App   │
│ Login Screen │
└──────┬───────┘
       │ POST /api/mobile/auth/login
       │ { email, password, organizationId }
       ↓
┌──────────────────────────────┐
│ Backend Login Endpoint       │
│ 1. Validate credentials      │
│ 2. Check membership          │
│ 3. Generate JWT token        │
└──────┬───────────────────────┘
       │ { success, token, user, organizationId }
       ↓
┌──────────────────────┐
│ authStore.login()    │
│ - Save to SecureStore│
│ - Update state       │
└──────┬───────────────┘
       │
       ↓
┌─────────────────┐
│ app/index.tsx   │
│ Role redirect:  │
│ DIJETE → tabs   │
│ RODITELJ → tabs │
└─────────────────┘
```

### Token Verification Flow

```
┌──────────────┐
│ Mobile App   │
│ Startup      │
└──────┬───────┘
       │ authStore.checkAuth()
       │ Read token from SecureStore
       ↓
┌──────────────────────────────┐
│ GET /api/mobile/auth/verify  │
│ Authorization: Bearer <token>│
└──────┬───────────────────────┘
       │
       ├─ Valid → Set authenticated = true
       └─ Invalid → Clear storage, redirect to login
```

---

## Sljedeći Koraci (FAZA 4)

### DIJETE Screens (~5h)
- [ ] `app/(app)/(tabs)/_layout.tsx` - Tab navigator za DIJETE
- [ ] `app/(app)/(tabs)/index.tsx` - DIJETE Dashboard
- [ ] `app/(app)/(tabs)/lessons/index.tsx` - Lekcije po stepenima
- [ ] `app/(app)/(tabs)/lessons/[id].tsx` - Lekcija detalji
- [ ] `app/(app)/(tabs)/kvizovi/index.tsx` - Lista kvizova
- [ ] `app/(app)/(tabs)/kvizovi/[id].tsx` - Kviz rješavanje
- [ ] `app/(app)/(tabs)/poruke/index.tsx` - Poruke
- [ ] `app/(app)/(tabs)/profil.tsx` - Profil

### API Hooks
- [ ] `hooks/useLessons.ts`
- [ ] `hooks/useQuizzes.ts`
- [ ] `hooks/useMessages.ts`
- [ ] `hooks/useStudent.ts`

---

## Status
✅ **ZAVRŠENO** - Auth flow implementiran, login screen kreiran, JWT token sistema funkcionalna
