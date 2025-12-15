/**
 * Student Database Queries
 */

import { prisma } from '../prisma';
import { createError } from '../utils/errors';
import type { Student, Prisma } from '../generated/prisma';

export interface CreateStudentInput {
  organizationId: string;
  userId: string;
  membershipId: string;
  firstName: string;
  lastName: string;
  parentName?: string;
  dateOfBirth?: Date;
  city?: string;
  phone?: string;
  profileImage?: string;
  stepen: number;
  mualimId?: string;
  parentId?: string;
  progress: Record<string, unknown>;
  badges?: unknown[];
  notes?: string;
}

export interface UpdateStudentInput {
  firstName?: string;
  lastName?: string;
  parentName?: string;
  dateOfBirth?: Date;
  city?: string;
  phone?: string;
  profileImage?: string;
  stepen?: number;
  mualimId?: string;
  parentId?: string | null;
  progress?: Record<string, unknown>;
  badges?: unknown[];
  notes?: string;
}

export interface GetStudentsFilter {
  organizationId: string;
  stepen?: number;
  mualimId?: string;
  parentId?: string;
  razredId?: string;
  search?: string;
}

/**
 * Dohvati studente sa filterima
 */
export async function getStudents(
  filter: GetStudentsFilter
): Promise<Student[]> {
  const where: Prisma.StudentWhereInput = {
    organizationId: filter.organizationId,
  };

  if (filter.stepen !== undefined) {
    where.stepen = filter.stepen;
  }

  if (filter.mualimId) {
    where.mualimId = filter.mualimId;
  }

  if (filter.parentId) {
    where.parentId = filter.parentId;
  }

  if (filter.razredId) {
    where.razredStudents = {
      some: {
        razredId: filter.razredId,
      },
    };
  }

  if (filter.search) {
    where.OR = [
      { firstName: { contains: filter.search, mode: 'insensitive' } },
      { lastName: { contains: filter.search, mode: 'insensitive' } },
    ];
  }

  return prisma.student.findMany({
    where,
    include: {
      mualim: true,
      parent: true,
    },
    orderBy: [{ stepen: 'asc' }, { lastName: 'asc' }],
  });
}

/**
 * Dohvati studenta po ID-u
 */
export async function getStudentById(
  id: string,
  organizationId: string
): Promise<Student | null> {
  return prisma.student.findFirst({
    where: {
      id,
      organizationId,
    },
    include: {
      mualim: true,
      parent: true,
      razredStudents: {
        include: {
          razred: true,
        },
      },
      lessonCompletions: {
        include: {
          lesson: true,
          mualim: true,
        },
      },
    },
  });
}

/**
 * Kreiraj novog studenta
 */
export async function createStudent(
  data: CreateStudentInput
): Promise<Student> {
  return prisma.student.create({
    data: {
      organizationId: data.organizationId,
      userId: data.userId,
      membershipId: data.membershipId,
      firstName: data.firstName,
      lastName: data.lastName,
      parentName: data.parentName,
      dateOfBirth: data.dateOfBirth,
      city: data.city,
      phone: data.phone,
      profileImage: data.profileImage,
      stepen: data.stepen,
      mualimId: data.mualimId,
      parentId: data.parentId,
      progress: data.progress as Prisma.InputJsonValue,
      badges: (data.badges || []) as Prisma.InputJsonValue,
      notes: data.notes,
    },
  });
}

/**
 * Ažuriraj studenta
 */
export async function updateStudent(
  id: string,
  organizationId: string,
  data: UpdateStudentInput
): Promise<Student> {
  const existing = await getStudentById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Student', id);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const updateData: any = { ...data };
  if (data.progress) {
    updateData.progress = data.progress as Prisma.InputJsonValue;
  }
  if (data.badges) {
    updateData.badges = data.badges as Prisma.InputJsonValue;
  }

  return prisma.student.update({
    where: { id },
    data: updateData,
  });
}

/**
 * Obriši studenta
 */
export async function deleteStudent(
  id: string,
  organizationId: string
): Promise<void> {
  const existing = await getStudentById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Student', id);
  }

  await prisma.student.delete({
    where: { id },
  });
}

/**
 * Ažuriraj progress studenta
 */
export async function updateStudentProgress(
  id: string,
  organizationId: string,
  progress: Record<string, unknown>
): Promise<Student> {
  const existing = await getStudentById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Student', id);
  }

  return prisma.student.update({
    where: { id },
    data: { progress: progress as Prisma.InputJsonValue },
  });
}

/**
 * Dohvati studenta po userId (iz sesije)
 */
export async function getStudentByUserId(
  userId: string,
  organizationId: string
): Promise<Student | null> {
  return prisma.student.findFirst({
    where: {
      userId,
      organizationId,
    },
    include: {
      mualim: true,
      parent: true,
      razredStudents: {
        include: {
          razred: {
            include: {
              mualim: true,
              razredStudents: {
                include: {
                  student: true,
                },
              },
            },
          },
        },
      },
      lessonCompletions: {
        include: {
          lesson: true,
          mualim: true,
        },
      },
    },
  });
}

/**
 * Dohvati statistiku za organizaciju
 */
export async function getOrganizationStudentStats(organizationId: string) {
  const total = await prisma.student.count({
    where: { organizationId },
  });

  const byStepen = await prisma.student.groupBy({
    by: ['stepen'],
    where: { organizationId },
    _count: true,
  });

  return {
    total,
    byStepen: byStepen.map((item) => ({
      stepen: item.stepen,
      count: item._count,
    })),
  };
}
