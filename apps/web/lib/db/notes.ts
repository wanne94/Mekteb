/**
 * Student Note Database Queries
 */

import { prisma } from '../prisma';
import { createError } from '../utils/errors';
import type { StudentNote, NoteCategory } from '../generated/prisma';

export interface CreateStudentNoteInput {
  organizationId: string;
  studentId: string;
  mualimId: string;
  category: NoteCategory;
  content: string;
  isPrivate?: boolean;
}

export interface GetStudentNotesFilter {
  organizationId: string;
  studentId?: string;
  mualimId?: string;
  category?: NoteCategory;
  isPrivate?: boolean;
}

/**
 * Dohvati napomene sa filterima
 */
export async function getStudentNotes(
  filter: GetStudentNotesFilter
): Promise<StudentNote[]> {
  const where: {
    organizationId: string;
    studentId?: string;
    mualimId?: string;
    category?: NoteCategory;
    isPrivate?: boolean;
  } = {
    organizationId: filter.organizationId,
  };

  if (filter.studentId) {
    where.studentId = filter.studentId;
  }

  if (filter.mualimId) {
    where.mualimId = filter.mualimId;
  }

  if (filter.category) {
    where.category = filter.category;
  }

  if (filter.isPrivate !== undefined) {
    where.isPrivate = filter.isPrivate;
  }

  return prisma.studentNote.findMany({
    where,
    include: {
      student: true,
      mualim: true,
    },
    orderBy: { createdAt: 'desc' },
  });
}

/**
 * Dohvati napomenu po ID-u
 */
export async function getStudentNoteById(
  id: string,
  organizationId: string
): Promise<StudentNote | null> {
  return prisma.studentNote.findFirst({
    where: {
      id,
      organizationId,
    },
    include: {
      student: true,
      mualim: true,
    },
  });
}

/**
 * Kreiraj novu napomenu
 */
export async function createStudentNote(
  data: CreateStudentNoteInput
): Promise<StudentNote> {
  return prisma.studentNote.create({
    data: {
      organizationId: data.organizationId,
      studentId: data.studentId,
      mualimId: data.mualimId,
      category: data.category,
      content: data.content,
      isPrivate: data.isPrivate || false,
      read: false,
    },
  });
}

/**
 * Označi napomenu kao pročitanu
 */
export async function markStudentNoteAsRead(
  id: string,
  organizationId: string
): Promise<StudentNote> {
  const existing = await getStudentNoteById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Napomena', id);
  }

  return prisma.studentNote.update({
    where: { id },
    data: { read: true },
  });
}

/**
 * Obriši napomenu
 */
export async function deleteStudentNote(
  id: string,
  organizationId: string
): Promise<void> {
  const existing = await getStudentNoteById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Napomena', id);
  }

  await prisma.studentNote.delete({
    where: { id },
  });
}
