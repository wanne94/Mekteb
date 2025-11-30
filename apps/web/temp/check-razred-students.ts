import { PrismaClient } from '../lib/generated/prisma';

const prisma = new PrismaClient();

async function main() {
  console.log('=== Provjera RazredStudent tabele ===\n');

  // 1. Provjeri koliko ima razreda
  const razredi = await prisma.razred.findMany({
    include: {
      mualim: true,
      razredStudents: {
        include: {
          student: true
        }
      }
    }
  });

  console.log(`Ukupno razreda: ${razredi.length}\n`);

  for (const razred of razredi) {
    console.log(`Razred: ${razred.naziv} (ID: ${razred.id})`);
    console.log(`  Mualim: ${razred.mualim.firstName} ${razred.mualim.lastName}`);
    console.log(`  Broj učenika: ${razred.razredStudents.length}`);

    if (razred.razredStudents.length > 0) {
      console.log('  Učenici:');
      for (const rs of razred.razredStudents) {
        console.log(`    - ${rs.student.firstName} ${rs.student.lastName}`);
      }
    } else {
      console.log('  (Nema upisanih učenika)');
    }
    console.log();
  }

  // 2. Provjeri koliko ima studenata ukupno
  const studenti = await prisma.student.findMany();
  console.log(`\nUkupno studenata u bazi: ${studenti.length}`);

  // 3. Provjeri RazredStudent tabelu direktno
  const razredStudents = await prisma.razredStudent.findMany();
  console.log(`Ukupno zapisa u razred_students tabeli: ${razredStudents.length}`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
