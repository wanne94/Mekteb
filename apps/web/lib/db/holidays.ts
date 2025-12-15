/**
 * Holiday (Praznik) Database Queries
 */

import { prisma } from '../prisma';
import { createError } from '../utils/errors';
import type { Holiday } from '../generated/prisma';

export interface CreateHolidayInput {
  organizationId: string;
  name: string;
  startDate: Date;
  endDate: Date;
  description?: string;
  createdBy: string;
}

export interface UpdateHolidayInput {
  name?: string;
  startDate?: Date;
  endDate?: Date;
  description?: string;
}

export interface GetHolidaysFilter {
  organizationId: string;
  startDate?: Date;
  endDate?: Date;
  upcoming?: boolean;
}

/**
 * Dohvati praznike sa filterima
 */
export async function getHolidays(
  filter: GetHolidaysFilter
): Promise<Holiday[]> {
  const where: {
    organizationId: string;
    startDate?: { gte?: Date; lte?: Date };
    endDate?: { gte?: Date; lte?: Date };
  } = {
    organizationId: filter.organizationId,
  };

  // Ako tražimo nadolazeće praznike
  if (filter.upcoming) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    where.endDate = { gte: today };
  }

  // Filter po datumima
  if (filter.startDate) {
    where.startDate = { ...where.startDate, gte: filter.startDate };
  }
  if (filter.endDate) {
    where.endDate = { ...where.endDate, lte: filter.endDate };
  }

  return prisma.holiday.findMany({
    where,
    orderBy: { startDate: 'asc' },
  });
}

/**
 * Dohvati praznik po ID-u
 */
export async function getHolidayById(
  id: string,
  organizationId: string
): Promise<Holiday | null> {
  return prisma.holiday.findFirst({
    where: {
      id,
      organizationId,
    },
  });
}

/**
 * Provjeri da li je određeni datum praznik
 */
export async function isDateHoliday(
  organizationId: string,
  date: Date
): Promise<Holiday | null> {
  const checkDate = new Date(date);
  checkDate.setHours(0, 0, 0, 0);

  return prisma.holiday.findFirst({
    where: {
      organizationId,
      startDate: { lte: checkDate },
      endDate: { gte: checkDate },
    },
  });
}

/**
 * Kreiraj novi praznik
 */
export async function createHoliday(
  data: CreateHolidayInput
): Promise<Holiday> {
  // Provjeri da li se praznik preklapa sa postojećim
  const overlapping = await prisma.holiday.findFirst({
    where: {
      organizationId: data.organizationId,
      OR: [
        {
          // Novi praznik počinje tokom postojećeg
          startDate: { lte: data.startDate },
          endDate: { gte: data.startDate },
        },
        {
          // Novi praznik završava tokom postojećeg
          startDate: { lte: data.endDate },
          endDate: { gte: data.endDate },
        },
        {
          // Novi praznik obuhvata postojeći
          startDate: { gte: data.startDate },
          endDate: { lte: data.endDate },
        },
      ],
    },
  });

  if (overlapping) {
    throw createError.alreadyExists(`Praznik se preklapa sa postojećim praznikom: ${overlapping.name}`);
  }

  return prisma.holiday.create({
    data: {
      organizationId: data.organizationId,
      name: data.name,
      startDate: data.startDate,
      endDate: data.endDate,
      description: data.description,
      createdBy: data.createdBy,
    },
  });
}

/**
 * Ažuriraj praznik
 */
export async function updateHoliday(
  id: string,
  organizationId: string,
  data: UpdateHolidayInput
): Promise<Holiday> {
  const existing = await getHolidayById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Praznik', id);
  }

  // Ako se mijenjaju datumi, provjeri preklapanje
  if (data.startDate || data.endDate) {
    const newStartDate = data.startDate || existing.startDate;
    const newEndDate = data.endDate || existing.endDate;

    const overlapping = await prisma.holiday.findFirst({
      where: {
        organizationId,
        id: { not: id }, // Isključi trenutni praznik
        OR: [
          {
            startDate: { lte: newStartDate },
            endDate: { gte: newStartDate },
          },
          {
            startDate: { lte: newEndDate },
            endDate: { gte: newEndDate },
          },
          {
            startDate: { gte: newStartDate },
            endDate: { lte: newEndDate },
          },
        ],
      },
    });

    if (overlapping) {
      throw createError.alreadyExists(`Praznik se preklapa sa postojećim praznikom: ${overlapping.name}`);
    }
  }

  return prisma.holiday.update({
    where: { id },
    data,
  });
}

/**
 * Obriši praznik
 */
export async function deleteHoliday(
  id: string,
  organizationId: string
): Promise<void> {
  const existing = await getHolidayById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Praznik', id);
  }

  await prisma.holiday.delete({
    where: { id },
  });
}
