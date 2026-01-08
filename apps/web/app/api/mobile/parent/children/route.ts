/**
 * Mobile Parent Children List API Route
 *
 * GET /api/mobile/parent/children - Get parent's children with progress
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/utils/logger";
import {
  verifyJwtToken,
  requireParentRole,
  notFoundResponse,
  internalErrorResponse,
} from "@/lib/middleware/jwt-auth";

/**
 * Response format for child item in list
 */
interface ChildListItem {
  id: string;
  firstName: string;
  lastName: string;
  stepen: number;
  progress: {
    totalLessons: number;
    completedLessons: number;
    percentage: number;
  };
  mualim: {
    id: string;
    firstName: string;
    lastName: string;
  } | null;
}

interface ChildrenListResponse {
  children: ChildListItem[];
  meta: {
    total: number;
  };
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

    // Fetch children with mualim
    const children = await prisma.student.findMany({
      where: {
        parentId: parent.id,
        organizationId: payload.organizationId,
        status: "ACTIVE",
      },
      include: {
        mualim: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
        lessonCompletions: {
          select: {
            lessonId: true,
            lesson: {
              select: {
                stepen: true,
              },
            },
          },
        },
      },
      orderBy: {
        firstName: "asc",
      },
    });

    // Get lesson counts per stepen for progress calculation
    const lessonCounts = await prisma.lesson.groupBy({
      by: ["stepen"],
      _count: {
        id: true,
      },
    });

    const lessonCountMap = new Map<number, number>();
    lessonCounts.forEach((item) => {
      lessonCountMap.set(item.stepen, item._count.id);
    });

    // Map children to response format with progress
    const childrenItems: ChildListItem[] = children.map((child) => {
      const totalLessons = lessonCountMap.get(child.stepen) || 0;

      // Count completed lessons for child's current stepen
      const completedLessons = child.lessonCompletions.filter(
        (completion) => completion.lesson.stepen === child.stepen
      ).length;

      const percentage =
        totalLessons > 0
          ? Math.round((completedLessons / totalLessons) * 100)
          : 0;

      return {
        id: child.id,
        firstName: child.firstName,
        lastName: child.lastName,
        stepen: child.stepen,
        progress: {
          totalLessons,
          completedLessons,
          percentage,
        },
        mualim: child.mualim
          ? {
              id: child.mualim.id,
              firstName: child.mualim.firstName,
              lastName: child.mualim.lastName,
            }
          : null,
      };
    });

    const response: ChildrenListResponse = {
      children: childrenItems,
      meta: {
        total: children.length,
      },
    };

    logger.info(
      `Children list fetched for parentId: ${parent.id}, count: ${children.length}`
    );

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error fetching children list:", error);
    return internalErrorResponse("Greska prilikom dohvatanja djece");
  }
}
