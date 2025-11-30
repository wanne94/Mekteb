import type { AbsenceReport } from '../types';

// ==================== ABSENCE REPORTS ====================

export const absenceReports: AbsenceReport[] = [
  {
    id: 'absence_1',
    organization_id: 'org_2',
    studentId: 10,
    parentId: 8,
    absenceDate: '2025-11-02',
    reason: 'Dijete je bolesno, ima temperaturu.',
    createdAt: '2025-11-01T18:30:00',
    read: true,
  },
  {
    id: 'absence_2',
    organization_id: 'org_1',
    studentId: 5,
    parentId: 4,
    absenceDate: '2025-11-09',
    reason: 'Porodični put',
    createdAt: '2025-11-02T10:00:00',
    read: false,
  },
  {
    id: 'absence_3',
    organization_id: 'org_1',
    studentId: 2,
    parentId: 2,
    absenceDate: '2025-11-16',
    reason: 'Doktorski pregled',
    createdAt: '2025-11-02T14:20:00',
    read: false,
  },
];
