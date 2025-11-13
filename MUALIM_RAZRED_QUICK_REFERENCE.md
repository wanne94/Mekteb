# Mualim & Razred - Quick Reference Guide

## File Locations

```
Data Files:
├── /packages/shared/src/data/mualims.ts      (Mualim mock data)
├── /packages/shared/src/data/razredi.ts      (Razred mock data)
├── /packages/shared/src/data/students.ts     (Student mock data)
└── /packages/shared/src/data/helpers.ts      (Helper functions)

Type Definitions:
├── /packages/shared/src/types/user.ts        (Mualim & Student types)
└── /packages/shared/src/types/razred.ts      (Razred & OblastPredmet types)
```

---

## Core Data Structures

### MUALIM (Teacher)
```typescript
id: number                    // Unique ID
firstName: string
lastName: string
email: string
phone: string
profileImage?: string
stepenIds: number[]          // Levels taught (1-5)
studentIds: number[]         // Student IDs assigned to teacher
organization_id?: string     // Multi-tenancy support
```

**Current Teachers:**
- ID 1: Haris Softić (org_1) - Stepen 1,2
- ID 2: Fatima Begić (org_1) - Stepen 2,3
- ID 3: Emir Hadžić (org_2) - Stepen 3,4
- ID 4: Amina Čolić (org_2) - Stepen 4,5
- ID 5: Ibrahim Mujić (org_3) - Stepen 1,5

---

### RAZRED (Class)
```typescript
id: number                        // Unique ID
naziv: string                     // Class name (e.g., "Razred A")
stepen: 1 | 2 | 3 | 4 | 5        // Level/Grade
mualimId: number                  // Teacher ID (ONE per class)
studentIds: number[]              // Students in this class
subjectIds: number[]              // Subjects taught
oblastiPredmeti: OblastPredmet[]  // Subject areas with descriptions
createdAt: string                 // ISO timestamp
organization_id?: string          // Multi-tenancy support
```

**Current Classes:**
- ID 1: "Razred A - Početnici" (Level 1) - Teacher: Haris - 3 students
- ID 2: "Razred B - Napredni" (Level 2) - Teacher: Haris - 4 students
- ID 3: "Razred C - Stepen 2" (Level 2) - Teacher: Fatima - 3 students
- ID 4: "Razred D - Stepen 3" (Level 3) - Teacher: Fatima - 4 students

---

### OBLAST (Subject Area)
```typescript
oblastNaziv: string    // Name (e.g., "Teuhid", "Abdest", "Namaz", "Kur'an")
subjectId: number      // Links to Subject ID
opis?: string          // Description
```

---

## Key Relationships

### Teacher → Classes
```
Mualim.id ──→ Razred.mualimId
One teacher CAN teach multiple classes
```

**Example:** Teacher ID 1 (Haris) teaches:
- Razred ID 1 (Level 1)
- Razred ID 2 (Level 2)

### Teacher → Students
```
Mualim.studentIds ──→ Student.id
OR
Razred.studentIds ──→ Student.id AND Student.mualimId
```

---

## Most Important Helper Functions

### Get Teacher's Classes
```typescript
getClassesByMualimId(mualimId: number): Razred[]
```
Use when: Displaying all classes for a teacher

### Get Teacher
```typescript
getMualimById(id: number): Mualim | undefined
```
Use when: Need teacher details

### Create New Class
```typescript
createClass(mualimId: number, naziv: string, stepen: 1|2|3|4|5): Razred
```
Use when: Teacher creates a new class

### Add Student to Class
```typescript
addStudentToClass(studentId: number, classId: number): boolean
```
Use when: Assigning student to a class

### Get Student's Class
```typescript
getClassByStudentId(studentId: number): Razred | undefined
```
Use when: Need student's class info

---

## Common Operations

### Display Teacher's Classes
```typescript
import { getClassesByMualimId } from '@mekteb/shared';

const teacherId = 1;
const classes = getClassesByMualimId(teacherId);
// Returns: [Razred A, Razred B]
```

### Add Student to Class
```typescript
import { addStudentToClass } from '@mekteb/shared';

const success = addStudentToClass(studentId: 5, classId: 1);
// Student 5 added to Razred A
// Student's mualimId automatically set to Razred A's mualimId
```

### Create New Class
```typescript
import { createClass } from '@mekteb/shared';

const newClass = createClass(
  mualimId: 1,
  naziv: "Razred E",
  stepen: 3
);
// New class created for teacher with ID 1
```

---

## Multi-Tenancy

Both `Mualim` and `Razred` have `organization_id` field:
- **org_1**: Contains teachers/classes for first organization
- **org_2**: Contains teachers/classes for second organization
- **org_3**: Contains teachers/classes for third organization

Always filter by organization when querying across organizations.

---

## Component Integration

### Components that use Mualim/Razred
- `/components/dashboard/mualim/ClassesTab.tsx` - Display & manage classes
- `/components/forms/profile/EditMualimProfileForm.tsx` - Edit teacher profile
- `/components/profile-views/ViewMualimProfile.tsx` - Show teacher profile

### Pages that use Mualim/Razred
- `/org/[orgSlug]/mualim/dashboard` - Teacher dashboard
- `/org/[orgSlug]/mualim/razred/[id]` - Class details
- `/org/[orgSlug]/mualim/stepen/[id]` - Level details
- `/org/[orgSlug]/moderator/razredi/[id]` - Moderator class view

---

## Data Flow Example

### Scenario: Teacher Creates Class with Students

1. **Create Class**
   ```typescript
   const razred = createClass(1, "My Class", 1);
   // Creates: { id: 5, mualimId: 1, naziv: "My Class", stepen: 1, ... }
   ```

2. **Add Students**
   ```typescript
   addStudentToClass(10, 5);  // Student 10 → Class 5
   addStudentToClass(11, 5);  // Student 11 → Class 5
   addStudentToClass(12, 5);  // Student 12 → Class 5
   ```

3. **View Classes**
   ```typescript
   const myClasses = getClassesByMualimId(1);
   // Returns all classes where mualimId === 1
   ```

4. **View Students in Class**
   ```typescript
   const clase = getClassById(5);
   const students = students.filter(s => clase.studentIds.includes(s.id));
   ```

---

## Common Pitfalls to Avoid

1. **Don't forget to sync mualimId**
   - When adding student to class, ensure `student.mualimId = razred.mualimId`
   - Use `addStudentToClass()` function which handles this

2. **Don't create classes without mualimId**
   - Every class MUST have a teacher assigned
   - `createClass()` requires mualimId parameter

3. **Don't forget multi-tenancy**
   - Filter by `organization_id` when querying
   - Students/Teachers must be in same organization as class

4. **Class has ONE teacher**
   - Can't change `mualimId` without reassigning all students
   - Create new class instead of changing teacher

---

## Future: Database Migration Notes

When migrating to real database:
- `Mualim` table: id, organization_id, firstName, lastName, email, phone, profileImage
- `Razred` table: id, organization_id, naziv, stepen, mualimId (FK), createdAt
- `RazredStudent` junction table: razredId (FK), studentId (FK)
- `OblastPredmet` table: id, razredId (FK), oblastNaziv, subjectId (FK), opis

Current mock arrays will be replaced with database queries.
