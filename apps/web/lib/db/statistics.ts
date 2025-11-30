import { prisma } from "../prisma";
import { getNextClassDate } from "../utils";

/**
 * Get organization statistics
 */
export async function getOrganizationStats(organizationId: string) {
  try {
    const [
      totalStudents,
      totalMualims,
      totalParents,
      totalRazredi,
      totalCompletions,
    ] = await Promise.all([
      prisma.student.count({ where: { organizationId } }),
      prisma.mualim.count({ where: { organizationId } }),
      prisma.parent.count({ where: { organizationId } }),
      prisma.razred.count({ where: { organizationId } }),
      prisma.subjectCompletion.count({
        where: {
          student: { organizationId },
        },
      }),
    ]);

    // Get students grouped by stepen
    const studentsByStepen = await prisma.student.groupBy({
      by: ['stepen'],
      where: { organizationId },
      _count: { id: true },
    });

    // Get completions by grade
    const completionsByGrade = await prisma.subjectCompletion.groupBy({
      by: ['grade'],
      where: {
        student: { organizationId },
      },
      _count: { id: true },
    });

    return {
      totalStudents,
      totalMualims,
      totalParents,
      totalRazredi,
      totalCompletions,
      studentsByStepen: studentsByStepen.map(s => ({
        stepen: s.stepen,
        count: s._count.id,
      })),
      completionsByGrade: completionsByGrade.map(c => ({
        grade: c.grade,
        count: c._count.id,
      })),
    };
  } catch (error) {
    throw error;
  }
}

/**
 * Get mualim statistics
 */
export async function getMualimStats(mualimId: string) {
  try {
    const [totalStudents, totalRazredi, totalCompletions] = await Promise.all([
      prisma.student.count({ where: { mualimId } }),
      prisma.razred.count({ where: { mualimId } }),
      prisma.subjectCompletion.count({ where: { mualimId } }),
    ]);

    // Get students grouped by stepen
    const studentsByStepen = await prisma.student.groupBy({
      by: ['stepen'],
      where: { mualimId },
      _count: { id: true },
    });

    // Get recent completions
    const recentCompletions = await prisma.subjectCompletion.findMany({
      where: { mualimId },
      include: {
        student: true,
        subject: true,
      },
      orderBy: { completedAt: 'desc' },
      take: 10,
    });

    // Get completions by grade
    const completionsByGrade = await prisma.subjectCompletion.groupBy({
      by: ['grade'],
      where: { mualimId },
      _count: { id: true },
    });

    // Get active razredi with student counts
    const razrediWithCounts = await prisma.razred.findMany({
      where: { mualimId },
      include: {
        _count: {
          select: { razredStudents: true },
        },
      },
    });

    return {
      totalStudents,
      totalRazredi,
      totalCompletions,
      studentsByStepen: studentsByStepen.map(s => ({
        stepen: s.stepen,
        count: s._count.id,
      })),
      recentCompletions,
      completionsByGrade: completionsByGrade.map(c => ({
        grade: c.grade,
        count: c._count.id,
      })),
      razrediWithCounts: razrediWithCounts.map(r => ({
        id: r.id,
        naziv: r.naziv,
        stepen: r.stepen,
        studentCount: r._count.razredStudents,
      })),
    };
  } catch (error) {
    throw error;
  }
}

/**
 * Get student statistics
 */
