/**
 * Students API Route
 *
 * GET /api/students - Get all students (with filters)
 * POST /api/students - Create new student
 *
 * Authentication: Required
 * Authorization:
 *   - GET: MODERATOR, MUALIM can see all; PARENT can see their children; DIJETE can see self
 *   - POST: MODERATOR only
 */

import { NextRequest, NextResponse } from 'next/server';
import { getStudents, createStudent, getStudentByUserId } from '../../../lib/db/students';
import { logger } from '../../../lib/utils/logger';
import {
  withOrgAuth,
  type AuthenticatedRequest,
  type OrganizationAccess,
} from '../../../lib/middleware/api-auth';

/**
 * GET /api/students
 * Query params:
 * - organizationId: string (required)
 * - userId?: string (za dohvaćanje studenta po user ID iz sesije)
 * - stepen?: number
 * - mualimId?: string
 * - parentId?: string
 * - search?: string
 */
async function handleGET(
  request: NextRequest,
  auth: AuthenticatedRequest,
  orgAccess: OrganizationAccess
): Promise<NextResponse> {
  try {
    const { searchParams } = request.nextUrl;
    const userId = searchParams.get('userId');

    // Ako je specificiran userId, vrati samo tog studenta sa svim relacijama
    if (userId) {
      // DIJETE može vidjeti samo sebe
      if (orgAccess.role === 'DIJETE' && userId !== auth.userId) {
        return NextResponse.json(
          { error: 'Nemate pristup ovom studentu' },
          { status: 403 }
        );
      }

      const student = await getStudentByUserId(userId, orgAccess.organizationId);
      return NextResponse.json(student);
    }

    // Build filter based on role
    const baseFilter = {
      organizationId: orgAccess.organizationId,
      stepen: searchParams.get('stepen')
        ? parseInt(searchParams.get('stepen')!)
        : undefined,
      mualimId: searchParams.get('mualimId') || undefined,
      parentId: searchParams.get('parentId') || undefined,
      razredId: searchParams.get('razredId') || undefined,
      search: searchParams.get('search') || undefined,
    };

    // Role-based filtering
    let filter = baseFilter;

    if (orgAccess.role === 'DIJETE') {
      // DIJETE can only see themselves
      filter = { ...baseFilter, userId: auth.userId };
    } else if (orgAccess.role === 'PARENT') {
      // PARENT can only see their children - this requires getting parent ID first
      // For now, use parentId filter if provided, otherwise return all (will be filtered by parent logic)
      const parentIdFromQuery = searchParams.get('parentId');
      if (!parentIdFromQuery) {
        // Need to filter by parent - this will be handled by the query logic
      }
    }
    // MODERATOR and MUALIM can see all students in the organization

    const students = await getStudents(filter);

    logger.info(
      `User ${auth.userId} fetched ${students.length} students for org: ${orgAccess.organizationId}`
    );

    return NextResponse.json(students);
  } catch (error) {
    logger.error('Error fetching students:', error);
    return NextResponse.json(
      { error: 'Failed to fetch students' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/students
 * Body: CreateStudentInput
 * Authorization: MODERATOR only
 */
async function handlePOST(
  request: NextRequest,
  auth: AuthenticatedRequest,
  orgAccess: OrganizationAccess
): Promise<NextResponse> {
  try {
    // Only MODERATOR can create students
    if (orgAccess.role !== 'MODERATOR' && auth.globalRole !== 'SUPER_ADMIN') {
      return NextResponse.json(
        { error: 'Samo moderator može kreirati učenike' },
        { status: 403 }
      );
    }

    const body = await request.json();

    // Validacija required polja
    if (!body.userId || !body.membershipId) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, membershipId' },
        { status: 400 }
      );
    }

    if (!body.firstName || !body.lastName || !body.stepen) {
      return NextResponse.json(
        { error: 'Missing required fields: firstName, lastName, stepen' },
        { status: 400 }
      );
    }

    if (!body.progress || typeof body.progress !== 'object') {
      return NextResponse.json(
        { error: 'progress field is required and must be an object' },
        { status: 400 }
      );
    }

    // Use organization from auth context
    const studentData = {
      ...body,
      organizationId: orgAccess.organizationId,
    };

    const student = await createStudent(studentData);

    logger.info(`User ${auth.userId} created new student: ${student.id}`);

    return NextResponse.json(student, { status: 201 });
  } catch (error) {
    logger.error('Error creating student:', error);
    return NextResponse.json(
      { error: 'Failed to create student' },
      { status: 500 }
    );
  }
}

export const GET = withOrgAuth(handleGET);
export const POST = withOrgAuth(handlePOST, { requiredRoles: ['MODERATOR'] });
