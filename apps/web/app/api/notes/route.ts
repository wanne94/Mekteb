/**
 * Student Notes API Route
 *
 * GET /api/notes - Get all student notes (with filters)
 * POST /api/notes - Create new student note
 */

import { NextRequest, NextResponse } from 'next/server';
import { getStudentNotes, createStudentNote } from '../../../lib/db/notes';
import { logger } from '../../../lib/utils/logger';

/**
 * GET /api/notes
 * Query params:
 * - organizationId: string (required)
 * - studentId?: string
 * - mualimId?: string
 * - category?: string (BEHAVIOR | PROGRESS | GENERAL)
 * - isPrivate?: boolean
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const organizationId = searchParams.get('organizationId');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    const category = searchParams.get('category');
    const filter = {
      organizationId,
      studentId: searchParams.get('studentId') || undefined,
      mualimId: searchParams.get('mualimId') || undefined,
      category:
        category && ['BEHAVIOR', 'PROGRESS', 'GENERAL'].includes(category)
          ? (category as 'BEHAVIOR' | 'PROGRESS' | 'GENERAL')
          : undefined,
      isPrivate:
        searchParams.get('isPrivate') === 'true'
          ? true
          : searchParams.get('isPrivate') === 'false'
          ? false
          : undefined,
    };

    const notes = await getStudentNotes(filter);

    logger.info(`Fetched ${notes.length} student notes for org: ${organizationId}`);

    return NextResponse.json(notes);
  } catch (error) {
    logger.error('Error fetching student notes:', error);
    return NextResponse.json(
      { error: 'Failed to fetch student notes' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/notes
 * Body: CreateStudentNoteInput
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validacija required polja
    if (!body.organizationId || !body.studentId || !body.mualimId) {
      return NextResponse.json(
        { error: 'Missing required fields: organizationId, studentId, mualimId' },
        { status: 400 }
      );
    }

    if (!body.category || !body.content) {
      return NextResponse.json(
        { error: 'Missing required fields: category, content' },
        { status: 400 }
      );
    }

    // Validacija category
    if (!['BEHAVIOR', 'PROGRESS', 'GENERAL'].includes(body.category)) {
      return NextResponse.json(
        { error: 'Invalid category. Must be BEHAVIOR, PROGRESS, or GENERAL' },
        { status: 400 }
      );
    }

    const note = await createStudentNote(body);

    logger.info(`Created new student note: ${note.id}`);

    return NextResponse.json(note, { status: 201 });
  } catch (error) {
    logger.error('Error creating student note:', error);
    return NextResponse.json(
      { error: 'Failed to create student note' },
      { status: 500 }
    );
  }
}
