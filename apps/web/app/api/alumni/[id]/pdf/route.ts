import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { jsPDF } from 'jspdf';
import { getStepenName } from '@/lib/utils/progress';
import { formatDateStandard } from '@/lib/utils/dateUtils';

interface RouteParams {
  params: Promise<{ id: string }>;
}

interface CompletedStep {
  stepen: number;
  mualimName: string;
  completedAt: string;
}

// GET /api/alumni/[id]/pdf - Generiši PDF svjedočanstvo
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const alumni = await prisma.alumni.findUnique({
      where: { id },
      include: {
        organization: {
          select: {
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

    // Izračunaj trajanje školovanja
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

    // Kreiraj PDF
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let y = 30;

    // Header - Naziv mekteba
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    const orgName = alumni.organization.name.toUpperCase();
    doc.text(orgName, pageWidth / 2, y, { align: 'center' });
    y += 8;

    if (alumni.organization.city) {
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.text(alumni.organization.city, pageWidth / 2, y, { align: 'center' });
      y += 15;
    } else {
      y += 10;
    }

    // Linija
    doc.setLineWidth(0.5);
    doc.line(margin, y, pageWidth - margin, y);
    y += 20;

    // Naslov
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('SVJEDOCANSTVO', pageWidth / 2, y, { align: 'center' });
    y += 8;

    doc.setFontSize(14);
    doc.setFont('helvetica', 'normal');
    doc.text('o zavrsenom mektebskom obrazovanju', pageWidth / 2, y, { align: 'center' });
    y += 25;

    // Podaci o učeniku
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');

    // Ime i prezime
    doc.text('Ucenik/ca:', margin, y);
    doc.setFont('helvetica', 'bold');
    doc.text(`${alumni.firstName} ${alumni.lastName}`, margin + 35, y);
    y += 10;

    // Datum rođenja
    doc.setFont('helvetica', 'normal');
    if (alumni.dateOfBirth) {
      doc.text('Datum rodjenja:', margin, y);
      doc.text(
        formatDateStandard(alumni.dateOfBirth),
        margin + 35,
        y
      );
      y += 10;
    }

    // Mjesto
    if (alumni.city) {
      doc.text('Mjesto:', margin, y);
      doc.text(alumni.city, margin + 35, y);
      y += 10;
    }

    y += 10;

    // Period školovanja
    doc.text('Uspjesno je zavrsio/la mektebsko obrazovanje', margin, y);
    y += 10;

    doc.text('Period skolovanja:', margin, y);
    const enrolledStr = formatDateStandard(enrolledAt);
    const graduatedStr = formatDateStandard(graduatedAt);
    doc.text(`${enrolledStr} - ${graduatedStr}`, margin + 40, y);
    y += 8;

    doc.text(`(${duration})`, margin + 40, y);
    y += 20;

    // Završeni stepeni
    doc.setFont('helvetica', 'bold');
    doc.text('ZAVRSENI STEPENI:', margin, y);
    y += 10;

    doc.setFont('helvetica', 'normal');
    const completedSteps = alumni.completedSteps as unknown as CompletedStep[];

    for (const step of completedSteps) {
      const stepenName = getStepenName(step.stepen);
      const completedDate = formatDateStandard(step.completedAt);

      // Checkmark i naziv stepena
      doc.text(`[x] ${stepenName}`, margin + 5, y);
      y += 6;

      // Mualim i datum
      doc.setFontSize(10);
      doc.text(`    Mualim: ${step.mualimName}`, margin + 5, y);
      y += 5;
      doc.text(`    Zavrseno: ${completedDate}`, margin + 5, y);
      doc.setFontSize(12);
      y += 12;
    }

    y += 10;

    // Datum izdavanja
    doc.text(
      `Datum izdavanja: ${formatDateStandard(graduatedAt)}`,
      margin,
      y
    );
    y += 30;

    // Potpisi
    const signatureY = y;
    const signatureWidth = 50;

    // Lijevi potpis
    doc.line(margin, signatureY, margin + signatureWidth, signatureY);
    doc.setFontSize(10);
    doc.text('Potpis mualima', margin + signatureWidth / 2, signatureY + 5, {
      align: 'center',
    });

    // Desni potpis
    doc.line(
      pageWidth - margin - signatureWidth,
      signatureY,
      pageWidth - margin,
      signatureY
    );
    doc.text(
      'Pecat mekteba',
      pageWidth - margin - signatureWidth / 2,
      signatureY + 5,
      { align: 'center' }
    );

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(128);
    doc.text(
      'Ovaj dokument je generisan elektronski.',
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );

    // Generiši PDF buffer
    const pdfBuffer = Buffer.from(doc.output('arraybuffer'));

    // Vrati PDF kao response
    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="svjedocanstvo-${alumni.firstName}-${alumni.lastName}.pdf"`,
      },
    });
  } catch (error) {
    console.error('Greska pri generisanju PDF-a:', error);
    return NextResponse.json(
      { error: 'Greska pri generisanju PDF-a' },
      { status: 500 }
    );
  }
}
