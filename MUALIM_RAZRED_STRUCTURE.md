# Mualim (Teachers) and Razred (Classes) Structure Analysis

## 1. DATA STORAGE LOCATIONS

### Mock Data Files (Source of Truth)
All data is stored as mock data in TypeScript files in `/Users/wanne/react-app/Mekteb/packages/shared/src/data/`:

- **Mualim Data**: `/packages/shared/src/data/mualims.ts`
- **Razred Data**: `/packages/shared/src/data/razredi.ts`
- **Student Data**: `/packages/shared/src/data/students.ts`
- **Helper Functions**: `/packages/shared/src/data/helpers.ts` (queries and mutations)

### Type Definitions
Located in `/packages/shared/src/types/`:

- **Mualim Type**: `/packages/shared/src/types/user.ts`
- **Razred Type**: `/packages/shared/src/types/razred.ts`
- **Student Type**: `/packages/shared/src/types/user.ts`

---

## 2. MUALIM (TEACHER) STRUCTURE

### Mualim Type Definition

```typescript
interface Mualim {
  id: number;
  organization_id?: string;        // For multi-tenancy/tenant isolation
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  profileImage?: string;
  stepenIds: number[];            // Array of Stepen (levels) taught
  studentIds: number[];           // Array of Student IDs taught
}
```

### Mualim Mock Data Example

```typescript
{
  id: 1,
  organization_id: "org_1",
  firstName: "Haris",
  lastName: "Softić",
  email: "haris.softic@mekteb.ba",
  phone: "+387 62 123 456",
  stepenIds: [1, 2],              // Teaches levels 1 and 2
  studentIds: [1, 2, 3, 4, 5, 6, 7],  // Teaches 7 students
}
```

### Available Mualims in System
1. **Haris Softić** (ID: 1) - org_1 - Steppen 1,2
2. **Fatima Begić** (ID: 2) - org_1 - Stepen 2,3
3. **Emir Hadžić** (ID: 3) - org_2 - Stepen 3,4
4. **Amina Čolić** (ID: 4) - org_2 - Stepen 4,5
5. **Ibrahim Mujić** (ID: 5) - org_3 - Stepen 1,5

---

## 3. RAZRED (CLASS) STRUCTURE

### Razred Type Definition

```typescript
interface Razred {
  id: number;
  organization_id?: string;       // For multi-tenancy
  naziv: string;                  // Class name
  stepen: 1 | 2 | 3 | 4 | 5;     // Level/Grade
  mualimId: number;              // Teacher ID (ONE TEACHER PER CLASS)
  studentIds: number[];          // Array of Student IDs in class
  subjectIds: number[];          // Array of Subject IDs taught
  oblastiPredmeti: OblastPredmet[]; // Subject areas/topics
  createdAt: string;             // ISO timestamp
}

interface OblastPredmet {
  oblastNaziv: string;           // Area name (e.g., "Teuhid")
  subjectId: number;             // Subject ID
  opis?: string;                 // Description
}
```

### Razred Mock Data Example

```typescript
{
  id: 1,
  organization_id: "org_1",
  naziv: "Razred A - Početnici",    // Class name
  stepen: 1,                         // Level 1
  mualimId: 1,                       // Taught by Haris Softić
  studentIds: [1, 2, 3],            // Contains 3 students
  subjectIds: [1, 2, 3, 4],         // 4 subjects
  oblastiPredmeti: [
    { oblastNaziv: "Teuhid", subjectId: 1, opis: "Osnove..." },
    { oblastNaziv: "Abdest", subjectId: 2, opis: "Taharet..." },
    { oblastNaziv: "Namaz", subjectId: 3, opis: "Pet dnevnih..." },
    { oblastNaziv: "Kur'an", subjectId: 4, opis: "Učenje Fatihe..." }
  ],
  createdAt: "2025-09-01T08:00:00"
}
```

### Available Classes in System
1. **Razred A - Početnici** (ID: 1) - Level 1 - Mualim: Haris (1) - 3 students
2. **Razred B - Napredni** (ID: 2) - Level 2 - Mualim: Haris (1) - 4 students
3. **Razred C - Stepen 2** (ID: 3) - Level 2 - Mualim: Fatima (2) - 3 students
4. **Razred D - Stepen 3** (ID: 4) - Level 3 - Mualim: Fatima (2) - 4 students

---

## 4. HOW RAZREDI ARE ASSIGNED TO MUALIM

### Direct Assignment
Each class has a single `mualimId` field that directly references the teacher:

```typescript
Razred -> mualimId (1-to-1) -> Mualim.id
```

### Finding Classes for a Teacher
Helper function in `/packages/shared/src/data/helpers.ts`:

```typescript
export function getClassesByMualimId(mualimId: number): Razred[] {
  return razredi.filter((razred) => razred.mualimId === mualimId);
}
```

Example usage:
```typescript
// Get all classes taught by Haris (ID: 1)
const harisClasses = getClassesByMualimId(1);
// Returns: Razred A (ID: 1) and Razred B (ID: 2)
```

### Class-Teacher Relationship Summary
- **1 Teacher : Many Classes** - A teacher can teach multiple classes
- **1 Class : 1 Teacher** - Each class has exactly one teacher
- Classes are filtered/retrieved by the teacher's `mualimId`

---

## 5. STUDENT ASSIGNMENT FLOW

