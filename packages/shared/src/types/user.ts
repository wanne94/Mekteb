// User related types
import { Stepen1Progress, Stepen2Progress, Stepen3Progress, Stepen4Progress } from './progress';

export interface Student {
  id: number;
  organization_id?: string;    // ADDED: Tenant isolation
  firstName: string;
  lastName: string;
  parentName: string;
  dateOfBirth: string;
  city?: string;
  phone: string;
  profileImage?: string;
  stepen: 1 | 2 | 3 | 4 | 5;
  mualimId: number;
  parentId: number;
  progress: Stepen1Progress | Stepen2Progress | Stepen3Progress | Stepen4Progress;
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
  profileImage?: string;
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
  profileImage?: string;
  childrenIds: number[];
}

export interface Admin {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  profileImage?: string;
}

export interface StudentNote {
  id: number;
  organization_id?: string;    // ADDED: Tenant isolation
  studentId: number;
  mualimId: number;
  category: "behavior" | "progress" | "general";
  content: string;
  isPrivate: boolean;
  read: boolean;
  createdAt: string;
}
