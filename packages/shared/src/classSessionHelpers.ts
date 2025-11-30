import type { ClassSession, ClassSessionStatus } from './types';
import { classSessions } from './data/classSessions';
import { razredi } from './data/razredi';

// ==================== CLASS SESSION HELPER FUNCTIONS ====================

/**
 * Dobavi sve časove
 */
export function getAllSessions(): ClassSession[] {
  return classSessions;
}

/**
 * Dobavi čas po ID-u
 */
export function getSessionById(id: string): ClassSession | undefined {
  return classSessions.find((s) => s.id === id);
}

/**
 * Dobavi časove za određeni razred
 */
export function getSessionsByRazredId(razredId: number): ClassSession[] {
  return classSessions.filter((s) => s.razredId === razredId);
}

/**
 * Dobavi časove za određenog mualima
 */
export function getSessionsByMualimId(mualimId: number): ClassSession[] {
  return classSessions.filter((s) => s.mualimId === mualimId);
}

/**
 * Dobavi časove za određenu organizaciju
 */
export function getSessionsByOrganizationId(organizationId: string): ClassSession[] {
  return classSessions.filter((s) => s.organization_id === organizationId);
}

/**
 * Dobavi časove po statusu
 */
export function getSessionsByStatus(status: ClassSessionStatus): ClassSession[] {
  return classSessions.filter((s) => s.status === status);
}

/**
 * Dobavi današnje časove za mualima
 */
export function getTodaysSessionsByMualimId(mualimId: number): ClassSession[] {
  const today = new Date().toISOString().split('T')[0];
  return classSessions.filter(
    (s) => s.mualimId === mualimId && s.sessionDate === today
  );
}

/**
 * Dobavi nadolazeće časove (scheduled)
 */
export function getUpcomingSessions(organizationId?: string): ClassSession[] {
  const today = new Date().toISOString().split('T')[0];
  let sessions = classSessions.filter(
    (s) => s.status === 'scheduled' && s.sessionDate >= today
  );

  if (organizationId) {
    sessions = sessions.filter((s) => s.organization_id === organizationId);
  }

  return sessions.sort((a, b) => a.sessionDate.localeCompare(b.sessionDate));
}

/**
 * Kreiraj novi čas
 */
export interface CreateSessionData {
  razredId: number;
  sessionDate: string;
  organizationId: string;
}

export function createSession(data: CreateSessionData): ClassSession {
  // Pronađi razred da uzmeš mualima i učenike
  const razred = razredi.find((r) => r.id === data.razredId);
  if (!razred) {
    throw new Error(`Razred sa ID ${data.razredId} nije pronađen`);
  }

  // Generiši novi ID
  const newId = `session_${classSessions.length + 1}`;

  const newSession: ClassSession = {
    id: newId,
    organization_id: data.organizationId,
    razredId: data.razredId,
    sessionDate: data.sessionDate,
    status: 'scheduled',
    mualimId: razred.mualimId,
    expectedStudentIds: [...razred.studentIds],
    createdAt: new Date().toISOString(),
  };

  classSessions.push(newSession);
  return newSession;
}

/**
 * Započni čas (promijeni status u 'in_progress')
 */
export function startSession(sessionId: string): ClassSession | null {
  const session = classSessions.find((s) => s.id === sessionId);
  if (!session) return null;

  if (session.status !== 'scheduled') {
    throw new Error('Samo zakazani časovi mogu biti započeti');
  }

  session.status = 'in_progress';
  session.startedAt = new Date().toISOString();

  return session;
}

/**
 * Završi čas (promijeni status u 'completed')
 */
export function completeSession(sessionId: string, notes?: string): ClassSession | null {
  const session = classSessions.find((s) => s.id === sessionId);
  if (!session) return null;

  if (session.status !== 'in_progress') {
    throw new Error('Samo časovi u toku mogu biti završeni');
  }

  session.status = 'completed';
  session.completedAt = new Date().toISOString();
  if (notes) {
    session.notes = notes;
  }

  return session;
}

/**
 * Otkaži čas
 */
export function cancelSession(sessionId: string): ClassSession | null {
  const session = classSessions.find((s) => s.id === sessionId);
  if (!session) return null;

  session.status = 'cancelled';
  return session;
}

/**
 * Obriši čas
 */
export function deleteSession(sessionId: string): boolean {
  const index = classSessions.findIndex((s) => s.id === sessionId);
  if (index === -1) return false;

  classSessions.splice(index, 1);
  return true;
}

/**
 * Dobavi broj očekivanih učenika za čas (minus prijavljeni izostanci)
 */
export function getExpectedAttendanceCount(
  sessionId: string,
  absenceReports: any[]
): number {
  const session = classSessions.find((s) => s.id === sessionId);
  if (!session) return 0;

  const totalStudents = session.expectedStudentIds.length;
  const absenceCount = absenceReports.filter(
    (report) =>
      session.expectedStudentIds.includes(report.studentId) &&
      report.absenceDate === session.sessionDate
  ).length;

  return totalStudents - absenceCount;
}
