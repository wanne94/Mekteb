import { NextRequest, NextResponse } from "next/server";
import { getMualimByUserId } from "@/lib/db/users";

/**
 * GET /api/mualims/by-user
 * Get mualim by userId
 *
 * Query params:
 * - userId (required)
 * - organizationId (optional)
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

    const mualim = await getMualimByUserId(userId, organizationId || undefined);

    if (!mualim) {
      return NextResponse.json(
        { error: "Mualim not found for this user" },
        { status: 404 }
      );
    }

    return NextResponse.json(mualim);
  } catch (error) {
    console.error("Error in GET /api/mualims/by-user:", error);
    return NextResponse.json(
      { error: "Failed to fetch mualim" },
      { status: 500 }
    );
  }
}
