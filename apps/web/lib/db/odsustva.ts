/**
 * Odsustvo (Absence) Database Queries
 */

import { prisma } from '../prisma';
import { createError } from '../utils/errors';
import type { Odsustvo, OdsustvoStatus } from '../generated/prisma';

export interface CreateOdsustvoInput {
  organizationId: string;
  studentId: string;
  parentId: string;
  datum: Date;
  razlog?: string;
}

export interface GetOdsustvaFilter {
  organizationId: string;
  studentId?: string;
  parentId?: string;
  datum?: Date;
  datumOd?: Date;
  datumDo?: Date;
  status?: OdsustvoStatus;
}

/**
 * Dohvati odsustva sa filterima
 */
export async function getOdsustva(
  filter: GetOdsustvaFilter
): Promise<Odsustvo[]> {
  const where: {
    organizationId: string;
    studentId?: string;
    parentId?: string;
    datum?: Date | { gte?: Date; lte?: Date };
    status?: OdsustvoStatus;
  } = {
    organizationId: filter.organizationId,
  };

  if (filter.studentId) {
    where.studentId = filter.studentId;
  }

  if (filter.parentId) {
    where.parentId = filter.parentId;
  }

  if (filter.datum) {
    where.datum = filter.datum;
  } else if (filter.datumOd || filter.datumDo) {
    where.datum = {};
    if (filter.datumOd) {
      (where.datum as { gte?: Date; lte?: Date }).gte = filter.datumOd;
    }
    if (filter.datumDo) {
      (where.datum as { gte?: Date; lte?: Date }).lte = filter.datumDo;
    }
  }

  if (filter.status) {
    where.status = filter.status;
  }

  return prisma.odsustvo.findMany({
    where,
    include: {
      student: true,
      parent: true,
    },
    orderBy: { datum: 'asc' },
  });
}

/**
 * Dohvati odsustvo po ID-u
 */
export async function getOdsustvoById(
  id: string,
  organizationId: string
): Promise<Odsustvo | null> {
  return prisma.odsustvo.findFirst({
    where: {
      id,
      organizationId,
    },
    include: {
      student: true,
      parent: true,
    },
  });
}

/**
 * Kreiraj novo odsustvo (najavi odsustvo)
 */
export async function createOdsustvo(
  data: CreateOdsustvoInput
): Promise<Odsustvo> {
  // Provjeri da li već postoji odsustvo za tog učenika na taj datum
  const existing = await prisma.odsustvo.findFirst({
    where: {
      studentId: data.studentId,
      datum: data.datum,
    },
  });

  if (existing) {
    throw createError.alreadyExists('Odsustvo za ovaj datum je već najavljeno');
  }

  return prisma.odsustvo.create({
    data: {
      organizationId: data.organizationId,
      studentId: data.studentId,
      parentId: data.parentId,
      datum: data.datum,
      razlog: data.razlog,
      status: 'NAJAVLJENO',
    },
    include: {
      student: true,
      parent: true,
    },
  });
}

/**
 * Ažuriraj status odsustva
 */
export async function updateOdsustvoStatus(
  id: string,
  organizationId: string,
  status: OdsustvoStatus
): Promise<Odsustvo> {
  const existing = await getOdsustvoById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Odsustvo', id);
  }

  return prisma.odsustvo.update({
    where: { id },
    data: { status },
    include: {
      student: true,
      parent: true,
    },
  });
}

/**
 * Obriši odsustvo (otkaži najavu)
 */
export async function deleteOdsustvo(
  id: string,
  organizationId: string
): Promise<void> {
  const existing = await getOdsustvoById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Odsustvo', id);
  }

  await prisma.odsustvo.delete({
    where: { id },
  });
}
