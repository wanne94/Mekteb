/**
 * Students API Route
 *
 * GET /api/students - Get all students (with filters)
 * POST /api/students - Create new student
 */

import { NextRequest, NextResponse } from 'next/server';
import { getStudents, createStudent, getStudentByUserId } from '../../../lib/db/students';
import { createError } from '../../../lib/utils/errors';
import { logger } from '../../../lib/utils/logger';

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
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const organizationId = searchParams.get('organizationId');
    const userId = searchParams.get('userId');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    // Ako je specificiran userId, vrati samo tog studenta sa svim relacijama
    if (userId) {
      const student = await getStudentByUserId(userId, organizationId);
      return NextResponse.json(student);
    }

    const filter = {
      organizationId,
      stepen: searchParams.get('stepen')
        ? parseInt(searchParams.get('stepen')!)
        : undefined,
      mualimId: searchParams.get('mualimId') || undefined,
      parentId: searchParams.get('parentId') || undefined,
      razredId: searchParams.get('razredId') || undefined,
      search: searchParams.get('search') || undefined,
    };

    const students = await getStudents(filter);

    logger.info(`Fetched ${students.length} students for org: ${organizationId}`);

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
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validacija required polja
    if (!body.organizationId || !body.userId || !body.membershipId) {
      return NextResponse.json(
        { error: 'Missing required fields: organizationId, userId, membershipId' },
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

    const student = await createStudent(body);

    logger.info(`Created new student: ${student.id}`);

    return NextResponse.json(student, { status: 201 });
  } catch (error) {
    logger.error('Error creating student:', error);
    return NextResponse.json(
      { error: 'Failed to create student' },
      { status: 500 }
    );
  }
}