export async function getStudentStats(studentId: string) {
  try {
    const student = await prisma.student.findUnique({
      where: { id: studentId },
      include: {
        subjectCompletions: {
          include: {
            subject: true,
            mualim: true,
          },
          orderBy: { completedAt: 'desc' },
        },
        razredStudents: {
          include: {
            razred: true,
          },
        },
        studentNotes: {
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
      },
    });

    if (!student) {
      return null;
    }

    // Calculate average grade
    const completions = student.subjectCompletions;
    let averageScore = 0;
    if (completions.length > 0) {
      const totalScore = completions.reduce((sum, c) => sum + c.finalScore, 0);
      averageScore = totalScore / completions.length;
    }

    // Count grades
    const gradeDistribution = {
      ODLICAN: 0,
      VRLO_DOBAR: 0,
      DOBAR: 0,
      DOVOLJAN: 0,
    };

    completions.forEach(c => {
      gradeDistribution[c.grade]++;
    });

    return {
      student: {
        id: student.id,
        firstName: student.firstName,
        lastName: student.lastName,
        stepen: student.stepen,
      },
      totalCompletions: completions.length,
      averageScore,
      gradeDistribution,
      recentCompletions: completions.slice(0, 5),
      currentRazredi: student.razredStudents.map(rs => rs.razred),
      recentNotes: student.studentNotes,
    };
  } catch (error) {
    throw error;
  }
}

/**
 * Get subject statistics for an organization
 */
export async function getSubjectStats(organizationId: string, subjectId?: string) {
  try {
    const where = subjectId
      ? {
          subjectId,
          student: { organizationId },
        }
      : {
          student: { organizationId },
        };

    const completions = await prisma.subjectCompletion.findMany({
      where,
      include: {
        subject: true,
        student: true,
      },
    });

    // Group by subject
    type CompletionWithSubject = typeof completions[number];
    const subjectGroups = completions.reduce((acc, c) => {
      const key = c.subjectId;
      if (!acc[key]) {
        acc[key] = {
          subjectId: c.subjectId,
          subjectName: c.subject.name,
          completions: [] as CompletionWithSubject[],
        };
      }
      acc[key].completions.push(c);
      return acc;
    }, {} as Record<string, { subjectId: string; subjectName: string; completions: CompletionWithSubject[] }>);

    // Calculate stats for each subject
    const stats = Object.values(subjectGroups).map(group => {
      const totalCompletions = group.completions.length;
      const avgScore = group.completions.reduce((sum, c) => sum + c.finalScore, 0) / totalCompletions;

      const gradeDistribution = {
        ODLICAN: 0,
        VRLO_DOBAR: 0,
        DOBAR: 0,
        DOVOLJAN: 0,
      };

      group.completions.forEach(c => {
        gradeDistribution[c.grade]++;
      });

      return {
        subjectId: group.subjectId,
        subjectName: group.subjectName,
        totalCompletions,
        averageScore: Math.round(avgScore * 100) / 100,
        gradeDistribution,
      };
    });

    return stats;
  } catch (error) {
    throw error;
  }
}

/**
 * Get absence statistics for next class (next Sunday)
 * @param organizationId - Organization ID
 * @param mualimId - Optional: Filter by mualim's classes only
 */
export async function getOdsustvaStats(organizationId: string, mualimId?: string) {
  try {
    const nextClassDate = getNextClassDate();

    // Get razredi (filtered by mualim if provided)
    const razrediWhere = mualimId
      ? { organizationId, mualimId }
      : { organizationId };

    const razredi = await prisma.razred.findMany({
      where: razrediWhere,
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
      },
    });

    // Get all student IDs from these razredi
    const allStudentIds = new Set<string>();
    razredi.forEach(razred => {
      razred.razredStudents.forEach(rs => {
        allStudentIds.add(rs.studentId);
      });
    });

    // Get odsustva for next class date
    const odsustva = await prisma.odsustvo.findMany({
      where: {
        organizationId,
        datum: nextClassDate,
        studentId: { in: Array.from(allStudentIds) },
      },
      include: {
        student: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    // Create a map of studentId to odsustvo
    const odsustvoMap = new Map(odsustva.map(o => [o.studentId, o]));

    // Build stats per razred
    const poRazredima = razredi.map(razred => {
      const studentiURazredu = razred.razredStudents.map(rs => rs.student);
      const ukupnoUcenika = studentiURazredu.length;

      const odsustvaURazredu = studentiURazredu
        .filter(s => odsustvoMap.has(s.id))
        .map(s => {
          const odsustvo = odsustvoMap.get(s.id)!;
          return {
            studentId: s.id,
            studentName: `${s.firstName} ${s.lastName}`,
            razlog: odsustvo.razlog,
          };
        });

      return {
        razredId: razred.id,
        razredNaziv: razred.naziv,
        ukupnoUcenika,
        odsutnih: odsustvaURazredu.length,
        dolazi: ukupnoUcenika - odsustvaURazredu.length,
        odsustva: odsustvaURazredu,
      };
    });

    // Calculate totals
    const ukupnoUcenika = allStudentIds.size;
    const odsutnih = odsustva.length;

    return {
      nextClassDate: nextClassDate.toISOString(),
      total: {
        ukupnoUcenika,
        odsutnih,
        dolazi: ukupnoUcenika - odsutnih,
      },
      poRazredima,
    };
  } catch (error) {
    throw error;
  }
}
