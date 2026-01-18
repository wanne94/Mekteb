/**
 * Student by ID API Route
 *
 * GET /api/students/[id] - Get student by ID
 * PUT /api/students/[id] - Update student
 * DELETE /api/students/[id] - Delete student
 *
 * Authentication: Required
 * Authorization:
 *   - GET: Member of organization
 *   - PUT: MODERATOR, or MUALIM for their students
 *   - DELETE: MODERATOR only
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  getStudentById,
  updateStudent,
  deleteStudent,
} from '../../../../lib/db/students';
import { logger } from '../../../../lib/utils/logger';
import {
  withOrgAuth,
  type AuthenticatedRequest,
  type OrganizationAccess,
} from '../../../../lib/middleware/api-auth';

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/students/[id]
 * Query params:
 * - organizationId: string (required)
 */
async function handleGET(
  request: NextRequest,
  auth: AuthenticatedRequest,
  orgAccess: OrganizationAccess,
  context?: RouteContext
): Promise<NextResponse> {
  try {
    if (!context?.params) {
      return NextResponse.json({ error: 'Missing params' }, { status: 400 });
    }

    const { id } = await context.params;

    const student = await getStudentById(id, orgAccess.organizationId);

    if (!student) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }

    // DIJETE can only see themselves
    if (orgAccess.role === 'DIJETE' && student.userId !== auth.userId) {
      return NextResponse.json(
        { error: 'Nemate pristup ovom studentu' },
        { status: 403 }
      );
    }

    // PARENT can only see their children
    if (orgAccess.role === 'PARENT' && student.parent?.userId !== auth.userId) {
      return NextResponse.json(
        { error: 'Nemate pristup ovom studentu' },
        { status: 403 }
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
async function handlePUT(
  request: NextRequest,
  auth: AuthenticatedRequest,
  orgAccess: OrganizationAccess,
  context?: RouteContext
): Promise<NextResponse> {
  try {
    if (!context?.params) {
      return NextResponse.json({ error: 'Missing params' }, { status: 400 });
    }

    const { id } = await context.params;

    // Get student first to check permissions
    const existingStudent = await getStudentById(id, orgAccess.organizationId);

    if (!existingStudent) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }

    // Only MODERATOR or the assigned MUALIM can update
    const canUpdate =
      auth.globalRole === 'SUPER_ADMIN' ||
      orgAccess.role === 'MODERATOR' ||
      (orgAccess.role === 'MUALIM' && existingStudent.mualim?.userId === auth.userId);

    if (!canUpdate) {
      return NextResponse.json(
        { error: 'Nemate dozvolu za ažuriranje ovog studenta' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const student = await updateStudent(id, orgAccess.organizationId, body);

    logger.info(`User ${auth.userId} updated student: ${id}`);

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
 * Authorization: MODERATOR only
 */
async function handleDELETE(
  request: NextRequest,
  auth: AuthenticatedRequest,
  orgAccess: OrganizationAccess,
  context?: RouteContext
): Promise<NextResponse> {
  try {
    if (!context?.params) {
      return NextResponse.json({ error: 'Missing params' }, { status: 400 });
    }

    const { id } = await context.params;

    // Only MODERATOR can delete
    if (orgAccess.role !== 'MODERATOR' && auth.globalRole !== 'SUPER_ADMIN') {
      return NextResponse.json(
        { error: 'Samo moderator može obrisati učenike' },
        { status: 403 }
      );
    }

    await deleteStudent(id, orgAccess.organizationId);

    logger.info(`User ${auth.userId} deleted student: ${id}`);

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

export const GET = withOrgAuth(handleGET);
export const PUT = withOrgAuth(handlePUT);
export const DELETE = withOrgAuth(handleDELETE, { requiredRoles: ['MODERATOR'] });
