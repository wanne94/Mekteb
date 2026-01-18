import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/reports/attendance
 * Get attendance statistics for reports
 * Query params:
 *  - organizationId (required)
 *  - year (optional, defaults to current year)
 */
export async function GET(request: NextRequest) {
  try {
    // Verify authentication
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const organizationId = searchParams.get("organizationId");
    const year = parseInt(searchParams.get("year") || String(new Date().getFullYear()));

    if (!organizationId) {
      return NextResponse.json(
        { error: "organizationId is required" },
        { status: 400 }
      );
    }

    // Get all razredi with their students
    const razredi = await prisma.razred.findMany({
      where: { organizationId },
      include: {
        razredStudents: {
          include: {
            student: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
              },
            },
          },
        },
        mualim: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    // Get all odsustva for the year
    const startOfYear = new Date(year, 0, 1);
    const endOfYear = new Date(year, 11, 31);

    const odsustva = await prisma.odsustvo.findMany({
      where: {
        organizationId,
        datum: {
          gte: startOfYear,
          lte: endOfYear,
        },
      },
    });

    // Calculate attendance per razred
    // For this calculation, we assume each Sunday is a class day
    // and calculate attendance based on reported absences
    const totalSundays = countSundaysInYear(year);

    const attendanceByRazred = razredi.map((razred) => {
      const studentIds = razred.razredStudents.map((rs) => rs.studentId);
      const totalStudents = studentIds.length;

      // Count absences for this razred
      const razredOdsustva = odsustva.filter((o) =>
        studentIds.includes(o.studentId)
      ).length;

      // Calculate attendance percentage
      // Total possible attendance = students * sundays
      const totalPossible = totalStudents * totalSundays;
      const actualAttendance = totalPossible - razredOdsustva;
      const attendancePercentage =
        totalPossible > 0
          ? Math.round((actualAttendance / totalPossible) * 100)
          : 100;

      return {
        razredId: razred.id,
        razredNaziv: razred.naziv,
        mualim: razred.mualim
          ? `${razred.mualim.firstName} ${razred.mualim.lastName}`
          : "N/A",
        totalStudents,
        absencesCount: razredOdsustva,
        attendancePercentage,
      };
    });

    // Calculate overall attendance
    const totalStudents = razredi.reduce(
      (sum, r) => sum + r.razredStudents.length,
      0
    );
    const totalPossible = totalStudents * totalSundays;
    const totalAbsences = odsustva.length;
    const overallAttendance =
      totalPossible > 0
        ? Math.round(((totalPossible - totalAbsences) / totalPossible) * 100)
        : 100;

    return NextResponse.json({
      year,
      totalSundays,
      overallAttendance,
      totalStudents,
      totalAbsences,
      byRazred: attendanceByRazred,
    });
  } catch (error) {
    console.error("Error in GET /api/reports/attendance:", error);
    return NextResponse.json(
      { error: "Failed to fetch attendance report" },
      { status: 500 }
    );
  }
}

/**
 * Count Sundays in a year
 */
function countSundaysInYear(year: number): number {
  let count = 0;
  const date = new Date(year, 0, 1);
  while (date.getFullYear() === year) {
    if (date.getDay() === 0) {
      // Sunday
      count++;
    }
    date.setDate(date.getDate() + 1);
  }
  return count;
}
