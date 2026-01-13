/**
 * Mobile Student Notes API Route
 *
 * GET /api/mobile/student/notes - Get notes from mualim for student
 *
 * Query params:
 * - unreadOnly=true (optional) - Filter to show only unread notes
 *
 * Returns:
 * - notes: Array of notes with category, content, mualim name, etc.
 * - unreadCount: Total count of unread notes
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/utils/logger";
import {
  verifyJwtToken,
  requireStudentRole,
  notFoundResponse,
  internalErrorResponse,
} from "@/lib/middleware/jwt-auth";

/**
 * Response format for notes endpoint
 */
interface NoteItem {
  id: string;
  category: "BEHAVIOR" | "PROGRESS" | "GENERAL";
  content: string;
  mualimName: string;
  createdAt: string;
  read: boolean;
}

interface NotesResponse {
  notes: NoteItem[];
  unreadCount: number;
}

export async function GET(request: NextRequest) {
  try {
    // Verify JWT token
    const authResult = verifyJwtToken(request);
    if (!authResult.success) {
      return NextResponse.json(
        { error: authResult.error },
        { status: authResult.status }
      );
    }

    const { payload } = authResult;

    // Verify user has DIJETE role
    const roleError = requireStudentRole(payload);
    if (roleError) {
      return NextResponse.json(
        { error: roleError.error },
        { status: roleError.status }
      );
    }

    // Get query params
    const { searchParams } = new URL(request.url);
    const unreadOnly = searchParams.get("unreadOnly") === "true";

    // Find student by userId and organizationId
    const student = await prisma.student.findFirst({
      where: {
        userId: payload.userId,
        organizationId: payload.organizationId,
        status: "ACTIVE",
      },
      select: {
        id: true,
      },
    });

    if (!student) {
      logger.warn(
        `Student not found for userId: ${payload.userId} in org: ${payload.organizationId}`
      );
      return notFoundResponse("Ucenik nije pronadjen");
    }

    // Build where clause
    const whereClause: {
      studentId: string;
      isPrivate: boolean;
      read?: boolean;
    } = {
      studentId: student.id,
      isPrivate: false, // Only show non-private notes to students
    };

    if (unreadOnly) {
      whereClause.read = false;
    }

    // Fetch notes for this student
    const notes = await prisma.studentNote.findMany({
      where: whereClause,
      orderBy: {
        createdAt: "desc",
      },
      include: {
        mualim: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    // Count unread notes (regardless of filter)
    const unreadCount = await prisma.studentNote.count({
      where: {
        studentId: student.id,
        isPrivate: false,
        read: false,
      },
    });

    // Map notes to response format
    const noteItems: NoteItem[] = notes.map((note) => ({
      id: note.id,
      category: note.category as "BEHAVIOR" | "PROGRESS" | "GENERAL",
      content: note.content,
      mualimName: `${note.mualim.firstName} ${note.mualim.lastName}`,
      createdAt: note.createdAt.toISOString(),
      read: note.read,
    }));

    const response: NotesResponse = {
      notes: noteItems,
      unreadCount,
    };

    logger.info(
      `Notes fetched for studentId: ${student.id}, count: ${notes.length}, unreadOnly: ${unreadOnly}`
    );

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error fetching student notes:", error);
    return internalErrorResponse("Greska prilikom dohvatanja napomena");
  }
}
