import { NextRequest, NextResponse } from "next/server";
import { getParentByUserId } from "@/lib/db/parents";

/**
 * GET /api/parents/by-user
 * Get parent by userId
 *
 * Query params:
 * - userId (required)
 * - organizationId (required)
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const organizationId = searchParams.get("organizationId");

    if (!userId) {
      return NextResponse.json(
        { error: "userId is required" },
        { status: 400 }
      );
    }

    if (!organizationId) {
      return NextResponse.json(
        { error: "organizationId is required" },
        { status: 400 }
      );
    }

    const parent = await getParentByUserId(userId, organizationId);

    if (!parent) {
      return NextResponse.json(
        { error: "Parent not found for this user" },
        { status: 404 }
      );
    }

    return NextResponse.json(parent);
  } catch (error) {
    console.error("Error in GET /api/parents/by-user:", error);
    return NextResponse.json(
      { error: "Failed to fetch parent" },
      { status: 500 }
    );
  }
}
