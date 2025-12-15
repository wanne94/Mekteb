import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getStepenName } from '@/lib/utils/progress';

interface RouteParams {
  params: Promise<{ id: string }>;
}

interface CompletedStep {
  stepen: number;
  mualimName: string;
  completedAt: string;
}

// GET /api/alumni/[id] - Dohvati pojedinacni alumni profil
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const alumni = await prisma.alumni.findUnique({
      where: { id },
      include: {
        organization: {
          select: {
            id: true,
            name: true,
            city: true,
            logo: true,
          },
        },
      },
    });

    if (!alumni) {
      return NextResponse.json({ error: 'Alumni nije pronadjen' }, { status: 404 });
    }

    // Izracunaj trajanje skolovanja
    const enrolledAt = new Date(alumni.enrolledAt);
    const graduatedAt = new Date(alumni.graduatedAt);
    const diffMs = graduatedAt.getTime() - enrolledAt.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const years = Math.floor(diffDays / 365);
    const months = Math.floor((diffDays % 365) / 30);

    let duration = '';
    if (years > 0) {
      duration += `${years} ${years === 1 ? 'godina' : years < 5 ? 'godine' : 'godina'}`;
    }
    if (months > 0) {
      if (duration) duration += ' i ';
      duration += `${months} ${months === 1 ? 'mjesec' : months < 5 ? 'mjeseca' : 'mjeseci'}`;
    }
    if (!duration) {
      duration = 'Manje od mjesec dana';
    }

    // Formatiraj completed steps
    const completedSteps = (alumni.completedSteps as unknown as CompletedStep[]).map((step) => ({
      ...step,
      stepenName: getStepenName(step.stepen),
    }));

    return NextResponse.json({
      ...alumni,
      duration,
      completedSteps,
    });
  } catch (error) {
    console.error('Greska pri dohvatanju alumni profila:', error);
    return NextResponse.json(
      { error: 'Greska pri dohvatanju alumni profila' },
      { status: 500 }
    );
  }
}

// DELETE /api/alumni/[id] - Obrisi alumni zapis (samo za moderatore)
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const alumni = await prisma.alumni.findUnique({
      where: { id },
    });

    if (!alumni) {
      return NextResponse.json({ error: 'Alumni nije pronadjen' }, { status: 404 });
    }

    await prisma.alumni.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: 'Alumni zapis uspjesno obrisan',
    });
  } catch (error) {
    console.error('Greska pri brisanju alumni zapisa:', error);
    return NextResponse.json(
      { error: 'Greska pri brisanju alumni zapisa' },
      { status: 500 }
    );
  }
}
