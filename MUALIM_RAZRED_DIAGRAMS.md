# Mualim & Razred - Visual Diagrams

## 1. Data Structure Relationships

```
┌─────────────────────────────────────────────────────────────────┐
│                      SYSTEM OVERVIEW                             │
└─────────────────────────────────────────────────────────────────┘

                         ORGANIZATION
                         (org_1, org_2, org_3)
                                 │
                ┌────────────────┼────────────────┐
                │                │                │
          ┌─────▼─────┐   ┌──────▼──────┐   ┌───▼────────┐
          │  MUALIM    │   │   RAZRED    │   │  STUDENT   │
          │ (Teacher)  │   │   (Class)   │   │ (Learner)  │
          │            │   │             │   │            │
          │ - id       │   │ - id        │   │ - id       │
          │ - firstName│   │ - naziv     │   │ - firstName│
          │ - lastName │   │ - stepen    │   │ - lastName │
          │ - email    │   │ - mualimId  │◄──┤ - mualimId │
          │ - phone    │   │ - studentIds│   │ - parentId │
          │ - stepenIds│   │ - subjectIds│   │ - stepen   │
          │ - studentIds   │ - oblasti   │   │ - progress │
          │            │   │ - createdAt │   │            │
          └────────────┘   └─────────────┘   └────────────┘
                 ▲               │
                 │               │
          mualimId (FK)    studentIds[]
                 │               │
                 └───────────────┘
```

## 2. Teacher-to-Class Relationship

```
┌──────────────────────────────────┐
│  MUALIM (ID: 1 - Haris)          │
│                                   │
│  ├─ stepenIds: [1, 2]            │
│  └─ studentIds: [1,2,3,4,5,6,7]  │
└──────────────────────────────────┘
                 │
        (via mualimId foreign key)
                 │
    ┌────────────┴────────────┐
    │                         │
┌───▼──────────────┐  ┌──────▼────────────┐
│  RAZRED A (ID:1) │  │ RAZRED B (ID:2)   │
│                  │  │                   │
│ - naziv: A       │  │ - naziv: B        │
│ - stepen: 1      │  │ - stepen: 2       │
│ - mualimId: 1    │  │ - mualimId: 1     │
│ - studentIds:    │  │ - studentIds:     │
│   [1, 2, 3]      │  │   [4, 5, 6, 7]    │
│ - oblasti:       │  │ - oblasti:        │
│   - Teuhid       │  │   - Sufara        │
│   - Abdest       │  │                   │
│   - Namaz        │  │                   │
│   - Kur'an       │  │                   │
└──────────────────┘  └───────────────────┘
         │                    │
    ┌────┼────┐          ┌────┴────────┐
    │    │    │          │    │    │    │
   ST  ST  ST         ST ST  ST  ST
   ID  ID  ID         ID ID  ID  ID
   1   2   3          4  5   6   7
```

## 3. Complete Data Flow

```
USER ACTIONS                    DATA OPERATIONS                 RESULT
═════════════════════════════════════════════════════════════════════

Teacher Creates Class
      │
      └──> createClass(mualimId, name, stepen)
                 │
                 └──> Razred object created
                        with mualimId set
                 │
                 └──> Added to razredi[] array
                        │
                        ├─ ID auto-generated
                        ├─ mualimId = teacher.id
                        ├─ studentIds = []
                        └─ createdAt = now


Teacher Assigns Students to Class
      │
      └──> addStudentToClass(studentId, classId)
                 │
                 ├──> Validates student exists
                 ├──> Validates class exists
                 │
                 └──> Updates:
                        ├─ razred.studentIds.push(studentId)
                        └─ student.mualimId = razred.mualimId
                 │
                 └──> Both objects synced


Display Teacher's Classes
      │
      └──> getClassesByMualimId(teacherId)
                 │
                 └──> Filter razredi[] where mualimId === teacherId
                        │
                        └──> Return all matching classes
```

## 4. Multi-Tenancy Data Segregation

