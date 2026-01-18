/**
 * Quiz Database Queries
 *
 * Funkcije za upravljanje kvizovima u bazi podataka
 */

import { prisma } from '../prisma';
import type {
  Quiz,
  QuizQuestion,
  QuizAttempt,
  QuizAnswer,
  QuestionType,
} from '../generated/prisma';

// =============================================================================
// TIPOVI
// =============================================================================

export interface CreateQuizInput {
  organizationId: string;
  mualimId: string;
  razredId: string;
  title: string;
  description?: string;
  timePerQuestion?: number;
  maxAttempts?: number;
  questions: CreateQuestionInput[];
}

export interface CreateQuestionInput {
  questionText: string;
  type: QuestionType;
  options: string[];
  correctAnswer: number;
  points?: number;
  orderIndex: number;
}

export interface UpdateQuizInput {
  title?: string;
  description?: string;
  timePerQuestion?: number;
  maxAttempts?: number;
  isActive?: boolean;
}

export interface QuizWithDetails extends Quiz {
  questions: QuizQuestion[];
  mualim: {
    id: string;
    firstName: string;
    lastName: string;
  };
  razred: {
    id: string;
    naziv: string;
    stepen: number;
  };
  _count: {
    attempts: number;
  };
}

export interface LeaderboardEntry {
  studentId: string;
  studentName: string;
  totalScore: number;
  maxScore: number;
  percentage: number;
  rank: number;
  completedAt: Date;
}

// =============================================================================
// QUIZ CRUD
// =============================================================================

/**
 * Dohvati sve kvizove za organizaciju
 */
