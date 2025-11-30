import { NextRequest, NextResponse } from "next/server";
import { getStudentStats } from "@/lib/db/statistics";

/**
 * GET /api/stats/student/[studentId]
 * Get student statistics
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ studentId: string }> }
) {
  try {
    const { studentId } = await params;
    const stats = await getStudentStats(studentId);

    if (!stats) {
      return NextResponse.json(
        { error: "Student not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(stats);
  } catch (error) {
    console.error("Error in GET /api/stats/student/[studentId]:", error);
    return NextResponse.json(
      { error: "Failed to fetch student statistics" },
      { status: 500 }
    );
  }
}