### Student Structure Reference
```typescript
interface Student {
  id: number;
  organization_id?: string;
  firstName: string;
  lastName: string;
  parentName: string;
  dateOfBirth: string;
  city?: string;
  phone: string;
  stepen: 1 | 2 | 3 | 4 | 5;
  mualimId: number;              // Link to teacher
  parentId: number;              // Link to parent
  progress: StepProgress;        // Progress tracking
  badges: string[];
  notes?: string;
}
```

### Student-to-Class Assignment
1. Student has `mualimId` pointing to their teacher
2. Student is added to a class via `Razred.studentIds` array
3. When adding student to class: `student.mualimId = razred.mualimId`

Helper function:
```typescript
export function addStudentToClass(studentId: number, classId: number): boolean {
  const student = students.find((s) => s.id === studentId);
  const razred = razredi.find((r) => r.id === classId);
  
  if (!student || !razred) return false;
  if (razred.studentIds.includes(studentId)) return false;
  
  razred.studentIds.push(studentId);
  student.mualimId = razred.mualimId;  // Sync student's mualimId
  
  return true;
}
```

---

## 6. DATA RELATIONSHIPS DIAGRAM

```
MUALIM (Teacher)
  ├── id: 1 (Haris)
  ├── stepenIds: [1, 2]
  └── studentIds: [1, 2, 3, 4, 5, 6, 7]
  
  ↓ (via mualimId)
  
  RAZRED (Classes taught by Haris)
  ├── Razred A (ID: 1)
  │   ├── mualimId: 1
  │   ├── stepen: 1
  │   ├── studentIds: [1, 2, 3]
  │   └── oblastiPredmeti: [Teuhid, Abdest, Namaz, Kur'an]
  │
  └── Razred B (ID: 2)
      ├── mualimId: 1
      ├── stepen: 2
      ├── studentIds: [4, 5, 6, 7]
      └── oblastiPredmeti: [Sufara]

STUDENT (Learner)
  ├── id: 1 (Ahmed)
  ├── mualimId: 1 (assigned to Haris)
  ├── parentId: 1 (assigned to parent)
  ├── stepen: 1
  └── progress: { sehadet: true, fatiha: true, ... }
```

---

## 7. RELEVANT COMPONENTS & PAGES

### Component Files
- **ClassesTab**: `/apps/web/components/dashboard/mualim/ClassesTab.tsx`
  - Displays teacher's classes
  - Create/Update class functionality
  - Shows student count and progress per class

- **EditMualimProfileForm**: `/apps/web/components/forms/profile/EditMualimProfileForm.tsx`
  - Edit teacher profile information

- **ViewMualimProfile**: `/apps/web/components/profile-views/ViewMualimProfile.tsx`
  - Display teacher profile

### Page Routes
- Mualim Dashboard: `/org/[orgSlug]/mualim/dashboard/page.tsx`
- Class Details: `/org/[orgSlug]/mualim/razred/[id]/page.tsx`
- Class Level: `/org/[orgSlug]/mualim/stepen/[id]/page.tsx`
- Subject Area: `/org/[orgSlug]/mualim/razred/[id]/oblast/[oblastNaziv]/page.tsx`

---

## 8. KEY HELPER FUNCTIONS

Located in `/packages/shared/src/data/helpers.ts`:

### Teacher Functions
```typescript
getMualimById(id: number): Mualim | undefined
getStudentsByMualimId(mualimId: number): Student[]
updateMualim(mualimId: number, updates: Partial<Mualim>): boolean
```

### Class Functions
```typescript
getClassesByMualimId(mualimId: number): Razred[]
getClassById(classId: number): Razred | undefined
getClassByStudentId(studentId: number): Razred | undefined
createClass(mualimId: number, naziv: string, stepen: 1|2|3|4|5): Razred
updateClass(classId: number, updates: Partial<Razred>): boolean
```

### Student in Class Functions
```typescript
addStudentToClass(studentId: number, classId: number): boolean
removeStudentFromClass(studentId: number, classId: number): boolean
```

### Subject Areas (Oblasti) Functions
```typescript
getOblastiByClass(classId: number): OblastPredmet[]
addOblastToClass(classId: number, oblastNaziv: string, subjectId: number, opis?: string): boolean
updateOblast(classId: number, oldNaziv: string, oldSubjectId: number, newNaziv: string, newSubjectId: number, opis?: string): boolean
deleteOblast(classId: number, oblastNaziv: string, subjectId: number): boolean
```

---

## 9. MULTI-TENANCY SUPPORT

Both Mualim and Razred include `organization_id` field for:
- Tenant isolation
- Multiple organization support
- Data segregation in shared database

Example:
```typescript
mualim: { id: 1, organization_id: "org_1", ... }
razred: { id: 1, organization_id: "org_1", ... }
```

---

## 10. SUMMARY TABLE

| Entity | Primary Key | References | File Location |
|--------|-------------|------------|-----------------|
| Mualim | id | studentIds[], stepenIds[] | `/data/mualims.ts` |
| Razred | id | mualimId, studentIds[], subjectIds[] | `/data/razredi.ts` |
| Student | id | mualimId, parentId | `/data/students.ts` |
| Type: Mualim | - | - | `/types/user.ts` |
| Type: Razred | - | OblastPredmet[] | `/types/razred.ts` |

---

## Notes
- All data is currently stored as TypeScript arrays (mock data)
- No database is currently used (in-memory)
- Helper functions provide CRUD operations on these arrays
- Multi-tenancy via `organization_id` field for future database integration
- Classes have multiple subject areas (oblasti) but single teacher
- Students can be in one class at a time (via one mualimId)
