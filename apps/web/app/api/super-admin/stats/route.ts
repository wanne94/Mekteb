import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/super-admin/stats
 * Get global statistics for super admin dashboard
 * Requires SUPER_ADMIN role
 */
export async function GET() {
  try {
    // Verify super admin access
    const session = await auth();
    if (!session?.user || session.user.globalRole !== "SUPER_ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Fetch global statistics
    const [
      totalUsers,
      totalStudents,
      totalMualims,
      totalParents,
      totalModerators,
      activeOrganizations,
    ] = await Promise.all([
      prisma.userAccount.count(),
      prisma.student.count({ where: { status: "ACTIVE" } }),
      prisma.mualim.count(),
      prisma.parent.count(),
      prisma.organizationMembership.count({
        where: { role: "MODERATOR", status: "ACTIVE" },
      }),
      prisma.organization.count({ where: { status: "ACTIVE" } }),
    ]);

    // Get organization stats with member counts
    const organizations = await prisma.organization.findMany({
      where: { status: "ACTIVE" },
      include: {
        _count: {
          select: {
            students: true,
            mualims: true,
            parents: true,
            memberships: true,
          },
        },
      },
      orderBy: { name: "asc" },
    });

    const organizationStats = organizations.map((org) => ({
      id: org.id,
      name: org.name,
      slug: org.slug,
      city: org.city,
      country: org.country,
      logo: org.logo,
      stats: {
        students: org._count.students,
        mualimi: org._count.mualims,
        parents: org._count.parents,
        total_members: org._count.memberships,
      },
    }));

    return NextResponse.json({
      totalUsers,
      totalStudents,
      totalMualims,
      totalParents,
      totalModerators,
      activeOrganizations,
      organizationStats,
    });
  } catch (error) {
    console.error("Error in GET /api/super-admin/stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch super admin statistics" },
      { status: 500 }
    );
  }
}
