/**
 * Class Session Types
 *
 * Definiše tipove podataka za praćenje časova/sesija u mektebima
 */

/**
 * Status sesije časa
 */
export type SessionStatus = 'active' | 'completed';

/**
 * Prisustvo učenika na času
 */
export interface StudentAttendance {
  studentId: string;
  present: boolean;
  arrivedLate?: boolean; // Opciono: kasni li učenik
}

/**
 * Ocjena učenika tokom časa
 */
export interface StudentGrade {
  studentId: string;
  grade: number; // Ocjena (npr. 1-5)
  comment?: string; // Opcioni komentar uz ocjenu
}

/**
 * Sesija časa u razredu
 */
export interface ClassSession {
  id: string;
  razredId: string; // ID razreda kome pripada čas
  mualimId: string; // ID mualima koji drži čas
  status: SessionStatus;

  // Vremenska informacija
  startTime: Date;
  endTime?: Date; // Undefined dok je čas aktivan

  // Detalji časa
  attendance: StudentAttendance[]; // Prisustvo učenika
  topics: string[]; // Teme/lekcije obrađene na času
  notes: string; // Bilješke mualima o času
  grades: StudentGrade[]; // Ocjene date tokom časa

  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Podatak za kreiranje nove sesije
 */
export interface CreateSessionInput {
  razredId: string;
  mualimId: string;
  topics?: string[];
  notes?: string;
}

/**
 * Podatak za ažuriranje sesije
 */
export interface UpdateSessionInput {
  attendance?: StudentAttendance[];
  topics?: string[];
  notes?: string;
  grades?: StudentGrade[];
}
