import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/reports/trends
 * Get monthly trends for reports (lesson completions and attendance)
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

    // Get all students in the organization
    const students = await prisma.student.findMany({
      where: { organizationId },
      select: { id: true },
    });
    const studentIds = students.map((s) => s.id);
    const totalStudents = studentIds.length;

    // Get lesson completions grouped by month
    const startOfYear = new Date(year, 0, 1);
    const endOfYear = new Date(year, 11, 31, 23, 59, 59);

    const completions = await prisma.lessonCompletion.findMany({
      where: {
        studentId: { in: studentIds },
        completedAt: {
          gte: startOfYear,
          lte: endOfYear,
        },
      },
      select: {
        completedAt: true,
      },
    });

    // Get odsustva grouped by month
    const odsustva = await prisma.odsustvo.findMany({
      where: {
        organizationId,
        datum: {
          gte: startOfYear,
          lte: endOfYear,
        },
      },
      select: {
        datum: true,
      },
    });

    // Group completions by month
    const completionsByMonth = new Array(12).fill(0);
    completions.forEach((c) => {
      const month = new Date(c.completedAt).getMonth();
      completionsByMonth[month]++;
    });

    // Group absences by month
    const absencesByMonth = new Array(12).fill(0);
    odsustva.forEach((o) => {
      const month = new Date(o.datum).getMonth();
      absencesByMonth[month]++;
    });

    // Calculate attendance percentage by month
    // Assuming ~4 Sundays per month
    const monthNames = [
      "Januar",
      "Februar",
      "Mart",
      "April",
      "Maj",
      "Juni",
      "Juli",
      "August",
      "Septembar",
      "Oktobar",
      "Novembar",
      "Decembar",
    ];

    const monthlyTrends = monthNames.map((month, index) => {
      const sundaysInMonth = countSundaysInMonth(year, index);
      const totalPossible = totalStudents * sundaysInMonth;
      const absences = absencesByMonth[index];
      const attendance =
        totalPossible > 0
          ? Math.round(((totalPossible - absences) / totalPossible) * 100)
          : 100;

      return {
        month,
        monthIndex: index,
        completedLessons: completionsByMonth[index],
        absences: absences,
        attendance,
        sundaysInMonth,
      };
    });

    // Calculate totals
    const totalCompletions = completions.length;
    const totalAbsences = odsustva.length;
    const averageAttendance =
      monthlyTrends.reduce((sum, m) => sum + m.attendance, 0) / 12;

    return NextResponse.json({
      year,
      totalStudents,
      totalCompletions,
      totalAbsences,
      averageAttendance: Math.round(averageAttendance),
      monthlyTrends,
    });
  } catch (error) {
    console.error("Error in GET /api/reports/trends:", error);
    return NextResponse.json(
      { error: "Failed to fetch trends report" },
      { status: 500 }
    );
  }
}

/**
 * Count Sundays in a specific month
 */
function countSundaysInMonth(year: number, month: number): number {
  let count = 0;
  const date = new Date(year, month, 1);
  while (date.getMonth() === month) {
    if (date.getDay() === 0) {
      // Sunday
      count++;
    }
    date.setDate(date.getDate() + 1);
  }
  return count;
}
