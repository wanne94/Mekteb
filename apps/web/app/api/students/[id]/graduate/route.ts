import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isStepenComplete } from '@/lib/utils/progress';

interface RouteParams {
  params: Promise<{ id: string }>;
}

// POST /api/students/[id]/graduate - Proglasi ucenika zavrsenim (premjesti u alumni)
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
        stepenCompletions: {
          orderBy: { stepen: 'asc' },
        },
        quizAttempts: {
          where: { status: 'COMPLETED' },
          select: {
            id: true,
            totalScore: true,
            maxScore: true,
            completedAt: true,
            quiz: {
              select: {
                title: true,
              },
            },
          },
        },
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

    if (student.stepen !== 4) {
      return NextResponse.json(
        { error: 'Samo ucenici na IV stepenu mogu biti proglaseni zavrsenim' },
        { status: 400 }
      );
    }

    // Provjeri da je stepen 4 zavrsen
    const progress = student.progress as Record<string, boolean> | null;
    const isComplete = isStepenComplete(4, progress);

    if (!isComplete) {
      return NextResponse.json(
        { error: 'Ucenik nije zavrsio sve stavke IV stepena' },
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

    // Pripremi completed steps za alumni zapis
    // Prvo dodaj prethodne stepene iz StepenCompletion tabele
    const completedSteps = student.stepenCompletions.map((sc) => ({
      stepen: sc.stepen,
      mualimName: sc.mualimName,
      completedAt: sc.completedAt.toISOString(),
    }));

    // Dodaj stepen 4 (trenutni)
    completedSteps.push({
      stepen: 4,
      mualimName,
      completedAt: new Date().toISOString(),
    });

    // Pripremi quiz rezultate
    const quizResults = student.quizAttempts.map((attempt) => ({
      quizTitle: attempt.quiz.title,
      score: attempt.totalScore,
      maxScore: attempt.maxScore,
      completedAt: attempt.completedAt?.toISOString(),
    }));

    // Transakcija: kreiraj Alumni, StepenCompletion za stepen 4, ukloni iz razreda, oznaci studenta kao GRADUATED
    const alumni = await prisma.$transaction(async (tx) => {
      // 1. Kreiraj zapis o zavrsetku stepena 4
      await tx.stepenCompletion.create({
        data: {
          studentId,
          stepen: 4,
          verifiedBy: mualimId,
          mualimName,
        },
      });

      // 2. Ukloni ucenika iz svih razreda
      await tx.razredStudent.deleteMany({
        where: { studentId },
      });

      // 3. Kreiraj Alumni zapis
      const newAlumni = await tx.alumni.create({
        data: {
          organizationId: student.organizationId,
          firstName: student.firstName,
          lastName: student.lastName,
          parentName: student.parentName,
          dateOfBirth: student.dateOfBirth,
          city: student.city,
          profileImage: student.profileImage,
          enrolledAt: student.createdAt,
          graduatedAt: new Date(),
          completedSteps,
          quizResults: quizResults.length > 0 ? quizResults : undefined,
          badges: student.badges ?? undefined,
          notes: student.notes ?? undefined,
          originalStudentId: student.id,
        },
      });

      // 4. Oznaci studenta kao GRADUATED
      await tx.student.update({
        where: { id: studentId },
        data: {
          status: 'GRADUATED',
        },
      });

      return newAlumni;
    });

    return NextResponse.json({
      success: true,
      message: `${student.firstName} ${student.lastName} je uspjesno zavrsio/la mekteb!`,
      alumniId: alumni.id,
      graduatedAt: alumni.graduatedAt,
    });
  } catch (error) {
    console.error('Greska pri proglasenju ucenika zavrsenim:', error);
    return NextResponse.json(
      { error: 'Greska pri proglasenju ucenika zavrsenim' },
      { status: 500 }
    );
  }
}
