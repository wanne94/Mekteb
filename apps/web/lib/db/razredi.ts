/**
 * Razred Database Queries
 */

import { prisma } from '../prisma';
import { createError } from '../utils/errors';
import type { Razred } from '../generated/prisma';

export interface CreateRazredInput {
  organizationId: string;
  naziv: string;
  stepen: number;
  mualimId: string;
}

export interface UpdateRazredInput {
  naziv?: string;
  stepen?: number;
  mualimId?: string;
}

/**
 * Dohvati sve razrede za organizaciju
 */
export async function getRazredi(organizationId: string): Promise<Razred[]> {
  return prisma.razred.findMany({
    where: { organizationId },
    include: {
      mualim: true,
      razredStudents: {
        include: {
          student: true,
        },
      },
    },
    orderBy: [{ stepen: 'asc' }, { naziv: 'asc' }],
  });
}

/**
 * Dohvati razred po ID-u
 */
export async function getRazredById(
  id: string,
  organizationId: string
): Promise<Razred | null> {
  return prisma.razred.findFirst({
    where: {
      id,
      organizationId,
    },
    include: {
      mualim: true,
      razredStudents: {
        include: {
          student: true,
        },
      },
    },
  });
}

/**
 * Kreiraj novi razred
 */
export async function createRazred(data: CreateRazredInput): Promise<Razred> {
  return prisma.razred.create({
    data,
  });
}

/**
 * Ažuriraj razred
 */
export async function updateRazred(
  id: string,
  organizationId: string,
  data: UpdateRazredInput
): Promise<Razred> {
  const existing = await getRazredById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Razred', id);
  }

  return prisma.razred.update({
    where: { id },
    data,
  });
}

/**
 * Obriši razred
 */
export async function deleteRazred(
  id: string,
  organizationId: string
): Promise<void> {
  const existing = await getRazredById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Razred', id);
  }

  await prisma.razred.delete({
    where: { id },
  });
}

/**
 * Dodaj studenta u razred
 */
export async function addStudentToRazred(
  razredId: string,
  studentId: string,
  organizationId: string
): Promise<void> {
  // Provjeri da li razred postoji
  const razred = await getRazredById(razredId, organizationId);
  if (!razred) {
    throw createError.notFound('Razred', razredId);
  }

  // Kreiraj RazredStudent vezu
  await prisma.razredStudent.create({
    data: {
      razredId,
      studentId,
    },
  });
}

/**
 * Ukloni studenta iz razreda
 */
export async function removeStudentFromRazred(
  razredId: string,
  studentId: string,
  organizationId: string
): Promise<void> {
  // Provjeri da li razred postoji
  const razred = await getRazredById(razredId, organizationId);
  if (!razred) {
    throw createError.notFound('Razred', razredId);
  }

  await prisma.razredStudent.delete({
    where: {
      razredId_studentId: {
        razredId,
        studentId,
      },
    },
  });
}
