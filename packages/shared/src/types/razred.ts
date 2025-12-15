// Razred (Class) types

export interface Razred {
  id: number;
  organization_id?: string;
  naziv: string;
  stepen: 1 | 2 | 3 | 4 | 5;
  mualimId: number;
  studentIds: number[];
  createdAt: string;
}
