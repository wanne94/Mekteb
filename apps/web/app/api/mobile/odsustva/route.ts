/**
 * Mobile Odsustva (Absences) API Route
 *
 * GET /api/mobile/odsustva - Get odsustva for parent's children
 * POST /api/mobile/odsustva - Create new odsustvo (absence announcement)
 *
 * Query params for GET:
 *   - childId: Filter by specific child (required for parent, optional for mualim)
 *   - status: Filter by status (NAJAVLJENO/EVIDENTIRANO)
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { OdsustvoStatus, Prisma } from "@/lib/generated/prisma";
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
 * Response format for odsustvo item
 */
interface OdsustvoItem {
  id: string;
  childId: string;
  childName: string;
  datum: string;
  razlog: string | null;
  status: string;
  createdAt: string;
}

interface OdsustvoListResponse {
  odsustva: OdsustvoItem[];
  meta: {
    total: number;
  };
}

/**
 * POST request body
 */
interface CreateOdsustvoBody {
  childId: string;
  startDate: string; // ISO date
  endDate: string; // ISO date
  reason?: string;
}

/**
 * GET /api/mobile/odsustva
 * Get odsustva for parent's children
 */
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
        children: {
          select: {
            id: true,
          },
        },
      },
    });

    if (!parent) {
      logger.warn(
        `Parent not found for userId: ${payload.userId} in org: ${payload.organizationId}`
      );
      return notFoundResponse("Roditelj nije pronadjen");
    }

    // Get query params
    const { searchParams } = new URL(request.url);
    const childId = searchParams.get("childId");
    const status = searchParams.get("status");

    // Get list of parent's children IDs
    const childrenIds = parent.children.map((c) => c.id);

    // If childId provided, verify ownership
    if (childId && !childrenIds.includes(childId)) {
      return unauthorizedResponse("Nemate pristup ovom djetetu");
    }

    // Build where clause
    const whereClause: Prisma.OdsustvoWhereInput = {
      parentId: parent.id,
      organizationId: payload.organizationId,
    };

    if (childId) {
      whereClause.studentId = childId;
    }

    if (status && (status === "NAJAVLJENO" || status === "EVIDENTIRANO")) {
      whereClause.status = status as OdsustvoStatus;
    }

    // Fetch odsustva with student info
    const odsustva = await prisma.odsustvo.findMany({
      where: whereClause,
      include: {
        student: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
      orderBy: {
        datum: "desc",
      },
    });

    // Map to response format
    const odsustvaItems: OdsustvoItem[] = odsustva.map((o) => ({
      id: o.id,
      childId: o.studentId,
      childName: `${o.student.firstName} ${o.student.lastName}`,
      datum: o.datum.toISOString().split("T")[0],
      razlog: o.razlog,
      status: o.status,
      createdAt: o.createdAt.toISOString(),
    }));

    const response: OdsustvoListResponse = {
      odsustva: odsustvaItems,
      meta: {
        total: odsustva.length,
      },
    };

    logger.info(
      `Odsustva list fetched for parentId: ${parent.id}, count: ${odsustva.length}`
    );

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error fetching odsustva list:", error);
    return internalErrorResponse("Greska prilikom dohvatanja odsustva");
  }
}

/**
 * POST /api/mobile/odsustva
 * Create new odsustvo (absence announcement)
 */
export async function POST(request: NextRequest) {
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

    // Parse request body
    let body: CreateOdsustvoBody;
    try {
      body = await request.json();
    } catch {
      return badRequestResponse("Nevazeci JSON format");
    }

    // Validate required fields
    if (!body.childId) {
      return badRequestResponse("childId je obavezan");
    }
    if (!body.startDate) {
      return badRequestResponse("startDate je obavezan");
    }
    if (!body.endDate) {
      return badRequestResponse("endDate je obavezan");
    }

    // Parse dates
    const startDate = new Date(body.startDate);
    const endDate = new Date(body.endDate);

    if (isNaN(startDate.getTime())) {
      return badRequestResponse("Nevazeci startDate format");
    }
    if (isNaN(endDate.getTime())) {
      return badRequestResponse("Nevazeci endDate format");
    }
    if (startDate > endDate) {
      return badRequestResponse("startDate mora biti prije ili jednak endDate");
    }

    // Find parent
    const parent = await prisma.parent.findFirst({
      where: {
        userId: payload.userId,
        organizationId: payload.organizationId,
      },
      select: {
        id: true,
        children: {
          select: {
            id: true,
          },
        },
      },
    });

    if (!parent) {
      logger.warn(
        `Parent not found for userId: ${payload.userId} in org: ${payload.organizationId}`
      );
      return notFoundResponse("Roditelj nije pronadjen");
    }

    // Verify ownership of child
    const childrenIds = parent.children.map((c) => c.id);
    if (!childrenIds.includes(body.childId)) {
      return unauthorizedResponse("Nemate pristup ovom djetetu");
    }

    // Create odsustva for each day in the range
    const createdOdsustva = [];
    const currentDate = new Date(startDate);

    while (currentDate <= endDate) {
      try {
        const odsustvo = await prisma.odsustvo.create({
          data: {
            organizationId: payload.organizationId,
            studentId: body.childId,
            parentId: parent.id,
            datum: new Date(currentDate),
            razlog: body.reason || null,
            status: "NAJAVLJENO",
          },
        });
        createdOdsustva.push(odsustvo);
      } catch (createError: unknown) {
        // Handle unique constraint violation (odsustvo already exists for this date)
        const error = createError as { code?: string };
        if (error.code === "P2002") {
          logger.warn(
            `Odsustvo already exists for childId: ${body.childId}, date: ${currentDate.toISOString().split("T")[0]}`
          );
        } else {
          throw createError;
        }
      }

      currentDate.setDate(currentDate.getDate() + 1);
    }

    if (createdOdsustva.length === 0) {
      return badRequestResponse(
        "Odsustva za sve navedene datume vec postoje"
      );
    }

    // Return the first created odsustvo (or a summary)
    const response = {
      id: createdOdsustva[0].id,
      childId: body.childId,
      startDate: startDate.toISOString().split("T")[0],
      endDate: endDate.toISOString().split("T")[0],
      reason: body.reason || null,
      status: "NAJAVLJENO",
      createdCount: createdOdsustva.length,
      createdAt: createdOdsustva[0].createdAt.toISOString(),
    };

    logger.info(
      `Odsustva created for childId: ${body.childId}, count: ${createdOdsustva.length}`
    );

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    logger.error("Error creating odsustvo:", error);
    return internalErrorResponse("Greska prilikom kreiranja odsustva");
  }
}
