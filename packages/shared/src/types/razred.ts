// Razred (Class) types

export interface OblastPredmet {
  oblastNaziv: string;
  subjectId: number;
  opis?: string;
}

export interface Razred {
  id: number;
  naziv: string;
  stepen: 1 | 2 | 3 | 4 | 5;
  mualimId: number;
  studentIds: number[];
  subjectIds: number[];
  oblastiPredmeti: OblastPredmet[];
  createdAt: string;
}
