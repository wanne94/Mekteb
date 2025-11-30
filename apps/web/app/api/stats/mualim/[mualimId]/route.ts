import { NextRequest, NextResponse } from "next/server";
import { getMualimStats } from "@/lib/db/statistics";

/**
 * GET /api/stats/mualim/[mualimId]
 * Get mualim statistics
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ mualimId: string }> }
) {
  try {
    const { mualimId } = await params;
    const stats = await getMualimStats(mualimId);
    return NextResponse.json(stats);
  } catch (error) {
    console.error("Error in GET /api/stats/mualim/[mualimId]:", error);
    return NextResponse.json(
      { error: "Failed to fetch mualim statistics" },
      { status: 500 }
    );
  }
}
