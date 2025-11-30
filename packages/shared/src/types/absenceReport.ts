// Absence Report types

export interface AbsenceReport {
  id: string;
  organization_id: string;
  studentId: number;
  parentId: number;
  absenceDate: string;       // "2025-11-02"
  reason: string;
  createdAt: string;
  read: boolean;             // Da li je mualim pročitao
}
