// Class Session types

export type ClassSessionStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled';

export interface ClassSession {
  id: string;
  organization_id: string;
  razredId: number;
  sessionDate: string;        // "2025-11-02"
  status: ClassSessionStatus;
  mualimId: number;
  expectedStudentIds: number[];
  notes?: string;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
}
