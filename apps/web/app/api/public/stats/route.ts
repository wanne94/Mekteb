import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/public/stats
 * Get public statistics for the landing page (aggregated across all organizations)
 * No authentication required
 */
export async function GET() {
  try {
    const [
      studentsCount,
      mualimCount,
      razrediCount,
      organizationsCount,
    ] = await Promise.all([
      // Count all active students
      prisma.student.count({
        where: { status: "ACTIVE" },
      }),
      // Count all mualims
      prisma.mualim.count(),
      // Count all razredi
      prisma.razred.count(),
      // Count active organizations
      prisma.organization.count({
        where: { status: "ACTIVE" },
      }),
    ]);

    // Get distinct stepen values (levels)
    const stepenValues = await prisma.student.findMany({
      where: { status: "ACTIVE" },
      select: { stepen: true },
      distinct: ["stepen"],
    });
    const stepeniCount = stepenValues.length || 5; // Default to 5 if no data

    return NextResponse.json({
      studentsCount,
      mualimCount,
      razrediCount,
      stepeniCount,
      organizationsCount,
    });
  } catch (error) {
    console.error("Error in GET /api/public/stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch public statistics" },
      { status: 500 }
    );
  }
}
