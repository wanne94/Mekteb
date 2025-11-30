/**
 * Skripta za popravku userId vrijednosti u students tabeli
 *
 * Mapira studente na odgovarajuće user_X ID-jeve iz user_accounts tabele
 *
 * Pokretanje: npx ts-node temp/fix-student-userids.ts
 */

import { PrismaClient } from '../lib/generated/prisma';

const prisma = new PrismaClient();

// Mapiranje: student_id -> user_id (na osnovu mock podataka)
// user_10 i user_11 su djeca od user_5 (Mustafa Mahmutovic)
// user_12 i user_13 su djeca od user_6 (Hasan Softić)
// user_14 je dijete od user_7 (Kemal Hodžić)
// user_15 i user_16 su djeca od user_8 (Adnan Begić)
// user_17, user_18 i user_19 su djeca od user_9 (Emin/Faruk Hasić)

const studentUserMapping: Record<string, string> = {
  // Student 1 = Ahmed Mahmutovic (dijete Mustafe = user_5) -> user_10
  'student_1': 'user_10',
  // Student 2 = Aisha Mahmutovic (dijete Mustafe) -> user_11
  'student_2': 'user_11', // vec ispravno: user_11 -> Lejla Hodžić u seed-u
  // Student 3 = Emir Softić (dijete Hasana = user_6) -> user_12
  'student_3': 'user_12',
  // Student 4 = Amina Softić (dijete Hasana) -> user_13
  'student_4': 'user_17', // vec ispravno kao user_17
  // Student 5 = Lejla Hodžić (dijete Kemala = user_7) -> user_14
  'student_5': 'user_11', // vec ispravno
  // Student 6 = Amar Begić (dijete Adnana = user_8) -> user_15
  'student_6': 'user_15',
  // Student 7 = Sara Begić (dijete Adnana) -> user_16
  'student_7': 'user_13', // vec ispravno
  // Student 8 = Tarik Hasić (dijete Faruka = user_9) -> user_17
  'student_8': 'user_17',
  // Student 9 = Hana Kurtović -> user_18
  'student_9': 'user_18',
  // Student 10 = Dina Kurtović -> user_19
  'student_10': 'user_19',
};

async function fixStudentUserIds() {
  console.log('🔧 Fixing student user IDs...\n');

  for (const [studentId, userId] of Object.entries(studentUserMapping)) {
    // Provjeri da li user postoji
    const user = await prisma.userAccount.findUnique({
      where: { id: userId },
    });

    if (!user) {
      console.log(`⚠️ User ${userId} ne postoji, preskačem ${studentId}`);
      continue;
    }

    // Dohvati trenutnog studenta
    const student = await prisma.student.findUnique({
      where: { id: studentId },
    });

    if (!student) {
      console.log(`⚠️ Student ${studentId} ne postoji, preskačem`);
      continue;
    }

    if (student.userId === userId) {
      console.log(`✓ ${studentId} već ima ispravan userId: ${userId}`);
      continue;
    }

    // Ažuriraj studenta
    await prisma.student.update({
      where: { id: studentId },
      data: { userId },
    });

    console.log(`✅ Ažuriran ${studentId} (${student.firstName} ${student.lastName}): ${student.userId} -> ${userId}`);
  }

  console.log('\n✅ Done!');
}

fixStudentUserIds()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
