/**
 * Mualim Database Queries
 */

import { prisma } from '../prisma';
import { createError } from '../utils/errors';
import type { Mualim } from '../generated/prisma';

export interface CreateMualimInput {
  organizationId: string;
  userId: string;
  membershipId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  profileImage?: string;
}

export interface UpdateMualimInput {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  profileImage?: string;
}

/**
 * Dohvati sve mualime za organizaciju
 */
export async function getMualims(organizationId: string): Promise<Mualim[]> {
  return prisma.mualim.findMany({
    where: { organizationId },
    include: {
      students: true,
      razredi: true,
    },
    orderBy: { lastName: 'asc' },
  });
}

/**
 * Dohvati mualima po ID-u
 */
export async function getMualimById(
  id: string,
  organizationId: string
): Promise<Mualim | null> {
  return prisma.mualim.findFirst({
    where: {
      id,
      organizationId,
    },
    include: {
      students: true,
      razredi: true,
    },
  });
}

/**
 * Kreiraj novog mualima
 */
export async function createMualim(data: CreateMualimInput): Promise<Mualim> {
  return prisma.mualim.create({
    data,
  });
}

/**
 * Ažuriraj mualima
 */
export async function updateMualim(
  id: string,
  organizationId: string,
  data: UpdateMualimInput
): Promise<Mualim> {
  const existing = await getMualimById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Mualim', id);
  }

  return prisma.mualim.update({
    where: { id },
    data,
  });
}

/**
 * Obriši mualima
 */
export async function deleteMualim(
  id: string,
  organizationId: string
): Promise<void> {
  const existing = await getMualimById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Mualim', id);
  }

  await prisma.mualim.delete({
    where: { id },
  });
}

/**
 * Dohvati studente mualima
 */
export async function getMualimStudents(
  mualimId: string,
  organizationId: string
) {
  const mualim = await getMualimById(mualimId, organizationId);
  if (!mualim) {
    throw createError.notFound('Mualim', mualimId);
  }

  return prisma.student.findMany({
    where: {
      mualimId,
      organizationId,
    },
    orderBy: [{ stepen: 'asc' }, { lastName: 'asc' }],
  });
}
