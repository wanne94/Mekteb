/**
 * Lesson Database Queries
 *
 * Nova struktura: Lekcije direktno po stepenima (bez predmeta)
 */

import { prisma } from '../prisma';
import type { Lesson, LessonCompletion } from '../generated/prisma';

export interface CreateLessonCompletionInput {
  studentId: string;
  lessonId: string;
  mualimId: string;
  razredId?: string;
  notes?: string;
}

/**
 * Dohvati sve lekcije
 */
export async function getLessons(): Promise<Lesson[]> {
  return prisma.lesson.findMany({
    orderBy: [{ stepen: 'asc' }, { orderIndex: 'asc' }],
  });
}

/**
 * Dohvati lekcije sa brojem materijala
 */
export async function getLessonsWithMaterialsCount(organizationId?: string) {
  const lessons = await prisma.lesson.findMany({
    orderBy: [{ stepen: 'asc' }, { orderIndex: 'asc' }],
    include: {
      _count: {
        select: {
          learningMaterials: organizationId
            ? { where: { organizationId } }
            : true,
        },
      },
    },
  });

  return lessons.map((lesson) => ({
    ...lesson,
    materialsCount: lesson._count.learningMaterials,
  }));
}

/**
 * Dohvati lekcije po stepenu sa brojem materijala
 */
export async function getLessonsByStepenWithMaterialsCount(
  stepen: number,
  organizationId?: string
) {
  const lessons = await prisma.lesson.findMany({
    where: { stepen },
    orderBy: { orderIndex: 'asc' },
    include: {
      _count: {
        select: {
          learningMaterials: organizationId
            ? { where: { organizationId } }
            : true,
        },
      },
    },
  });

  return lessons.map((lesson) => ({
    ...lesson,
    materialsCount: lesson._count.learningMaterials,
  }));
}

/**
 * Dohvati lekcije po stepenu
 */
export async function getLessonsByStepen(stepen: number): Promise<Lesson[]> {
  return prisma.lesson.findMany({
    where: { stepen },
    orderBy: { orderIndex: 'asc' },
  });
}

/**
 * Dohvati lekciju po ID-u
 */
export async function getLessonById(id: string): Promise<Lesson | null> {
  return prisma.lesson.findUnique({
    where: { id },
    include: {
      learningMaterials: true,
    },
  });
}

/**
 * Dohvati completions za organizaciju
 */
export async function getLessonCompletions(
  organizationId: string
): Promise<LessonCompletion[]> {
  return prisma.lessonCompletion.findMany({
    where: {
      student: {
        organizationId,
      },
    },
    include: {
      student: true,
      lesson: true,
      mualim: true,
      razred: true,
    },
    orderBy: { completedAt: 'desc' },
  });
}

/**
 * Dohvati completions za studenta
 */
export async function getStudentLessonCompletions(
  studentId: string
): Promise<LessonCompletion[]> {
  return prisma.lessonCompletion.findMany({
    where: { studentId },
    include: {
      lesson: true,
      mualim: true,
      razred: true,
    },
    orderBy: { completedAt: 'desc' },
  });
}

/**
 * Dohvati completions za studenta po stepenu
 */
export async function getStudentLessonCompletionsByStepen(
  studentId: string,
  stepen: number
): Promise<LessonCompletion[]> {
  return prisma.lessonCompletion.findMany({
    where: {
      studentId,
      lesson: { stepen },
    },
    include: {
      lesson: true,
      mualim: true,
    },
    orderBy: { completedAt: 'desc' },
  });
}

/**
 * Kreiraj lesson completion (označi lekciju kao završenu)
 */
export async function createLessonCompletion(
  data: CreateLessonCompletionInput
): Promise<LessonCompletion> {
  return prisma.lessonCompletion.create({
    data: {
      studentId: data.studentId,
      lessonId: data.lessonId,
      mualimId: data.mualimId,
      razredId: data.razredId,
      notes: data.notes,
    },
    include: {
      lesson: true,
      student: true,
      mualim: true,
    },
  });
}

/**
 * Obriši lesson completion (poništi završenu lekciju)
 */
export async function deleteLessonCompletion(
  studentId: string,
  lessonId: string
): Promise<LessonCompletion> {
  return prisma.lessonCompletion.delete({
    where: {
      studentId_lessonId: {
        studentId,
        lessonId,
      },
    },
  });
}

/**
 * Provjeri da li je lekcija završena za studenta
 */
export async function isLessonCompleted(
  studentId: string,
  lessonId: string
): Promise<boolean> {
  const completion = await prisma.lessonCompletion.findUnique({
    where: {
      studentId_lessonId: {
        studentId,
        lessonId,
      },
    },
  });
  return !!completion;
}

/**
 * Dohvati statistiku lekcija za razred
 */
export async function getRazredLessonStats(razredId: string) {
  const razred = await prisma.razred.findUnique({
    where: { id: razredId },
    include: {
      razredStudents: {
        include: {
          student: true,
        },
      },
    },
  });

  if (!razred) return null;

  const stepen = razred.stepen;
  const lessons = await getLessonsByStepen(stepen);
  const studentIds = razred.razredStudents.map((rs) => rs.studentId);

  const completions = await prisma.lessonCompletion.findMany({
    where: {
      studentId: { in: studentIds },
      lesson: { stepen },
    },
  });

  return {
    razred,
    totalLessons: lessons.length,
    totalStudents: studentIds.length,
    completions: completions.length,
    lessons,
  };
}
