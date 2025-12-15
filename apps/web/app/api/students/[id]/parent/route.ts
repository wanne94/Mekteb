/**
 * Student Parent Assignment API Route
 *
 * PUT /api/students/[id]/parent - Update or remove parent from student
 * DELETE /api/students/[id]/parent - Remove parent from student
 */

import { NextRequest, NextResponse } from 'next/server';
import { updateStudent, getStudentById } from '../../../../../lib/db/students';
import { logger } from '../../../../../lib/utils/logger';

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * PUT /api/students/[id]/parent
 * Body: { parentId: string | null }
 * Query params: organizationId (required)
 */
export async function PUT(request: NextRequest, context: RouteContext) {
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
    const { parentId } = body;

    // Provjeri da li student postoji
    const existingStudent = await getStudentById(id, organizationId);
    if (!existingStudent) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }

    // Ažuriraj parentId (može biti null za uklanjanje)
    const student = await updateStudent(id, organizationId, {
      parentId: parentId || null,
    });

    logger.info(`Updated student parent: ${id}, parentId: ${parentId || 'removed'}`);

    return NextResponse.json(student);
  } catch (error) {
    logger.error('Error updating student parent:', error);
    return NextResponse.json(
      { error: 'Failed to update student parent' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/students/[id]/parent
 * Query params: organizationId (required)
 * Removes parent from student (sets parentId to null)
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

    // Provjeri da li student postoji
    const existingStudent = await getStudentById(id, organizationId);
    if (!existingStudent) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }

    // Ukloni parentId
    const student = await updateStudent(id, organizationId, {
      parentId: null,
    });

    logger.info(`Removed parent from student: ${id}`);

    return NextResponse.json(student);
  } catch (error) {
    logger.error('Error removing student parent:', error);
    return NextResponse.json(
      { error: 'Failed to remove student parent' },
      { status: 500 }
    );
  }
}
