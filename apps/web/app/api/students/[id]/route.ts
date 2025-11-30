/**
 * Student by ID API Route
 *
 * GET /api/students/[id] - Get student by ID
 * PUT /api/students/[id] - Update student
 * DELETE /api/students/[id] - Delete student
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  getStudentById,
  updateStudent,
  deleteStudent,
} from '../../../../lib/db/students';
import { createError } from '../../../../lib/utils/errors';
import { logger } from '../../../../lib/utils/logger';

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/students/[id]
 * Query params:
 * - organizationId: string (required)
 */
export async function GET(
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

    const student = await getStudentById(id, organizationId);

    if (!student) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(student);
  } catch (error) {
    logger.error('Error fetching student:', error);
    return NextResponse.json(
      { error: 'Failed to fetch student' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/students/[id]
 * Query params:
 * - organizationId: string (required)
 * Body: UpdateStudentInput
 */
export async function PUT(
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
    const student = await updateStudent(id, organizationId, body);

    logger.info(`Updated student: ${id}`);

    return NextResponse.json(student);
  } catch (error) {
    logger.error('Error updating student:', error);

    if (error instanceof Error && error.message?.includes('not found')) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to update student' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/students/[id]
 * Query params:
 * - organizationId: string (required)
 */
export async function DELETE(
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

    await deleteStudent(id, organizationId);

    logger.info(`Deleted student: ${id}`);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    logger.error('Error deleting student:', error);

    if (error instanceof Error && error.message?.includes('not found')) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to delete student' },
      { status: 500 }
    );
  }
}
