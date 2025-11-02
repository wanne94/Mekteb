import type { AttendanceRecord } from '../types';

// ==================== ATTENDANCE RECORDS ====================

export const attendanceRecords: AttendanceRecord[] = [
  // Session 1 (completed) - svi prisutni
  {
    id: 'attendance_1',
    sessionId: 'session_1',
    studentId: 1,
    status: 'present',
    markedAt: '2025-10-26T09:05:00',
    markedBy: 'user_1',
  },
  {
    id: 'attendance_2',
    sessionId: 'session_1',
    studentId: 2,
    status: 'present',
    markedAt: '2025-10-26T09:05:00',
    markedBy: 'user_1',
  },
  {
    id: 'attendance_3',
    sessionId: 'session_1',
    studentId: 3,
    status: 'present',
    markedAt: '2025-10-26T09:05:00',
    markedBy: 'user_1',
  },

  // Session 2 (completed) - jedan odsutan
  {
    id: 'attendance_4',
    sessionId: 'session_2',
    studentId: 4,
    status: 'present',
    markedAt: '2025-10-26T13:05:00',
    markedBy: 'user_1',
  },
  {
    id: 'attendance_5',
    sessionId: 'session_2',
    studentId: 5,
    status: 'absent',
    markedAt: '2025-10-26T13:05:00',
    markedBy: 'user_1',
    notes: 'Bolestan',
  },
  {
    id: 'attendance_6',
    sessionId: 'session_2',
    studentId: 6,
    status: 'present',
    markedAt: '2025-10-26T13:05:00',
    markedBy: 'user_1',
  },
  {
    id: 'attendance_7',
    sessionId: 'session_2',
    studentId: 7,
    status: 'present',
    markedAt: '2025-10-26T13:05:00',
    markedBy: 'user_1',
  },

  // Session 3 (in_progress) - prisustvo označeno
  {
    id: 'attendance_8',
    sessionId: 'session_3',
    studentId: 8,
    status: 'present',
    markedAt: '2025-11-02T09:10:00',
    markedBy: 'user_2',
  },
  {
    id: 'attendance_9',
    sessionId: 'session_3',
    studentId: 9,
    status: 'present',
    markedAt: '2025-11-02T09:10:00',
    markedBy: 'user_2',
  },
  {
    id: 'attendance_10',
    sessionId: 'session_3',
    studentId: 10,
    status: 'excused',
    markedAt: '2025-11-02T09:10:00',
    markedBy: 'user_2',
    notes: 'Roditelj prijavio izostanak',
  },
];
