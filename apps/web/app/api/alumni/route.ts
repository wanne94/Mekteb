import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/alumni - Dohvati listu zavrsenih ucenika
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const organizationId = searchParams.get('organizationId');
    const year = searchParams.get('year');
    const search = searchParams.get('search');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId je obavezan' },
        { status: 400 }
      );
    }

    // Gradimo where clause
    const whereClause: Record<string, unknown> = {
      organizationId,
    };

    // Filter po godini zavrsetka
    if (year) {
      const yearNum = parseInt(year);
      whereClause.graduatedAt = {
        gte: new Date(`${yearNum}-01-01`),
        lt: new Date(`${yearNum + 1}-01-01`),
      };
    }

    // Pretraga po imenu
    if (search) {
      whereClause.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
      ];
    }

    const alumni = await prisma.alumni.findMany({
      where: whereClause,
      orderBy: { graduatedAt: 'desc' },
    });

    // Dohvati distinct godine za filter
    const allAlumni = await prisma.alumni.findMany({
      where: { organizationId },
      select: { graduatedAt: true },
    });

    const years = [...new Set(allAlumni.map((a) => a.graduatedAt.getFullYear()))].sort(
      (a, b) => b - a
    );

    // Statistike
    const stats = {
      total: await prisma.alumni.count({ where: { organizationId } }),
      thisYear: await prisma.alumni.count({
        where: {
          organizationId,
          graduatedAt: {
            gte: new Date(`${new Date().getFullYear()}-01-01`),
          },
        },
      }),
    };

    return NextResponse.json({
      alumni,
      years,
      stats,
      total: alumni.length,
    });
  } catch (error) {
    console.error('Greska pri dohvatanju alumni:', error);
    return NextResponse.json(
      { error: 'Greska pri dohvatanju alumni' },
      { status: 500 }
    );
  }
}
