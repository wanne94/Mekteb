/**
 * Mobile Odsustvo Delete API Route
 *
 * DELETE /api/mobile/odsustva/:id - Delete an odsustvo
 *
 * Rules:
 * - Only NAJAVLJENO (pending) odsustva can be deleted
 * - Parent must own the child associated with the odsustvo
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/utils/logger";
import {
  verifyJwtToken,
  requireParentRole,
  notFoundResponse,
  unauthorizedResponse,
  badRequestResponse,
  internalErrorResponse,
} from "@/lib/middleware/jwt-auth";

/**
 * DELETE /api/mobile/odsustva/:id
 * Delete an odsustvo (only NAJAVLJENO status)
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: odsustvoId } = await params;

    // Verify JWT token
    const authResult = verifyJwtToken(request);
    if (!authResult.success) {
      return NextResponse.json(
        { error: authResult.error },
        { status: authResult.status }
      );
    }

    const { payload } = authResult;

    // Verify user has RODITELJ role
    const roleError = requireParentRole(payload);
    if (roleError) {
      return NextResponse.json(
        { error: roleError.error },
        { status: roleError.status }
      );
    }

    // Find parent
    const parent = await prisma.parent.findFirst({
      where: {
        userId: payload.userId,
        organizationId: payload.organizationId,
      },
      select: {
        id: true,
      },
    });

    if (!parent) {
      logger.warn(
        `Parent not found for userId: ${payload.userId} in org: ${payload.organizationId}`
      );
      return notFoundResponse("Roditelj nije pronadjen");
    }

    // Find odsustvo with child info
    const odsustvo = await prisma.odsustvo.findFirst({
      where: {
        id: odsustvoId,
        organizationId: payload.organizationId,
      },
      include: {
        student: {
          select: {
            id: true,
            parentId: true,
          },
        },
      },
    });

    if (!odsustvo) {
      logger.warn(`Odsustvo not found: ${odsustvoId}`);
      return notFoundResponse("Odsustvo nije pronadjeno");
    }

    // Ownership check: parent must own the child
    if (odsustvo.student.parentId !== parent.id) {
      logger.warn(
        `Unauthorized delete attempt: parentId ${parent.id} tried to delete odsustvo ${odsustvoId}`
      );
      return unauthorizedResponse("Nemate pristup ovom odsustvu");
    }

    // Status check: only NAJAVLJENO can be deleted
    if (odsustvo.status !== "NAJAVLJENO") {
      logger.warn(
        `Cannot delete odsustvo ${odsustvoId}: status is ${odsustvo.status}`
      );
      return badRequestResponse(
        "Samo najavljena odsustva mogu biti obrisana"
      );
    }

    // Delete odsustvo
    await prisma.odsustvo.delete({
      where: {
        id: odsustvoId,
      },
    });

    logger.info(
      `Odsustvo deleted: ${odsustvoId} by parentId: ${parent.id}`
    );

    return NextResponse.json({
      success: true,
      message: "Odsustvo uspjesno obrisano",
    });
  } catch (error) {
    logger.error("Error deleting odsustvo:", error);
    return internalErrorResponse("Greska prilikom brisanja odsustva");
  }
}
