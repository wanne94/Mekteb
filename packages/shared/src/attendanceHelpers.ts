import type { AttendanceRecord, AttendanceStatus } from './types';
import { attendanceRecords } from './data/attendanceRecords';

// ==================== ATTENDANCE HELPER FUNCTIONS ====================

/**
 * Dobavi sve attendance records
 */
export function getAllAttendanceRecords(): AttendanceRecord[] {
  return attendanceRecords;
}

/**
 * Dobavi attendance za određeni čas
 */
export function getAttendanceBySessionId(sessionId: string): AttendanceRecord[] {
  return attendanceRecords.filter((a) => a.sessionId === sessionId);
}

/**
 * Dobavi attendance za određenog učenika
 */
export function getAttendanceByStudentId(studentId: number): AttendanceRecord[] {
  return attendanceRecords.filter((a) => a.studentId === studentId);
}

/**
 * Dobavi attendance record za učenika na određenom času
 */
export function getAttendanceRecord(
  sessionId: string,
  studentId: number
): AttendanceRecord | undefined {
  return attendanceRecords.find(
    (a) => a.sessionId === sessionId && a.studentId === studentId
  );
}

/**
 * Označi prisustvo za učenika
 */
export interface MarkAttendanceData {
  sessionId: string;
  studentId: number;
  status: AttendanceStatus;
  markedBy: string; // user_id
  notes?: string;
}

export function markAttendance(data: MarkAttendanceData): AttendanceRecord {
  // Provjeri da li već postoji attendance za ovog učenika na ovom času
  const existing = attendanceRecords.find(
    (a) => a.sessionId === data.sessionId && a.studentId === data.studentId
  );

  if (existing) {
    // Ažuriraj postojeći
    existing.status = data.status;
    existing.markedAt = new Date().toISOString();
    existing.markedBy = data.markedBy;
    if (data.notes !== undefined) {
      existing.notes = data.notes;
    }
    return existing;
  } else {
    // Kreiraj novi
    const newId = `attendance_${attendanceRecords.length + 1}`;
    const newRecord: AttendanceRecord = {
      id: newId,
      sessionId: data.sessionId,
      studentId: data.studentId,
      status: data.status,
      markedAt: new Date().toISOString(),
      markedBy: data.markedBy,
      notes: data.notes,
    };
    attendanceRecords.push(newRecord);
    return newRecord;
  }
}

/**
 * Batch marking attendance - označi prisustvo za više učenika odjednom
 */
export function markBatchAttendance(
  records: MarkAttendanceData[]
): AttendanceRecord[] {
  return records.map((record) => markAttendance(record));
}

/**
 * Dobavi statistiku prisustva za čas
 */
export interface AttendanceStats {
  total: number;
  present: number;
  absent: number;
  excused: number;
}

export function getAttendanceStats(sessionId: string): AttendanceStats {
  const records = getAttendanceBySessionId(sessionId);

  return {
    total: records.length,
    present: records.filter((r) => r.status === 'present').length,
    absent: records.filter((r) => r.status === 'absent').length,
    excused: records.filter((r) => r.status === 'excused').length,
  };
}

/**
 * Dobavi procenat prisustva za učenika
 */
export function getStudentAttendanceRate(studentId: number): number {
  const records = getAttendanceByStudentId(studentId);
  if (records.length === 0) return 0;

  const presentCount = records.filter((r) => r.status === 'present').length;
  return (presentCount / records.length) * 100;
}
