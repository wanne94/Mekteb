# Mekteb Web Aplikacija - Kompletna Dokumentacija

> **Svrha:** Dokumentacija za prilagodbu mobile aplikacije da ima iste funkcionalnosti kao web.

---

## 1. PREGLED SISTEMA

### Opis Aplikacije
Mekteb je **sistem za upravljanje islamskim obrazovnim ustanovama** (mektebima). Omogućava praćenje napretka učenika kroz 4 stepena školovanja, upravljanje razredima, komunikaciju između nastavnika i roditelja, te administraciju organizacije.

### Tehnologije
| Komponenta | Tehnologija |
|------------|-------------|
| Frontend | Next.js 15 (App Router), React, Tailwind CSS |
| UI Komponente | shadcn/ui |
| Backend | Next.js API Routes |
| Baza | PostgreSQL + Prisma ORM |
| Autentifikacija | NextAuth v5 (web), JWT (mobile) |
| Jezik | TypeScript |

### Arhitektura
- **Multi-tenant**: Svaka organizacija (mekteb) ima odvojene podatke
- **Role-based**: 5 uloga sa različitim dozvolama
- **Stepeni**: 4 nivoa školovanja sa ukupno 115 lekcija

---

## 2. ULOGE KORISNIKA

| Uloga | Opis | Mobile Podržano |
|-------|------|-----------------|
| **DIJETE** | Učenik/student | ✅ DA |
| **RODITELJ** | Roditelj učenika | ✅ DA |
| **MUALIM** | Nastavnik/učitelj | ❌ NE |
| **MODERATOR** | Admin organizacije | ❌ NE |
| **SUPER_ADMIN** | Globalni admin | ❌ NE |

---

## 3. STEPENI ŠKOLOVANJA

### Struktura
| Stepen | Naziv | Broj Lekcija | Fokus |
|--------|-------|--------------|-------|
| 1 | Osnove Islama | 23 | Šehadet, Fatiha, sure, namaz |
| 2 | Sufara | 28 | 28 arapskih slova (harfova) |
| 3 | Kur'an | 50 | Stranice Kur'ana (memorijanje) |
| 4 | Tedžvid | 14 | Pravila ispravne recitacije |

### Lekcije po Stepenu

**Stepen 1 (23 lekcije):**
- Šehadet, Kelime-i Šehadet, Fatiha, Ihlas, Felak, Nas, Kevser, Asr, Fil, Kurejš, Maun, Tebbet, Nasr, Kafirun, Ettehijatu, Salavat, Dova iza namaza, Subhaneke, Euzubillah i Bismillah, Sana, Dova poslije jela, Jutarnja dova, Večernja dova

**Stepen 2 (28 lekcija):**
- Elif, Ba, Ta, Tha, Džim, Ha, Kha, Dal, Zal, Ra, Zaj, Sin, Šin, Sad, Dad, Ta, Za, Ajn, Gajn, Fa, Kaf, Kef, Lam, Mim, Nun, Vav, Ha, Ja

