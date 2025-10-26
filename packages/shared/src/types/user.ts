// User related types

export interface Student {
  id: number;
  organization_id?: string;    // ADDED: Tenant isolation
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
  badges: string[];
  notes?: string;
}

export interface Mualim {
  id: number;
  organization_id?: string;    // ADDED: Tenant isolation
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  stepenIds: number[];
  studentIds: number[];
}

export interface Parent {
  id: number;
  organization_id?: string;    // ADDED: Tenant isolation
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  childrenIds: number[];
}

export interface StudentNote {
  id: number;
  organization_id?: string;    // ADDED: Tenant isolation
  studentId: number;
  mualimId: number;
  category: "behavior" | "progress" | "general";
  content: string;
  isPrivate: boolean;
  createdAt: string;
}
