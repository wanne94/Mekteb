import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

interface RouteParams {
  params: Promise<{ id: string }>;
}

// POST /api/students/[id]/assign - Dodijeli ucenika razredu
export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: studentId } = await params;
    const body = await request.json();
    const { razredId } = body;

    if (!razredId) {
      return NextResponse.json(
        { error: 'razredId je obavezan' },
        { status: 400 }
      );
    }

    // Provjeri da ucenik postoji i dohvati njegov stepen
    const student = await prisma.student.findUnique({
      where: { id: studentId },
      select: { id: true, stepen: true, organizationId: true, status: true },
    });

    if (!student) {
      return NextResponse.json(
        { error: 'Ucenik nije pronadjen' },
        { status: 404 }
      );
    }

    if (student.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Ucenik nije aktivan' },
        { status: 400 }
      );
    }

    // Provjeri da razred postoji i da je istog stepena kao ucenik
    const razred = await prisma.razred.findUnique({
      where: { id: razredId },
      select: { id: true, stepen: true, organizationId: true, naziv: true },
    });

    if (!razred) {
      return NextResponse.json(
        { error: 'Razred nije pronadjen' },
        { status: 404 }
      );
    }

    if (razred.organizationId !== student.organizationId) {
      return NextResponse.json(
        { error: 'Razred i ucenik nisu u istoj organizaciji' },
        { status: 400 }
      );
    }

    if (razred.stepen !== student.stepen) {
      return NextResponse.json(
        {
          error: `Ucenik je na stepenu ${student.stepen}, a razred je stepena ${razred.stepen}. Stepeni moraju biti isti.`,
        },
        { status: 400 }
      );
    }

    // Provjeri da ucenik vec nije u ovom razredu
    const existingAssignment = await prisma.razredStudent.findUnique({
      where: {
        razredId_studentId: {
          razredId,
          studentId,
        },
      },
    });

    if (existingAssignment) {
      return NextResponse.json(
        { error: 'Ucenik je vec u ovom razredu' },
        { status: 400 }
      );
    }

    // Dodaj ucenika u razred
    await prisma.razredStudent.create({
      data: {
        razredId,
        studentId,
      },
    });

    return NextResponse.json({
      success: true,
      message: `Ucenik uspjesno dodijeljen razredu ${razred.naziv}`,
    });
  } catch (error) {
    console.error('Greska pri dodjeli ucenika razredu:', error);
    return NextResponse.json(
      { error: 'Greska pri dodjeli ucenika razredu' },
      { status: 500 }
    );
  }
}

// DELETE /api/students/[id]/assign - Ukloni ucenika iz razreda
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: studentId } = await params;
    const { searchParams } = new URL(request.url);
    const razredId = searchParams.get('razredId');

    if (!razredId) {
      return NextResponse.json(
        { error: 'razredId je obavezan' },
        { status: 400 }
      );
    }

    // Provjeri da postoji veza
    const existingAssignment = await prisma.razredStudent.findUnique({
      where: {
        razredId_studentId: {
          razredId,
          studentId,
        },
      },
    });

    if (!existingAssignment) {
      return NextResponse.json(
        { error: 'Ucenik nije u ovom razredu' },
        { status: 404 }
      );
    }

    // Ukloni ucenika iz razreda
    await prisma.razredStudent.delete({
      where: {
        razredId_studentId: {
          razredId,
          studentId,
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Ucenik uspjesno uklonjen iz razreda',
    });
  } catch (error) {
    console.error('Greska pri uklanjanju ucenika iz razreda:', error);
    return NextResponse.json(
      { error: 'Greska pri uklanjanju ucenika iz razreda' },
      { status: 500 }
    );
  }
}