**Stepen 3 (50 lekcija):**
- Stranica 1-50 (Kur'ana)

**Stepen 4 (14 lekcija):**
- Makharidžul-huruf, Sifatul-huruf, Gunna, Idgham, Ikhfa, Iqlab, Izhar, Madd asli, Madd far'i, Waqf, Ibtida, Harakat, Sukun, Šedda

---

## 4. FUNKCIONALNOSTI PO ULOZI

### 4.1 DIJETE (Učenik)

#### Dashboard (`/org/[orgSlug]/dijete`)
| Sekcija | Opis | Podaci |
|---------|------|--------|
| Moj Napredak | Progress po lekcijama trenutnog stepena | % završenih lekcija |
| Dostupni Kvizovi | Lista aktivnih kvizova za razred | Naziv, broj pitanja |
| Moj Razred | Info o razredu i lista drugova | Naziv, mualim, učenici |
| Napomene od Mualima | Nepročitane bilješke | Kategorija, sadržaj |

#### Stranice
| Stranica | URL | Funkcija |
|----------|-----|----------|
| Dashboard | `/dijete` | Glavni pregled |
| Profil | `/dijete/profil` | Podaci učenika, napomene |
| Uredi Profil | `/dijete/profil/uredi` | Izmjena profila |
| Postavke | `/dijete/postavke` | Korisničke postavke |
| Kviz | `/dijete/kviz/[id]` | Rješavanje kviza |
| Mualim | `/dijete/mualim/[id]` | Detalji nastavnika |

#### API Endpoints za DIJETE
```
GET  /api/mobile/student/me         - Profil učenika
GET  /api/mobile/lessons            - Lista lekcija sa progresom
GET  /api/mobile/lessons/[id]       - Detalji lekcije sa materijalima
PATCH /api/mobile/lessons/[id]/complete - Označi lekciju završenom
GET  /api/mobile/quizzes            - Lista dostupnih kvizova
GET  /api/mobile/quizzes/[id]       - Detalji kviza sa pitanjima
POST /api/mobile/quizzes/[id]/submit - Završi kviz sa odgovorima
GET  /api/mobile/messages           - Primljene poruke
PATCH /api/mobile/messages/[id]/read - Označi poruku pročitanom
```

---

### 4.2 RODITELJ

#### Dashboard (`/org/[orgSlug]/roditelj`)
| Sekcija | Opis | Podaci |
|---------|------|--------|
| Moja Djeca | Kartice za svako dijete | Ime, stepen, %, mualim |
| Najavljena Odsustva | Lista prijavljenih odsustva | Datum, razlog, status |
| Poruke od Mualima | Zadnjih 5 poruka | Naslov, sadržaj, datum |

#### Stranice
| Stranica | URL | Funkcija |
|----------|-----|----------|
| Dashboard | `/roditelj` | Pregled djece i poruka |
| Dijete Detalji | `/roditelj/dijete/[id]` | Napredak, prisustvo, ocjene |
| Profil Djeteta | `/roditelj/dijete/[id]/profil` | Info o djetetu |
| Uredi Dijete | `/roditelj/dijete/[id]/uredi` | Izmjena podataka djeteta |
| Poruke | `/roditelj/poruke` | Sve poruke od mualima |
| Nova Poruka | `/roditelj/poruka/nova` | Slanje poruke mualimi |
| Profil | `/roditelj/profil` | Profil roditelja |
| Uredi Profil | `/roditelj/profil/uredi` | Izmjena profila |
| Postavke | `/roditelj/postavke` | Korisničke postavke |

#### Funkcionalnosti Roditelja
1. **Pregled djece** - Napredak, razred, mualim
2. **Praćenje napretka** - % završenih lekcija po stepenu
3. **Prijava odsustva** - Datum, razlog
4. **Poruke** - Komunikacija sa mualimom
5. **Brisanje odsustva** - Samo NAJAVLJENO status

#### API Endpoints za RODITELJ
```
GET  /api/mobile/parent/me          - Profil roditelja
GET  /api/mobile/parent/children    - Lista djece sa progresom
GET  /api/mobile/parent/children/[id] - Detalji djeteta
GET  /api/mobile/odsustva           - Lista odsustva djece
POST /api/mobile/odsustva           - Kreiraj odsustvo
DELETE /api/mobile/odsustva/[id]    - Obriši NAJAVLJENO odsustvo
GET  /api/mobile/messages           - Primljene poruke
PATCH /api/mobile/messages/[id]/read - Označi poruku pročitanom
POST /api/mobile/messages/send      - Pošalji poruku mualimi
```

---

### 4.3 MUALIM (Nastavnik) - SAMO WEB

#### Dashboard (`/org/[orgSlug]/mualim`)
| Sekcija | Opis |
|---------|------|
| Naredni Termin | Statistika odsustva |
| Razredi Tab | Lista razreda sa učenicima |
| Poruke Tab | Slanje/primanje poruka |

#### Stranice
| Stranica | URL | Funkcija |
|----------|-----|----------|
| Dashboard | `/mualim` | Razredi i poruke |
| Razred Detalji | `/mualim/razred/[id]` | Učenici, kvizovi, materijali |
| Časovi | `/mualim/razred/[id]/casovi` | Lista časova |
| Aktivni Čas | `/mualim/razred/[id]/casovi/[sessionId]` | Prisustvo, ocjenjivanje |
| Stepen | `/mualim/stepen/[id]` | Lekcije po stepenu |
| Učenik | `/mualim/ucenik/[id]` | Detalji učenika |
| Poruke | `/mualim/poruke` | Sve poruke |
| Profil | `/mualim/profil` | Profil nastavnika |
| Postavke | `/mualim/postavke` | Postavke |

#### Funkcionalnosti Mualima
1. **Upravljanje razredima** - Dodavanje/brisanje učenika
2. **Vođenje časova** - Start session, prisustvo, ocjenjivanje
3. **Kreiranje kvizova** - Pitanja, bodovi, vrijeme
4. **Praćenje napretka** - Završene lekcije po učeniku
5. **Bilješke** - BEHAVIOR, PROGRESS, GENERAL
6. **Poruke** - Komunikacija sa roditeljima
7. **Materijali** - Upload PDF, slike, linkovi

---

### 4.4 MODERATOR (Admin) - SAMO WEB

#### Dashboard (`/org/[orgSlug]/moderator`)
| Sekcija | Opis |
|---------|------|
| Naredni Termin | Statistika za cijeli mekteb |
| Brzi Linkovi | 7 admin funkcija |
| Učenici po Stepenima | Grid sa 5 stepeni |
| Mualimi | Lista nastavnika |

#### Admin Funkcije (Brzi Linkovi)
1. **Svi razredi** - Upravljanje razredima
2. **Upiši novo dijete** - EnrollStudentForm
3. **Roditeljstvo** - Povezivanje roditelj-dijete
4. **Izvještaji** - Statistika i export
5. **Praznici** - Neradni dani
6. **Nesvrstani učenici** - Učenici bez razreda
7. **Alumni** - Završeni učenici

#### Stranice
| Stranica | URL | Funkcija |
|----------|-----|----------|
| Dashboard | `/moderator` | Admin pregled |
| Razredi | `/moderator/razredi` | Lista svih razreda |
| Razred Detalji | `/moderator/razredi/[id]` | Upravljanje razredom |
| Stepen | `/moderator/stepen/[id]` | Učenici po stepenu |
| Roditeljstvo | `/moderator/roditeljstvo` | Veze roditelj-dijete |
| Nesvrstani | `/moderator/nesvrstani` | Učenici bez razreda |
| Alumni | `/moderator/alumni` | Diplomanti |
| Praznici | `/moderator/praznici` | Upravljanje praznicima |
| Izvještaji | `/moderator/izvjestaji` | Statistika |
| Mualim | `/moderator/korisnik/mualim/[id]` | Detalji nastavnika |
| Učenik | `/moderator/korisnik/ucenik/[id]` | Detalji učenika |
| Roditelj | `/moderator/korisnik/roditelj/[id]` | Detalji roditelja |

---

### 4.5 SUPER_ADMIN - SAMO WEB

#### Dashboard (`/super-admin`)
- Pregled svih organizacija
- Statistika po sistemu
- Quick actions

#### Stranice
| Stranica | URL | Funkcija |
|----------|-----|----------|
| Dashboard | `/super-admin` | Globalni pregled |
| Organizacije | `/super-admin/organizations` | Lista mekteba |
| Nova Org | `/super-admin/organizations/new` | Kreiranje mekteba |
| Postavke | `/super-admin/settings` | System settings |
| Korisnici | `/super-admin/users` | Svi korisnici |

---

## 5. BAZA PODATAKA - KLJUČNI MODELI

### Dijagram Relacija
```
Organization (multi-tenant)
├── UserAccount (korisnici)
├── OrganizationMembership (uloge)
│   ├── Student (DIJETE)
│   ├── Mualim (MUALIM)
│   ├── Parent (PARENT)
│   └── Moderator (MODERATOR)
├── Razred (klase)
│   └── RazredStudent (many-to-many)
├── Lesson (lekcije po stepenu)
│   └── LearningMaterial (materijali)
├── LessonCompletion (završene lekcije)
├── Quiz → QuizQuestion → QuizAttempt → QuizAnswer
├── StudentNote (bilješke)
├── Message (poruke)
├── Odsustvo (odsustva)
├── Holiday (praznici)
├── StepenCompletion (završeni stepeni)
└── Alumni (diplomanti)
```

### Modeli za Mobile

#### Student
```typescript
{
  id: string
  firstName: string
  lastName: string
  stepen: number (1-4)
  progress: { [lessonId]: boolean }
  badges: string[]
  status: "ACTIVE" | "GRADUATED" | "INACTIVE"
  mualimId?: string
  parentId?: string
  razredStudents: RazredStudent[]
}
```

#### Lesson
```typescript
{
  id: string
  stepen: number (1-4)
  title: string
  orderIndex: number
  materials: LearningMaterial[]
}
```

#### LearningMaterial
```typescript
{
  id: string
  lessonId: string
  type: "IMAGE" | "PDF" | "TEXT" | "LINK"
  title: string
  description?: string
  content?: string
  fileUrl?: string
  thumbnailUrl?: string
}
```

#### Quiz
```typescript
{
  id: string
  title: string
  description?: string
  timePerQuestion: number (default: 30)
  maxAttempts: number (default: 1)
  isActive: boolean
  questions: QuizQuestion[]
}
```

#### Odsustvo
```typescript
{
  id: string
  studentId: string
  parentId: string
  datum: Date
  razlog?: string
  status: "NAJAVLJENO" | "EVIDENTIRANO"
}
```

#### Message
```typescript
{
  id: string
  fromUserId: string
  toUserId: string
  title: string
  content: string
  read: boolean
  createdAt: Date
}
```

---

## 6. MOBILE API - KOMPLETNA LISTA

### Autentifikacija
```
POST /api/mobile/auth/login
  Body: { email, password, organizationId }
  Response: { token, user, membership }
  Token: JWT (30 dana), tip: "mobile"
  Uloge: Samo DIJETE i RODITELJ

GET /api/mobile/auth/verify
  Header: Authorization: Bearer <token>
  Response: { valid, user }
```

### Student (DIJETE)
```
GET /api/mobile/student/me
  Response: { student, mualim }

GET /api/mobile/lessons
  Query: { stepen }
  Response: { lessons[], progress: { completed, total, percent } }

GET /api/mobile/lessons/[id]
  Response: { lesson, materials[], isCompleted }

PATCH /api/mobile/lessons/[id]/complete
  Response: { completion }

GET /api/mobile/quizzes
  Query: { status: "PENDING" | "IN_PROGRESS" | "COMPLETED" }
  Response: { quizzes[] }

GET /api/mobile/quizzes/[id]
  Response: { quiz, questions[], attempt? }
  Note: correctAnswer hidden if not COMPLETED

POST /api/mobile/quizzes/[id]/submit
  Body: { answers: [{ questionId, selectedAnswer }] }
  Response: { attempt, score, maxScore }
```

### Parent (RODITELJ)
```
GET /api/mobile/parent/me
  Response: { parent, childrenCount }

GET /api/mobile/parent/children
  Response: { children[] }

GET /api/mobile/parent/children/[id]
  Response: { child, completions, quizResults, notes }

GET /api/mobile/odsustva
  Query: { childId?, status? }
  Response: { odsustva[] }

POST /api/mobile/odsustva
  Body: { childId, startDate, endDate, reason }
  Response: { odsustvo }

DELETE /api/mobile/odsustva/[id]
  Response: { success }
  Note: Samo NAJAVLJENO može biti obrisano
```

### Poruke (Oba)
```
GET /api/mobile/messages
  Response: { messages[], unreadCount }

PATCH /api/mobile/messages/[id]/read
  Response: { message }

POST /api/mobile/messages/send (Samo RODITELJ)
  Body: { toUserId, title, content, relatedChildId }
  Response: { message }
```

### Sync
```
GET /api/mobile/sync
  Query: { since, organizationId, stepen }
  Response: { lessons[], materials[] }
  Svrha: Offline sync
```

---

## 7. GAP ANALIZA: WEB vs MOBILE

### Trenutno Podržano na Mobile
| Funkcija | DIJETE | RODITELJ |
|----------|--------|----------|
| Login | ✅ | ✅ |
| Dashboard | ❌ | ❌ |
| Profil | ✅ | ✅ |
| Lekcije | ✅ | ❌ |
| Materijali | ✅ | ❌ |
| Kvizovi | ✅ | ❌ |
| Poruke | ✅ | ✅ |
| Djeca | - | ✅ |
| Odsustva | - | ✅ |
| Napomene | ❌ | ❌ |

### Nedostaje na Mobile

#### Za DIJETE
1. **Dashboard** - Prikaz napretka, kvizova, razreda
2. **Napomene** - Prikaz bilješki od mualima
3. **Razred** - Info o razredu i drugovima
4. **Mualim** - Detalji nastavnika
5. **Postavke** - Korisničke postavke

#### Za RODITELJ
1. **Dashboard** - Pregled sve djece na jednom mjestu
2. **Napomene** - Bilješke o djetetu (BEHAVIOR, PROGRESS)
3. **Napredak djeteta** - Detaljni prikaz završenih lekcija
4. **Kviz rezultati** - Rezultati testova djeteta
5. **Postavke** - Korisničke postavke

### Prioriteti za Mobile Implementaciju

#### Visok Prioritet
1. Dashboard za DIJETE i RODITELJ
2. Napomene (StudentNote) prikaz
3. Detaljni napredak po lekcijama
4. Push notifikacije za poruke

#### Srednji Prioritet
5. Kviz rezultati za roditelje
6. Info o razredu i drugovima
7. Profil mualima

#### Nizak Prioritet
8. Postavke
9. Offline mode sa sync
10. Notifikacije za kvizove

---

## 8. KOMPONENTE ZA REUSE

### Iz Web-a za Mobile
| Komponenta | Lokacija | Svrha |
|------------|----------|-------|
| ProgressByStepen | components/dijete/ | Napredak po lekcijama |
| AvailableQuizzes | components/dijete/ | Lista kvizova |
| StudentCard | components/roditelj/ | Kartica djeteta |
| MessageList | components/shared/ | Lista poruka |
| NoteCard | components/shared/ | Prikaz napomene |

### API Hooks (već u mobile)
```
useStudent - /lib/hooks/useStudent.ts
useParent - /lib/hooks/useParent.ts
useLessons - /lib/hooks/useLessons.ts
useQuizzes - /lib/hooks/useQuizzes.ts
useMessages - /lib/hooks/useMessages.ts
useOdsustva - /lib/hooks/useOdsustva.ts
```

---

## 9. AUTENTIFIKACIJA - DETALJI

### Web (NextAuth v5)
- Cookie-based session
- Sve uloge podržane
- Server-side provjera

### Mobile (JWT)
```typescript
// Login Request
POST /api/mobile/auth/login
{
  email: string,
  password: string,
  organizationId: string
}

// Login Response
{
  token: string,  // JWT, 30 dana
  user: {
    id: string,
    email: string,
    firstName: string,
    lastName: string
  },
  membership: {
    id: string,
    role: "DIJETE" | "RODITELJ",
    organizationId: string
  },
  roleData: Student | Parent
}

// JWT Payload
{
  userId: string,
  email: string,
  role: "DIJETE" | "RODITELJ",
  organizationId: string,
  type: "mobile",
  iat: number,
  exp: number  // 30 dana
}

// Autorizacija
Authorization: Bearer <token>
```

---

## 10. ENUMI I TIPOVI

```typescript
// Uloge u organizaciji
type OrganizationRole = "MODERATOR" | "MUALIM" | "PARENT" | "DIJETE"

// Status učenika
type StudentStatus = "ACTIVE" | "GRADUATED" | "INACTIVE"

// Kategorije napomena
type NoteCategory = "BEHAVIOR" | "PROGRESS" | "GENERAL"

// Tipovi materijala
type MaterialType = "IMAGE" | "PDF" | "TEXT" | "LINK"

// Status odsustva
type OdsustvoStatus = "NAJAVLJENO" | "EVIDENTIRANO"

// Tipovi pitanja
type QuestionType = "MULTIPLE_CHOICE" | "TRUE_FALSE"

// Status kviz pokušaja
type AttemptStatus = "IN_PROGRESS" | "COMPLETED"
```

---

## 11. ZAKLJUČAK

### Mobile App Roadmap

**Faza 1: Osnove**
- [x] Login (DIJETE, RODITELJ)
- [x] Lekcije i materijali
- [x] Kvizovi
- [x] Poruke
- [x] Odsustva (RODITELJ)
- [x] Djeca pregled (RODITELJ)

**Faza 2: Dashboard i UX**
- [ ] Dashboard za DIJETE
- [ ] Dashboard za RODITELJ
- [ ] Napomene od mualima
- [ ] Detaljni napredak

**Faza 3: Napredne Funkcije**
- [ ] Push notifikacije
- [ ] Offline mode
- [ ] Kviz rezultati za roditelje

**Faza 4: Opciono**
- [ ] MUALIM uloga na mobile
- [ ] Chat u realnom vremenu
