/**
 * Student Notes API Route - Individual Note
 *
 * GET /api/notes/[id] - Get note by ID
 * DELETE /api/notes/[id] - Delete note
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  getStudentNoteById,
  deleteStudentNote,
  markStudentNoteAsRead,
} from '../../../../lib/db/notes';
import { logger } from '../../../../lib/utils/logger';

/**
 * GET /api/notes/[id]
 * Query params:
 * - organizationId: string (required)
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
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

    const note = await getStudentNoteById(id, organizationId);

    if (!note) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 });
    }

    logger.info(`Fetched student note: ${id}`);

    return NextResponse.json(note);
  } catch (error) {
    logger.error('Error fetching student note:', error);
    return NextResponse.json(
      { error: 'Failed to fetch student note' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/notes/[id]
 * Query params:
 * - organizationId: string (required)
 * Body: { read?: boolean }
 */
export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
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

    // Za sada samo podržavamo označ kao pročitano
    if (body.read === true) {
      const note = await markStudentNoteAsRead(id, organizationId);
      logger.info(`Marked student note as read: ${id}`);
      return NextResponse.json(note);
    }

    return NextResponse.json(
      { error: 'No valid update operations provided' },
      { status: 400 }
    );
  } catch (error) {
    logger.error('Error updating student note:', error);

    if (error instanceof Error && error.message?.includes('not found')) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 });
    }

    return NextResponse.json(
      { error: 'Failed to update student note' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/notes/[id]
 * Query params:
 * - organizationId: string (required)
 */
export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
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

    await deleteStudentNote(id, organizationId);

    logger.info(`Deleted student note: ${id}`);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    logger.error('Error deleting student note:', error);

    if (error instanceof Error && error.message?.includes('not found')) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 });
    }

    return NextResponse.json(
      { error: 'Failed to delete student note' },
      { status: 500 }
    );
  }
}