```
SYSTEM WITH 3 ORGANIZATIONS
═════════════════════════════════════════

    ┌─────────────────────────────────────┐
    │        APPLICATION DATABASE          │
    └─────────────────────────────────────┘
              │
    ┌─────────┼─────────┐
    │         │         │
    │         │         │
┌──▼──┐  ┌──▼──┐  ┌──▼──┐
│ORG1 │  │ORG2 │  │ORG3 │
└──┬──┘  └──┬──┘  └──┬──┘
   │        │        │
   │        │        │
┌──▼────┐┌──▼────┐┌──▼────┐
│Mualim ││Mualim ││Mualim │
│ID: 1,2││ID: 3,4││ID: 5  │
│        ││        ││        │
│Teacher:││Teacher:││Teacher:│
│Haris  ││Emir   ││Ibrahim│
│Fatima ││Amina  ││        │
└──┬────┘└──┬────┘└──┬────┘
   │        │        │
   │        │        │
┌──▼────┐┌──▼────┐┌──▼────┐
│Razredi││Razredi││Razredi│
│ID:1,2 ││ID:3,4 ││ID:?   │
│        ││        ││        │
│Class A ││Class C ││[future]
│Class B ││Class D ││        │
└────────┘└────────┘└────────┘


IMPORTANT: Every query MUST filter by organization_id!
   - Query for org_1 should NOT include org_2 data
   - Student assignment must match organization
   - Multi-tenant isolation critical for data privacy
```

## 5. Student Assignment to Class

```
BEFORE ASSIGNMENT
═════════════════

Student (ID: 10)          Razred A (ID: 1)
├─ mualimId: 0           ├─ mualimId: 1 (Haris)
└─ [unassigned]          └─ studentIds: [1,2,3]


DURING: addStudentToClass(10, 1)
═════════════════════════════════

Step 1: Validate
   ✓ Student 10 exists
   ✓ Razred 1 exists
   ✓ Student 10 not already in class 1

Step 2: Add to Class
   razred.studentIds.push(10)
   
Step 3: Sync Teacher
   student.mualimId = razred.mualimId  // Set to 1


AFTER ASSIGNMENT
════════════════

Student (ID: 10)          Razred A (ID: 1)
├─ mualimId: 1 ✓          ├─ mualimId: 1 (Haris)
├─ parentId: ?           └─ studentIds: [1,2,3,10] ✓
└─ [assigned to Haris]   

Mualim (ID: 1)
└─ studentIds: [1,2,3,4,5,6,7,10] (updated separately)
```

## 6. Query Paths

```
FIND TEACHER'S CLASSES
═════════════════════

User: "Show me all my classes"
  │
  ├─ Get mualimId from session/auth
  │
  └─> getClassesByMualimId(mualimId)
      │
      └─> Filter razredi where mualimId === givenId
          │
          ├─ Razred A (ID: 1)
          ├─ Razred B (ID: 2)
          └─ [return array]


FIND CLASS STUDENTS
═════════════════════

User: "Show me students in Class A"
  │
  ├─ Get classId
  │
  ├─> getClassById(classId)
  │   └─ Returns Razred with studentIds[]
  │
  └─> Filter students where id in razred.studentIds
      │
      ├─ Student 1
      ├─ Student 2
      ├─ Student 3
      └─ [return array]


FIND STUDENT'S CLASS
═════════════════════

User: "What class is Ahmed in?"
  │
  ├─ Get studentId
  │
  ├─> student = getStudentById(studentId)
  │   └─ Get student.mualimId from student
  │
  ├─> getClassByStudentId(studentId)
  │   └─ Filter razredi where studentIds.includes(studentId)
  │
  └─> Return Razred
```

## 7. Subject Areas (Oblasti) Structure

```
RAZRED (Class)
│
├─ id: 1
├─ naziv: "Razred A"
├─ stepen: 1
│
└─ oblastiPredmeti: [
      {
        oblastNaziv: "Teuhid"
        subjectId: 1
        opis: "Osnove islamskog vjerovanja..."
      },
      {
        oblastNaziv: "Abdest"
        subjectId: 2
        opis: "Taharet i propisi..."
      },
      {
        oblastNaziv: "Namaz"
        subjectId: 3
        opis: "Pet dnevnih namaza..."
      },
      {
        oblastNaziv: "Kur'an"
        subjectId: 4
        opis: "Učenje Fatihe..."
      }
  ]


OPERATION: Add New Subject Area
═════════════════════════════════

addOblastToClass(classId, "Sufara", subjectId: 5)
  │
  ├─ Get razred by ID
  ├─ Check if oblast exists
  │
  └─ razred.oblastiPredmeti.push({
       oblastNaziv: "Sufara",
       subjectId: 5,
       opis: undefined
     })
```

