/**
 * Student Progress API Route
 *
 * PATCH /api/students/[id]/progress - Update student progress
 */

import { NextRequest, NextResponse } from 'next/server';
import { updateStudentProgress } from '../../../../../lib/db/students';
import { logger } from '../../../../../lib/utils/logger';

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * PATCH /api/students/[id]/progress
 * Query params:
 * - organizationId: string (required)
 * Body: { progress: Record<string, unknown> }
 */
export async function PATCH(
  request: NextRequest,
  context: RouteContext
) {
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

    const body = await request.json();

    if (!body.progress || typeof body.progress !== 'object') {
      return NextResponse.json(
        { error: 'progress field is required and must be an object' },
        { status: 400 }
      );
    }

    const student = await updateStudentProgress(id, organizationId, body.progress);

    logger.info(`Updated progress for student: ${id}`);

    return NextResponse.json(student);
  } catch (error) {
    logger.error('Error updating student progress:', error);

    if (error instanceof Error && error.message?.includes('not found')) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to update progress' },
      { status: 500 }
    );
  }
}
