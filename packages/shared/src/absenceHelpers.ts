import type { AbsenceReport } from './types';
import { absenceReports } from './data/absenceReports';

// ==================== ABSENCE REPORT HELPER FUNCTIONS ====================

/**
 * Dobavi sve prijave izostanaka
 */
export function getAllAbsenceReports(): AbsenceReport[] {
  return absenceReports;
}

/**
 * Dobavi prijavu izostanka po ID-u
 */
export function getAbsenceReportById(id: string): AbsenceReport | undefined {
  return absenceReports.find((r) => r.id === id);
}

/**
 * Dobavi prijave izostanaka za učenika
 */
export function getAbsenceReportsByStudentId(studentId: number): AbsenceReport[] {
  return absenceReports.filter((r) => r.studentId === studentId);
}

/**
 * Dobavi prijave izostanaka od roditelja
 */
export function getAbsenceReportsByParentId(parentId: number): AbsenceReport[] {
  return absenceReports.filter((r) => r.parentId === parentId);
}

/**
 * Dobavi prijave izostanaka za organizaciju
 */
export function getAbsenceReportsByOrganizationId(
  organizationId: string
): AbsenceReport[] {
  return absenceReports.filter((r) => r.organization_id === organizationId);
}

/**
 * Dobavi nepročitane prijave izostanaka za organizaciju
 */
export function getUnreadAbsenceReports(organizationId: string): AbsenceReport[] {
  return absenceReports.filter(
    (r) => r.organization_id === organizationId && !r.read
  );
}

/**
 * Dobavi prijave izostanaka za određeni datum
 */
export function getAbsenceReportsByDate(absenceDate: string): AbsenceReport[] {
  return absenceReports.filter((r) => r.absenceDate === absenceDate);
}

/**
 * Provjeri da li učenik ima prijavljeni izostanak za određeni datum
 */
export function hasAbsenceReport(studentId: number, absenceDate: string): boolean {
  return absenceReports.some(
    (r) => r.studentId === studentId && r.absenceDate === absenceDate
  );
}

/**
 * Kreiraj novu prijavu izostanka
 */
export interface CreateAbsenceReportData {
  organizationId: string;
  studentId: number;
  parentId: number;
  absenceDate: string;
  reason: string;
}

export function createAbsenceReport(
  data: CreateAbsenceReportData
): AbsenceReport {
  // Provjeri da li već postoji prijava za ovog učenika na taj datum
  const existing = absenceReports.find(
    (r) => r.studentId === data.studentId && r.absenceDate === data.absenceDate
  );

  if (existing) {
    throw new Error(
      'Izostanak za ovog učenika na ovaj datum je već prijavljen'
    );
  }

  // Generiši novi ID
  const newId = `absence_${absenceReports.length + 1}`;

  const newReport: AbsenceReport = {
    id: newId,
    organization_id: data.organizationId,
    studentId: data.studentId,
    parentId: data.parentId,
    absenceDate: data.absenceDate,
    reason: data.reason,
    createdAt: new Date().toISOString(),
    read: false,
  };

  absenceReports.push(newReport);
  return newReport;
}

/**
 * Označi prijavu izostanka kao pročitanu
 */
export function markAbsenceReportAsRead(id: string): AbsenceReport | null {
  const report = absenceReports.find((r) => r.id === id);
  if (!report) return null;

  report.read = true;
  return report;
}

/**
 * Označi sve prijave izostanaka kao pročitane
 */
export function markAllAbsenceReportsAsRead(organizationId: string): number {
  let count = 0;
  absenceReports.forEach((report) => {
    if (report.organization_id === organizationId && !report.read) {
      report.read = true;
      count++;
    }
  });
  return count;
}

/**
 * Obriši prijavu izostanka
 */
export function deleteAbsenceReport(id: string): boolean {
  const index = absenceReports.findIndex((r) => r.id === id);
  if (index === -1) return false;

  absenceReports.splice(index, 1);
  return true;
}

/**
 * Dobavi broj prijavljenih izostanaka za učenika u određenom periodu
 */
export function getAbsenceCountInPeriod(
  studentId: number,
  startDate: string,
  endDate: string
): number {
  return absenceReports.filter(
    (r) =>
      r.studentId === studentId &&
      r.absenceDate >= startDate &&
      r.absenceDate <= endDate
  ).length;
}
