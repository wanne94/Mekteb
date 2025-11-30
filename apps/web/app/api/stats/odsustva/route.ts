import { NextRequest, NextResponse } from "next/server";
import { getOdsustvaStats } from "@/lib/db/statistics";

/**
 * GET /api/stats/odsustva
 * Get absence statistics for next class
 *
 * Query params:
 * - organizationId (required)
 * - mualimId (optional) - filter by mualim's classes only
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const organizationId = searchParams.get("organizationId");
    const mualimId = searchParams.get("mualimId");

    if (!organizationId) {
      return NextResponse.json(
        { error: "organizationId is required" },
        { status: 400 }
      );
    }

    const stats = await getOdsustvaStats(organizationId, mualimId || undefined);
    return NextResponse.json(stats);
  } catch (error) {
    console.error("Error in GET /api/stats/odsustva:", error);
    return NextResponse.json(
      { error: "Failed to fetch odsustva statistics" },
      { status: 500 }
    );
  }
}
