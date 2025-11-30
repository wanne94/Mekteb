// Razred (Class) types

export interface Razred {
  id: number;
  organization_id?: string;
  naziv: string;
  stepen: 1 | 2 | 3 | 4; // Sada samo 4 stepena
  mualimId: number;
  studentIds: number[];
  createdAt: string;
}
