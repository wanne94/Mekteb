/**
 * Lesson Completions API Route
 *
 * GET /api/completions - Get all completions (with filters)
 * POST /api/completions - Create new completion
 * DELETE /api/completions - Delete completion
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  getLessonCompletions,
  getStudentLessonCompletions,
  getStudentLessonCompletionsByStepen,
  createLessonCompletion,
  deleteLessonCompletion,
} from '../../../lib/db/lessons';
import { logger } from '../../../lib/utils/logger';

export const dynamic = 'force-dynamic';

/**
 * GET /api/completions
 * Query params:
 * - organizationId?: string (get all for organization)
 * - studentId?: string (get all for student)
 * - stepen?: number (filter by stepen, requires studentId)
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const organizationId = searchParams.get('organizationId');
    const studentId = searchParams.get('studentId');
    const stepen = searchParams.get('stepen');

    if (!organizationId && !studentId) {
      return NextResponse.json(
        { error: 'Either organizationId or studentId is required' },
        { status: 400 }
      );
    }

    let completions;
    if (studentId && stepen) {
      completions = await getStudentLessonCompletionsByStepen(studentId, parseInt(stepen));
      logger.info(`Fetched ${completions.length} completions for student: ${studentId}, stepen: ${stepen}`);
    } else if (studentId) {
      completions = await getStudentLessonCompletions(studentId);
      logger.info(`Fetched ${completions.length} completions for student: ${studentId}`);
    } else if (organizationId) {
      completions = await getLessonCompletions(organizationId);
      logger.info(`Fetched ${completions.length} completions for org: ${organizationId}`);
    }

    return NextResponse.json(completions);
  } catch (error) {
    logger.error('Error fetching completions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch completions' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/completions
 * Body: { studentId, lessonId, mualimId, razredId?, notes? }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validacija required polja
    if (!body.studentId || !body.lessonId || !body.mualimId) {
      return NextResponse.json(
        {
          error: 'Missing required fields: studentId, lessonId, mualimId',
        },
        { status: 400 }
      );
    }

    const completion = await createLessonCompletion({
      studentId: body.studentId,
      lessonId: body.lessonId,
      mualimId: body.mualimId,
      razredId: body.razredId,
      notes: body.notes,
    });

    logger.info(`Created new lesson completion: ${completion.id}`);

    return NextResponse.json(completion, { status: 201 });
  } catch (error) {
    logger.error('Error creating completion:', error);
    return NextResponse.json(
      { error: 'Failed to create completion' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/completions
 * Body: { studentId, lessonId }
 */
export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.studentId || !body.lessonId) {
      return NextResponse.json(
        { error: 'Missing required fields: studentId, lessonId' },
        { status: 400 }
      );
    }

    const completion = await deleteLessonCompletion(body.studentId, body.lessonId);

    logger.info(`Deleted lesson completion for student: ${body.studentId}, lesson: ${body.lessonId}`);

    return NextResponse.json({ success: true, deleted: completion });
  } catch (error) {
    logger.error('Error deleting completion:', error);
    return NextResponse.json(
      { error: 'Failed to delete completion' },
      { status: 500 }
    );
  }
}
