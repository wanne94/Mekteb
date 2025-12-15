/**
 * Quizzes API Route
 *
 * GET /api/quizzes - Get all quizzes (with filters)
 * POST /api/quizzes - Create new quiz
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  getQuizzes,
  createQuiz,
  getAvailableQuizzesForStudent,
} from '../../../lib/db/quizzes';
import { logger } from '../../../lib/utils/logger';
import type { QuestionType } from '../../../lib/generated/prisma';

/**
 * GET /api/quizzes
 * Query params:
 * - organizationId: string (required)
 * - razredId?: string
 * - mualimId?: string
 * - studentId?: string (for student view - available quizzes)
 * - isActive?: boolean
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const organizationId = searchParams.get('organizationId');
    const razredId = searchParams.get('razredId');
    const mualimId = searchParams.get('mualimId');
    const studentId = searchParams.get('studentId');
    const isActive = searchParams.get('isActive');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    let quizzes;

    if (studentId) {
      // Student view - dostupni kvizovi
      quizzes = await getAvailableQuizzesForStudent(studentId, organizationId);
    } else {
      // Mualim/Moderator view
      quizzes = await getQuizzes({
        organizationId,
        ...(razredId && { razredId }),
        ...(mualimId && { mualimId }),
        ...(isActive !== null && { isActive: isActive === 'true' }),
      });
    }

    logger.info(`Fetched ${quizzes.length} quizzes for org: ${organizationId}`);
    return NextResponse.json(quizzes);
  } catch (error) {
    logger.error('Error fetching quizzes:', error);
    return NextResponse.json(
      { error: 'Failed to fetch quizzes' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/quizzes
 * Body: CreateQuizInput
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validacija required polja
    if (
      !body.organizationId ||
      !body.mualimId ||
      !body.razredId ||
      !body.title
    ) {
      return NextResponse.json(
        {
          error:
            'Missing required fields: organizationId, mualimId, razredId, title',
        },
        { status: 400 }
      );
    }

    if (!body.questions || body.questions.length === 0) {
      return NextResponse.json(
        { error: 'Quiz must have at least one question' },
        { status: 400 }
      );
    }

    // Validiraj pitanja
    for (let i = 0; i < body.questions.length; i++) {
      const q = body.questions[i];
      if (!q.questionText || !q.options || q.correctAnswer === undefined) {
        return NextResponse.json(
          {
            error: `Question ${i + 1} is invalid: missing questionText, options, or correctAnswer`,
          },
          { status: 400 }
        );
      }
    }

    const quiz = await createQuiz({
      organizationId: body.organizationId,
      mualimId: body.mualimId,
      razredId: body.razredId,
      title: body.title,
      description: body.description,
      timePerQuestion: body.timePerQuestion,
      maxAttempts: body.maxAttempts,
      questions: body.questions.map(
        (
          q: {
            questionText: string;
            type?: QuestionType;
            options: string[];
            correctAnswer: number;
            points?: number;
          },
          index: number
        ) => ({
          questionText: q.questionText,
          type: q.type || 'MULTIPLE_CHOICE',
          options: q.options,
          correctAnswer: q.correctAnswer,
          points: q.points || 1,
          orderIndex: index,
        })
      ),
    });

    logger.info(`Created new quiz: ${quiz.id}`);
    return NextResponse.json(quiz, { status: 201 });
  } catch (error) {
    logger.error('Error creating quiz:', error);
    return NextResponse.json(
      { error: 'Failed to create quiz' },
      { status: 500 }
    );
  }
}
