/**
 * Razred Students API Route
 *
 * POST /api/razredi/[id]/students - Add students to class
 * DELETE /api/razredi/[id]/students - Remove student from class
 */

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma';
import { logger } from '../../../../../lib/utils/logger';

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * POST /api/razredi/[id]/students
 * Body: { studentIds: string[] }
 * Query params: organizationId (required)
 */
export async function POST(request: NextRequest, context: RouteContext) {
  try {
    const { id: razredId } = await context.params;
    const { searchParams } = request.nextUrl;
    const organizationId = searchParams.get('organizationId');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { studentIds } = body;

    if (!studentIds || !Array.isArray(studentIds) || studentIds.length === 0) {
      return NextResponse.json(
        { error: 'studentIds array is required' },
        { status: 400 }
      );
    }

    // Provjeri da li razred postoji i pripada organizaciji
    const razred = await prisma.razred.findFirst({
      where: {
        id: razredId,
        organizationId,
      },
    });

    if (!razred) {
      return NextResponse.json(
        { error: 'Razred not found' },
        { status: 404 }
      );
    }

    // Provjeri da li svi studenti postoje i pripadaju organizaciji
    const students = await prisma.student.findMany({
      where: {
        id: { in: studentIds },
        organizationId,
      },
    });

    if (students.length !== studentIds.length) {
      return NextResponse.json(
        { error: 'Some students not found or do not belong to this organization' },
        { status: 400 }
      );
    }

    // Dodaj studente u razred (preskoči ako već postoji veza)
    const results = await Promise.all(
      studentIds.map(async (studentId: string) => {
        try {
          return await prisma.razredStudent.create({
            data: {
              razredId,
              studentId,
            },
          });
        } catch (error) {
          // Ako već postoji veza, preskoči
          logger.warn(`Student ${studentId} already in razred ${razredId}`);
          return null;
        }
      })
    );

    const addedCount = results.filter(Boolean).length;

    logger.info(`Added ${addedCount} students to razred: ${razredId}`);

    return NextResponse.json({
      success: true,
      addedCount,
      message: `Uspješno dodano ${addedCount} učenika u razred`,
    });
  } catch (error) {
    logger.error('Error adding students to razred:', error);
    return NextResponse.json(
      { error: 'Failed to add students to razred' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/razredi/[id]/students
 * Query params:
 *   - organizationId (required)
 *   - studentId (required) - student to remove
 */
export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const { id: razredId } = await context.params;
    const { searchParams } = request.nextUrl;
    const organizationId = searchParams.get('organizationId');
    const studentId = searchParams.get('studentId');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    if (!studentId) {
      return NextResponse.json(
        { error: 'studentId is required' },
        { status: 400 }
      );
    }

    // Provjeri da li razred postoji i pripada organizaciji
    const razred = await prisma.razred.findFirst({
      where: {
        id: razredId,
        organizationId,
      },
    });

    if (!razred) {
      return NextResponse.json(
        { error: 'Razred not found' },
        { status: 404 }
      );
    }

    // Provjeri da li je student u razredu
    const razredStudent = await prisma.razredStudent.findUnique({
      where: {
        razredId_studentId: {
          razredId,
          studentId,
        },
      },
    });

    if (!razredStudent) {
      return NextResponse.json(
        { error: 'Student is not in this razred' },
        { status: 404 }
      );
    }

    // Ukloni studenta iz razreda
    await prisma.razredStudent.delete({
      where: {
        razredId_studentId: {
          razredId,
          studentId,
        },
      },
    });

    logger.info(`Removed student ${studentId} from razred: ${razredId}`);

    return NextResponse.json({
      success: true,
      message: 'Učenik uspješno uklonjen iz razreda',
    });
  } catch (error) {
    logger.error('Error removing student from razred:', error);
    return NextResponse.json(
      { error: 'Failed to remove student from razred' },
      { status: 500 }
    );
  }
}
