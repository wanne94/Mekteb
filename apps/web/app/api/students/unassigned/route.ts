import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/students/unassigned - Dohvati ucenike koji nisu u nijednom razredu
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const organizationId = searchParams.get('organizationId');
    const stepen = searchParams.get('stepen');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId je obavezan' },
        { status: 400 }
      );
    }

    // Dohvati ucenike koji:
    // 1. Pripadaju organizaciji
    // 2. Imaju status ACTIVE
    // 3. Nisu u nijednom razredu (nemaju RazredStudent zapis)
    const whereClause: Record<string, unknown> = {
      organizationId,
      status: 'ACTIVE',
      razredStudents: {
        none: {},
      },
    };

    // Opciono filtriraj po stepenu
    if (stepen) {
      whereClause.stepen = parseInt(stepen);
    }

    const students = await prisma.student.findMany({
      where: whereClause,
      include: {
        parent: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
      orderBy: [{ stepen: 'asc' }, { lastName: 'asc' }, { firstName: 'asc' }],
    });

    // Grupiraj po stepenu za lakse prikazivanje
    const byStepen: Record<number, typeof students> = {};
    for (const student of students) {
      if (!byStepen[student.stepen]) {
        byStepen[student.stepen] = [];
      }
      byStepen[student.stepen].push(student);
    }

    return NextResponse.json({
      students,
      byStepen,
      total: students.length,
    });
  } catch (error) {
    console.error('Greska pri dohvatanju nesvrstanih ucenika:', error);
    return NextResponse.json(
      { error: 'Greska pri dohvatanju nesvrstanih ucenika' },
      { status: 500 }
    );
  }
}
