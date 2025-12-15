/**
 * Single Quiz API Route
 *
 * GET /api/quizzes/[id] - Get quiz by ID
 * PUT /api/quizzes/[id] - Update quiz
 * DELETE /api/quizzes/[id] - Delete quiz
 */

import { NextRequest, NextResponse } from 'next/server';
import { getQuizById, updateQuiz, deleteQuiz } from '../../../../lib/db/quizzes';
import { logger } from '../../../../lib/utils/logger';

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/quizzes/[id]
 */
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const { searchParams } = request.nextUrl;
    const organizationId = searchParams.get('organizationId');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    const quiz = await getQuizById(id, organizationId);

    if (!quiz) {
      return NextResponse.json({ error: 'Quiz not found' }, { status: 404 });
    }

    return NextResponse.json(quiz);
  } catch (error) {
    logger.error('Error fetching quiz:', error);
    return NextResponse.json(
      { error: 'Failed to fetch quiz' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/quizzes/[id]
 */
export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    if (!body.organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    const quiz = await updateQuiz(id, body.organizationId, {
      title: body.title,
      description: body.description,
      timePerQuestion: body.timePerQuestion,
      maxAttempts: body.maxAttempts,
      isActive: body.isActive,
    });

    logger.info(`Updated quiz: ${id}`);
    return NextResponse.json(quiz);
  } catch (error) {
    logger.error('Error updating quiz:', error);
    return NextResponse.json(
      { error: 'Failed to update quiz' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/quizzes/[id]
 */
export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const { searchParams } = request.nextUrl;
    const organizationId = searchParams.get('organizationId');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    await deleteQuiz(id, organizationId);

    logger.info(`Deleted quiz: ${id}`);
    return NextResponse.json({ success: true });
  } catch (error) {
    logger.error('Error deleting quiz:', error);
    return NextResponse.json(
      { error: 'Failed to delete quiz' },
      { status: 500 }
    );
  }
}
