/**
 * Parent Database Queries
 */

import { prisma } from '../prisma';
import { createError } from '../utils/errors';
import type { Parent } from '../generated/prisma';

export interface CreateParentInput {
  organizationId: string;
  userId: string;
  membershipId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  profileImage?: string;
}

export interface UpdateParentInput {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  profileImage?: string;
}

/**
 * Dohvati sve roditelje za organizaciju
 */
export async function getParents(organizationId: string): Promise<Parent[]> {
  return prisma.parent.findMany({
    where: { organizationId },
    include: {
      children: true,
    },
    orderBy: { lastName: 'asc' },
  });
}

/**
 * Dohvati roditelja po ID-u
 */
export async function getParentById(
  id: string,
  organizationId: string
): Promise<Parent | null> {
  return prisma.parent.findFirst({
    where: {
      id,
      organizationId,
    },
    include: {
      children: true,
    },
  });
}

/**
 * Dohvati roditelja po userId (iz sesije)
 */
export async function getParentByUserId(
  userId: string,
  organizationId: string
): Promise<Parent | null> {
  return prisma.parent.findFirst({
    where: {
      userId,
      organizationId,
    },
    include: {
      children: {
        include: {
          mualim: true,
        },
      },
    },
  });
}

/**
 * Kreiraj novog roditelja
 */
export async function createParent(data: CreateParentInput): Promise<Parent> {
  return prisma.parent.create({
    data,
  });
}

/**
 * Ažuriraj roditelja
 */
export async function updateParent(
  id: string,
  organizationId: string,
  data: UpdateParentInput
): Promise<Parent> {
  const existing = await getParentById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Roditelj', id);
  }

  return prisma.parent.update({
    where: { id },
    data,
  });
}

/**
 * Obriši roditelja
 */
export async function deleteParent(
  id: string,
  organizationId: string
): Promise<void> {
  const existing = await getParentById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Roditelj', id);
  }

  await prisma.parent.delete({
    where: { id },
  });
}
