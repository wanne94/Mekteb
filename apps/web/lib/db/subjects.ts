/**
 * Subject Database Queries
 */

import { prisma } from '../prisma';
import { createError } from '../utils/errors';
import type { Subject, SubjectCompletion, Grade } from '../generated/prisma';

export interface CreateSubjectInput {
  name: string;
  icon?: string;
  description?: string;
}

export interface CreateSubjectCompletionInput {
  studentId: string;
  subjectId: string;
  stepen: number;
  completedAt: Date;
  mualimId: string;
  grade: Grade;
  finalScore: number;
  certificateIssued?: boolean;
  notes?: string;
  classId: string;
  oblastNaziv: string;
}

/**
 * Dohvati sve predmete (globalni)
 */
export async function getSubjects(): Promise<Subject[]> {
  return prisma.subject.findMany({
    include: {
      lessons: {
        orderBy: { orderIndex: 'asc' },
      },
    },
    orderBy: { name: 'asc' },
  });
}

/**
 * Dohvati predmet po ID-u
 */
export async function getSubjectById(id: string): Promise<Subject | null> {
  return prisma.subject.findUnique({
    where: { id },
    include: {
      lessons: {
        orderBy: { orderIndex: 'asc' },
      },
    },
  });
}

/**
 * Kreiraj novi predmet
 */
export async function createSubject(data: CreateSubjectInput): Promise<Subject> {
  return prisma.subject.create({
    data,
  });
}

/**
 * Dohvati completions za organizaciju
 */
export async function getSubjectCompletions(
  organizationId: string
): Promise<SubjectCompletion[]> {
  return prisma.subjectCompletion.findMany({
    where: {
      student: {
        organizationId,
      },
    },
    include: {
      student: true,
      subject: true,
      mualim: true,
      razred: true,
    },
    orderBy: { completedAt: 'desc' },
  });
}

/**
 * Dohvati completions za studenta
 */
export async function getStudentCompletions(
  studentId: string
): Promise<SubjectCompletion[]> {
  return prisma.subjectCompletion.findMany({
    where: { studentId },
    include: {
      subject: true,
      mualim: true,
      razred: true,
    },
    orderBy: { completedAt: 'desc' },
  });
}

/**
 * Kreiraj subject completion
 */
export async function createSubjectCompletion(
  data: CreateSubjectCompletionInput
): Promise<SubjectCompletion> {
  return prisma.subjectCompletion.create({
    data,
  });
}
