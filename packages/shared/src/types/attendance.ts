// Attendance types

export type AttendanceStatus = 'present' | 'absent' | 'excused';

export interface AttendanceRecord {
  id: string;
  sessionId: string;
  studentId: number;
  status: AttendanceStatus;
  markedAt: string;
  markedBy: string;           // user_id
  notes?: string;
}
