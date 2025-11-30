import { NextRequest, NextResponse } from "next/server";
import { getOrganizationStats } from "@/lib/db/statistics";

/**
 * GET /api/stats/organization/[orgId]
 * Get organization statistics
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string }> }
) {
  try {
    const { orgId } = await params;
    const stats = await getOrganizationStats(orgId);
    return NextResponse.json(stats);
  } catch (error) {
    console.error("Error in GET /api/stats/organization/[orgId]:", error);
    return NextResponse.json(
      { error: "Failed to fetch organization statistics" },
      { status: 500 }
    );
  }
}
