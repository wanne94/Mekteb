// User related types

export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  fatherName: string;
  dateOfBirth: string;
  city?: string;
  phone: string;
  stepen: 1 | 2 | 3 | 4 | 5;
  mualimId: number;
  parentId: number;
  progress: {
    akida: number;
    fikh: number;
    ahlak: number;
    sira: number;
    kuran: number;
  };
  attendance: AttendanceRecord[];
  badges: string[];
  notes?: string;
}

export interface Mualim {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  stepenIds: number[];
  studentIds: number[];
}

export interface Parent {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  childrenIds: number[];
}

export interface AttendanceRecord {
  date: string;
  present: boolean;
}

export interface StudentNote {
  id: number;
  studentId: number;
  mualimId: number;
  category: "behavior" | "progress" | "attendance" | "general";
  content: string;
  isPrivate: boolean;
  createdAt: string;
}