## 8. Type Hierarchy

```
TYPES (TypeScript Interfaces)
═════════════════════════════════

Root Type
    │
    ├─► Mualim
    │   ├─ id: number
    │   ├─ firstName: string
    │   ├─ lastName: string
    │   ├─ email: string
    │   ├─ phone: string
    │   ├─ profileImage?: string
    │   ├─ stepenIds: number[]
    │   ├─ studentIds: number[]
    │   └─ organization_id?: string
    │
    ├─► Razred
    │   ├─ id: number
    │   ├─ naziv: string
    │   ├─ stepen: 1|2|3|4|5
    │   ├─ mualimId: number (FK to Mualim)
    │   ├─ studentIds: number[] (FK to Student)
    │   ├─ subjectIds: number[] (FK to Subject)
    │   ├─ oblastiPredmeti: OblastPredmet[]
    │   ├─ createdAt: string
    │   └─ organization_id?: string
    │
    ├─► OblastPredmet
    │   ├─ oblastNaziv: string
    │   ├─ subjectId: number (FK to Subject)
    │   └─ opis?: string
    │
    └─► Student
        ├─ id: number
        ├─ firstName: string
        ├─ lastName: string
        ├─ parentName: string
        ├─ dateOfBirth: string
        ├─ city?: string
        ├─ phone: string
        ├─ stepen: 1|2|3|4|5
        ├─ mualimId: number (FK to Mualim)
        ├─ parentId: number (FK to Parent)
        ├─ progress: StepProgress
        ├─ badges: string[]
        ├─ profileImage?: string
        ├─ notes?: string
        └─ organization_id?: string
```

## 9. State Management Flow

```
COMPONENT RECEIVES:
─────────────────────
  ├─ mualimId (from session/auth)
  ├─ orgSlug (from URL)
  └─ [other props]

COMPONENT FETCHES:
──────────────────
  ├─ getClassesByMualimId(mualimId)
  │  └─ Returns: Razred[]
  │
  ├─ getStudentsByMualimId(mualimId)
  │  └─ Returns: Student[]
  │
  └─ getStudentsByStepen(stepen)
     └─ Returns: Student[]

COMPONENT DISPLAYS:
───────────────────
  ├─ List of classes
  │  ├─ Class name
  │  ├─ Student count
  │  ├─ Progress percentage
  │  └─ Subject areas
  │
  ├─ Statistics
  │  ├─ Total classes: 2
  │  ├─ Total students: 7
  │  └─ Average progress: 65%
  │
  └─ Actions
     ├─ Create new class
     ├─ Edit class
     ├─ Manage students
     └─ View details
```

## 10. Database Schema (Future)

```sql
-- Current: Mock data (arrays in TypeScript)
-- Future: Actual database tables

TABLE mualim (
  id INT PRIMARY KEY,
  organization_id VARCHAR(50),
  firstName VARCHAR(100),
  lastName VARCHAR(100),
  email VARCHAR(100),
  phone VARCHAR(20),
  profileImage VARCHAR(255),
  FOREIGN KEY (organization_id) REFERENCES organization(id)
);

TABLE razred (
  id INT PRIMARY KEY,
  organization_id VARCHAR(50),
  naziv VARCHAR(100),
  stepen INT (1-5),
  mualimId INT,
  createdAt TIMESTAMP,
  FOREIGN KEY (mualimId) REFERENCES mualim(id),
  FOREIGN KEY (organization_id) REFERENCES organization(id)
);

TABLE razred_student (  -- Junction table
  razredId INT,
  studentId INT,
  PRIMARY KEY (razredId, studentId),
  FOREIGN KEY (razredId) REFERENCES razred(id),
  FOREIGN KEY (studentId) REFERENCES student(id)
);

TABLE oblast (
  id INT PRIMARY KEY,
  razredId INT,
  oblastNaziv VARCHAR(100),
  subjectId INT,
  opis TEXT,
  FOREIGN KEY (razredId) REFERENCES razred(id),
  FOREIGN KEY (subjectId) REFERENCES subject(id)
);
```