export async function getQuizzes(filter: {
  organizationId: string;
  razredId?: string;
  mualimId?: string;
  isActive?: boolean;
}): Promise<QuizWithDetails[]> {
  const { organizationId, razredId, mualimId, isActive } = filter;

  return prisma.quiz.findMany({
    where: {
      organizationId,
      ...(razredId && { razredId }),
      ...(mualimId && { mualimId }),
      ...(isActive !== undefined && { isActive }),
    },
    include: {
      questions: {
        orderBy: { orderIndex: 'asc' },
      },
      mualim: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
      razred: {
        select: {
          id: true,
          naziv: true,
          stepen: true,
        },
      },
      _count: {
        select: { attempts: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  }) as Promise<QuizWithDetails[]>;
}

/**
 * Dohvati kviz po ID-u
 */
export async function getQuizById(
  id: string,
  organizationId: string
): Promise<QuizWithDetails | null> {
  return prisma.quiz.findFirst({
    where: {
      id,
      organizationId,
    },
    include: {
      questions: {
        orderBy: { orderIndex: 'asc' },
      },
      mualim: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
      razred: {
        select: {
          id: true,
          naziv: true,
          stepen: true,
        },
      },
      _count: {
        select: { attempts: true },
      },
    },
  }) as Promise<QuizWithDetails | null>;
}

/**
 * Kreiraj novi kviz sa pitanjima
 */
export async function createQuiz(data: CreateQuizInput): Promise<Quiz> {
  return prisma.quiz.create({
    data: {
      organizationId: data.organizationId,
      mualimId: data.mualimId,
      razredId: data.razredId,
      title: data.title,
      description: data.description,
      timePerQuestion: data.timePerQuestion ?? 30,
      maxAttempts: data.maxAttempts ?? 1,
      questions: {
        create: data.questions.map((q) => ({
          questionText: q.questionText,
          type: q.type,
          options: q.options,
          correctAnswer: q.correctAnswer,
          points: q.points ?? 1,
          orderIndex: q.orderIndex,
        })),
      },
    },
    include: {
      questions: true,
    },
  });
}

/**
 * Ažuriraj kviz
 */
export async function updateQuiz(
  id: string,
  organizationId: string,
  data: UpdateQuizInput
): Promise<Quiz> {
  return prisma.quiz.update({
    where: {
      id,
      organizationId,
    },
    data,
  });
}

/**
 * Obriši kviz
 */
export async function deleteQuiz(
  id: string,
  organizationId: string
): Promise<Quiz> {
  return prisma.quiz.delete({
    where: {
      id,
      organizationId,
    },
  });
}

// =============================================================================
// QUIZ ATTEMPTS
// =============================================================================

/**
 * Dohvati pokušaje za kviz
 */
export async function getQuizAttempts(quizId: string): Promise<QuizAttempt[]> {
  return prisma.quizAttempt.findMany({
    where: { quizId },
    include: {
      student: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
      answers: true,
    },
    orderBy: { startedAt: 'desc' },
  });
}

/**
 * Dohvati pokušaje studenta za određeni kviz
 */
export async function getStudentAttempts(
  studentId: string,
  quizId: string
): Promise<QuizAttempt[]> {
  return prisma.quizAttempt.findMany({
    where: {
      studentId,
      quizId,
    },
    include: {
      answers: {
        include: {
          question: true,
        },
      },
    },
    orderBy: { startedAt: 'desc' },
  });
}

/**
 * Dohvati broj pokušaja studenta za kviz
 */
export async function getStudentAttemptCount(
  studentId: string,
  quizId: string
): Promise<number> {
  return prisma.quizAttempt.count({
    where: {
      studentId,
      quizId,
    },
  });
}

/**
 * Kreiraj novi pokušaj
 */
export async function createAttempt(
  quizId: string,
  studentId: string
): Promise<QuizAttempt> {
  // Dohvati kviz za maxScore kalkulaciju
  const quiz = await prisma.quiz.findUnique({
    where: { id: quizId },
    include: {
      questions: true,
    },
  });

  if (!quiz) {
    throw new Error('Quiz not found');
  }

  const maxScore = quiz.questions.reduce((sum, q) => sum + q.points, 0);

  return prisma.quizAttempt.create({
    data: {
      quizId,
      studentId,
      maxScore,
    },
    include: {
      quiz: {
        include: {
          questions: {
            orderBy: { orderIndex: 'asc' },
          },
        },
      },
    },
  });
}

/**
 * Dohvati pokušaj po ID-u
 */
export async function getAttemptById(
  attemptId: string
): Promise<QuizAttempt | null> {
  return prisma.quizAttempt.findUnique({
    where: { id: attemptId },
    include: {
      quiz: {
        include: {
          questions: {
            orderBy: { orderIndex: 'asc' },
          },
        },
      },
      answers: {
        include: {
          question: true,
        },
      },
      student: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
    },
  });
}

/**
 * Pošalji odgovor na pitanje
 */
export async function submitAnswer(
  attemptId: string,
  questionId: string,
  selectedAnswer: number
): Promise<QuizAnswer> {
  // Dohvati pitanje za provjeru tačnosti
  const question = await prisma.quizQuestion.findUnique({
    where: { id: questionId },
  });

  if (!question) {
    throw new Error('Question not found');
  }

  const isCorrect = question.correctAnswer === selectedAnswer;
  const pointsEarned = isCorrect ? question.points : 0;

  // Kreiraj ili ažuriraj odgovor
  const answer = await prisma.quizAnswer.upsert({
    where: {
      attemptId_questionId: {
        attemptId,
        questionId,
      },
    },
    create: {
      attemptId,
      questionId,
      selectedAnswer,
      isCorrect,
      pointsEarned,
    },
    update: {
      selectedAnswer,
      isCorrect,
      pointsEarned,
      answeredAt: new Date(),
    },
    include: {
      question: true,
    },
  });

  // Ažuriraj totalScore u attempt-u
  const allAnswers = await prisma.quizAnswer.findMany({
    where: { attemptId },
  });

  const totalScore = allAnswers.reduce((sum, a) => sum + a.pointsEarned, 0);

  await prisma.quizAttempt.update({
    where: { id: attemptId },
    data: { totalScore },
  });

  return answer;
}

/**
 * Završi pokušaj
 */
export async function completeAttempt(attemptId: string): Promise<QuizAttempt> {
  return prisma.quizAttempt.update({
    where: { id: attemptId },
    data: {
      status: 'COMPLETED',
      completedAt: new Date(),
    },
    include: {
      quiz: true,
      answers: {
        include: {
          question: true,
        },
      },
      student: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
    },
  });
}

// =============================================================================
// LEADERBOARD
// =============================================================================

/**
 * Dohvati rang listu za kviz
 */
export async function getQuizLeaderboard(
  quizId: string
): Promise<LeaderboardEntry[]> {
  const attempts = await prisma.quizAttempt.findMany({
    where: {
      quizId,
      status: 'COMPLETED',
    },
    include: {
      student: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
    },
    orderBy: [{ totalScore: 'desc' }, { completedAt: 'asc' }],
  });

  // Grupiši po studentu i uzmi najbolji rezultat
  const bestAttempts = new Map<string, (typeof attempts)[0]>();

  for (const attempt of attempts) {
    const existing = bestAttempts.get(attempt.studentId);
    if (!existing || attempt.totalScore > existing.totalScore) {
      bestAttempts.set(attempt.studentId, attempt);
    }
  }

  // Sortiraj i dodaj rang
  const sorted = Array.from(bestAttempts.values()).sort((a, b) => {
    if (b.totalScore !== a.totalScore) {
      return b.totalScore - a.totalScore;
    }
    return (
      new Date(a.completedAt!).getTime() - new Date(b.completedAt!).getTime()
    );
  });

  return sorted.map((attempt, index) => ({
    studentId: attempt.studentId,
    studentName: `${attempt.student.firstName} ${attempt.student.lastName}`,
    totalScore: attempt.totalScore,
    maxScore: attempt.maxScore,
    percentage: Math.round((attempt.totalScore / attempt.maxScore) * 100),
    rank: index + 1,
    completedAt: attempt.completedAt!,
  }));
}

/**
 * Dohvati dostupne kvizove za studenta
 */
export async function getAvailableQuizzesForStudent(
  studentId: string,
  organizationId: string
): Promise<QuizWithDetails[]> {
  console.log('[getAvailableQuizzesForStudent] Called with:', { studentId, organizationId });

  // Dohvati razrede u kojima je student
  const studentRazredi = await prisma.razredStudent.findMany({
    where: { studentId },
    select: { razredId: true },
  });

  const razredIds = studentRazredi.map((rs) => rs.razredId);

  console.log('[getAvailableQuizzesForStudent] Student razredi:', {
    razredCount: studentRazredi.length,
    razredIds
  });

  if (razredIds.length === 0) {
    console.log('[getAvailableQuizzesForStudent] ❌ Student has NO razredi - returning empty array');
    return [];
  }

  // Dohvati aktivne kvizove za te razrede
  const quizzes = await prisma.quiz.findMany({
    where: {
      organizationId,
      razredId: { in: razredIds },
      isActive: true,
    },
    include: {
      questions: {
        orderBy: { orderIndex: 'asc' },
      },
      mualim: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
      razred: {
        select: {
          id: true,
          naziv: true,
          stepen: true,
        },
      },
      _count: {
        select: { attempts: true },
      },
      attempts: {
        where: { studentId },
        select: {
          id: true,
          status: true,
          totalScore: true,
          maxScore: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  console.log('[getAvailableQuizzesForStudent] Quizzes found:', {
    quizzesCount: quizzes.length,
    quizTitles: quizzes.map(q => q.title),
    quizIds: quizzes.map(q => q.id),
    quizActive: quizzes.map(q => ({ id: q.id, isActive: q.isActive }))
  });

  return quizzes as unknown as QuizWithDetails[];
}
