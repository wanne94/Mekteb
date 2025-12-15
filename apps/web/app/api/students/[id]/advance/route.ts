import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import {
  isStepenComplete,
  createEmptyProgress,
  getStepenName,
} from '@/lib/utils/progress';

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET /api/students/[id]/advance - Provjeri status zavrsetka stepena
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: studentId } = await params;

    const student = await prisma.student.findUnique({
      where: { id: studentId },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        stepen: true,
        status: true,
        progress: true,
        razredStudents: {
          include: {
            razred: {
              select: {
                id: true,
                naziv: true,
                mualim: {
                  select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!student) {
      return NextResponse.json({ error: 'Ucenik nije pronadjen' }, { status: 404 });
    }

    const progress = student.progress as Record<string, boolean> | null;
    const isComplete = isStepenComplete(
      student.stepen as 1 | 2 | 3 | 4,
      progress
    );
    const canAdvance = isComplete && student.status === 'ACTIVE' && student.stepen < 4;
    const canGraduate = isComplete && student.status === 'ACTIVE' && student.stepen === 4;

    // Izracunaj broj zavrsenih stavki
    const completedCount = progress
      ? Object.values(progress).filter((v) => v === true).length
      : 0;
    const totalCount = progress ? Object.keys(progress).length : 0;

    return NextResponse.json({
      studentId: student.id,
      studentName: `${student.firstName} ${student.lastName}`,
      currentStepen: student.stepen,
      currentStepenName: getStepenName(student.stepen),
      nextStepen: student.stepen < 4 ? student.stepen + 1 : null,
      nextStepenName: student.stepen < 4 ? getStepenName(student.stepen + 1) : null,
      completedCount,
      totalCount,
      isComplete,
      canAdvance,
      canGraduate,
      currentRazred: student.razredStudents[0]?.razred || null,
      status: student.status,
    });
  } catch (error) {
    console.error('Greska pri provjeri statusa napredovanja:', error);
    return NextResponse.json(
      { error: 'Greska pri provjeri statusa napredovanja' },
      { status: 500 }
    );
  }
}

// POST /api/students/[id]/advance - Unaprijedi ucenika na sljedeci stepen
export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: studentId } = await params;
    const body = await request.json();
    const { mualimId } = body;

    if (!mualimId) {
      return NextResponse.json(
        { error: 'mualimId je obavezan' },
        { status: 400 }
      );
    }

    // Dohvati ucenika sa svim potrebnim podacima
    const student = await prisma.student.findUnique({
      where: { id: studentId },
      include: {
        razredStudents: true,
      },
    });

    if (!student) {
      return NextResponse.json({ error: 'Ucenik nije pronadjen' }, { status: 404 });
    }

    if (student.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Ucenik nije aktivan' },
        { status: 400 }
      );
    }

    if (student.stepen >= 4) {
      return NextResponse.json(
        { error: 'Ucenik je na zadnjem stepenu. Koristite /graduate endpoint.' },
        { status: 400 }
      );
    }

    // Provjeri da je stepen zavrsen
    const progress = student.progress as Record<string, boolean> | null;
    const isComplete = isStepenComplete(student.stepen as 1 | 2 | 3 | 4, progress);

    if (!isComplete) {
      return NextResponse.json(
        { error: 'Ucenik nije zavrsio sve stavke trenutnog stepena' },
        { status: 400 }
      );
    }

    // Dohvati mualima za zapis
    const mualim = await prisma.mualim.findUnique({
      where: { id: mualimId },
      select: { firstName: true, lastName: true },
    });

    if (!mualim) {
      return NextResponse.json({ error: 'Mualim nije pronadjen' }, { status: 404 });
    }

    const mualimName = `${mualim.firstName} ${mualim.lastName}`;
    const newStepen = (student.stepen + 1) as 1 | 2 | 3 | 4;
    const newProgress = createEmptyProgress(newStepen);

    // Transakcija: kreiraj StepenCompletion, ukloni iz razreda, azuriraj studenta
    await prisma.$transaction(async (tx) => {
      // 1. Kreiraj zapis o zavrsetku stepena
      await tx.stepenCompletion.create({
        data: {
          studentId,
          stepen: student.stepen,
          verifiedBy: mualimId,
          mualimName,
        },
      });

      // 2. Ukloni ucenika iz svih razreda
      await tx.razredStudent.deleteMany({
        where: { studentId },
      });

      // 3. Azuriraj studenta - novi stepen i prazan progress
      await tx.student.update({
        where: { id: studentId },
        data: {
          stepen: newStepen,
          progress: newProgress,
        },
      });
    });

    return NextResponse.json({
      success: true,
      message: `Ucenik uspjesno unaprijedjen na ${getStepenName(newStepen)}`,
      previousStepen: student.stepen,
      newStepen,
      newStepenName: getStepenName(newStepen),
    });
  } catch (error) {
    console.error('Greska pri napredovanju ucenika:', error);
    return NextResponse.json(
      { error: 'Greska pri napredovanju ucenika' },
      { status: 500 }
    );
  }
}
