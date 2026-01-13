/**
 * Mobile Student Note Mark as Read API Route
 *
 * PATCH /api/mobile/student/notes/:id/read - Mark note as read
 *
 * Only the student who owns the note can mark it as read.
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/utils/logger";
import {
  verifyJwtToken,
  requireStudentRole,
  notFoundResponse,
  badRequestResponse,
  internalErrorResponse,
} from "@/lib/middleware/jwt-auth";

interface RouteContext {
  params: Promise<{ id: string }>;
}

interface MarkReadResponse {
  success: boolean;
  message: string;
  noteId: string;
  read: boolean;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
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

    // Get note ID from params
    const params = await context.params;
    const noteId = params.id;

    if (!noteId) {
      return badRequestResponse("ID napomene je obavezan");
    }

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

    // Find note and verify it belongs to this student
    const note = await prisma.studentNote.findFirst({
      where: {
        id: noteId,
        studentId: student.id,
        isPrivate: false, // Can only mark non-private notes
      },
    });

    if (!note) {
      return notFoundResponse("Napomena nije pronadjena");
    }

    // If already read, return success without update
    if (note.read) {
      return NextResponse.json({
        success: true,
        message: "Napomena je vec oznacena kao procitana",
        noteId: note.id,
        read: true,
      });
    }

    // Mark note as read
    await prisma.studentNote.update({
      where: { id: noteId },
      data: { read: true },
    });

    logger.info(
      `Note ${noteId} marked as read by studentId: ${student.id}`
    );

    const response: MarkReadResponse = {
      success: true,
      message: "Napomena oznacena kao procitana",
      noteId: note.id,
      read: true,
    };

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error marking note as read:", error);
    return internalErrorResponse("Greska prilikom oznacavanja napomene");
  }
}
