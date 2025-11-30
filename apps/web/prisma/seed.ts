/**
 * Prisma Seed Script
 *
 * Nova struktura: Lekcije direktno po stepenima (bez predmeta)
 *
 * Pokretanje: npm run prisma:seed
 */

import { PrismaClient } from '../lib/generated/prisma';
import { organizations as mockOrganizations } from '../../../packages/shared/src/data/multitenancy/organizations';
import { userAccounts as mockUserAccounts } from '../../../packages/shared/src/data/multitenancy/users';
import { organizationMemberships as mockMemberships } from '../../../packages/shared/src/data/multitenancy/memberships';
import { students as mockStudents } from '../../../packages/shared/src/data/students';
import { mualims as mockMualims } from '../../../packages/shared/src/data/mualims';
import { parents as mockParents } from '../../../packages/shared/src/data/parents';
import { razredi as mockRazredi } from '../../../packages/shared/src/data/razredi';
import { messages as mockMessages } from '../../../packages/shared/src/data/messages';
import { studentNotes as mockNotes } from '../../../packages/shared/src/data/notes';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// =============================================================================
// LEKCIJE PO STEPENIMA (115 ukupno)
// =============================================================================

const LESSONS_BY_STEPEN = {
  // I Stepen - Osnove (23 lekcije)
  1: [
    'Šehadet i njegovo značenje',
    'Fatiha',
    'Sura Ihlas',
    'Sura Felek',
    'Sura Nas',
    'Sura Leheb',
    'Sura EnNasr',
    'Sura Kevser',
    'Sura El Asr',
    'Sura Fil',
    'Sura Kurejš',
    'Sura Maun',
    'Islamski ruknovi',
    'Imanski ruknovi',
    'Abdest - Farzovi',
    'Abdest - Sunneti',
    'Ezan',
    'Ikamet',
    'Sabah namaz',
    'Podne namaz',
    'Ikindija namaz',
    'Akšam namaz',
    'Jacija namaz',
  ],

  // II Stepen - Sufara (28 slova)
  2: [
    'Elif - ا',
    'Ba - ب',
    'Ta - ت',
    'Tha - ث',
    'Džim - ج',
    'Ha - ح',
    'Kha - خ',
    'Dal - د',
    'Zal - ذ',
    'Ra - ر',
    'Za - ز',
    'Sin - س',
    'Šin - ش',
    'Sad - ص',
    'Dad - ض',
    "Ta' - ط",
    "Za' - ظ",
    'Ain - ع',
    'Ghain - غ',
    'Fa - ف',
    'Kaf - ق',
    'Kef - ك',
    'Lam - ل',
    'Mim - م',
    'Nun - ن',
    'Vav - و',
    'Ha - ه',
    'Hemze - ء',
  ],

  // III Stepen - Kur'an (50 stranica)
  3: Array.from({ length: 50 }, (_, i) => `Stranica ${i + 1}`),

  // IV Stepen - Tedžvid (14 pravila)
  4: [
    'Izgovor harfova (makharidž)',
    'Sifati harfova',
    'Gunna',
    'Idgham',
    'Ikhfa',
    'Iqlab',
    'Izhar',
    'Medovi (kratki i dugi)',
    'Vukuf i ibtida (stajanje i početak)',
    'Pravila tenvina i nun sâkina',
    'Pravila mim sâkina',
    'Teška i laka slova (tafhim i tarqiq)',
    'Pravila vezana za ra i lam',
    'Pravila stajanja (vakf) i početka (ibtida)',
  ],
};

/**
 * Seed Organizations
 */
async function seedOrganizations() {
  console.log('🏢 Seeding Organizations...');

  for (const org of mockOrganizations) {
    await prisma.organization.upsert({
      where: { id: org.id },
      update: {},
      create: {
        id: org.id,
        name: org.name,
        slug: org.slug,
        city: org.city,
        country: org.country,
        address: org.address,
        phone: org.phone,
        email: org.email,
        logo: org.logo,
        website: org.website,
        status: org.status === 'active' ? 'ACTIVE' : org.status === 'suspended' ? 'SUSPENDED' : 'INACTIVE',
        settings: org.settings,
        createdAt: new Date(org.created_at),
        updatedAt: new Date(org.updated_at),
      },
    });
  }

  console.log(`✅ Created ${mockOrganizations.length} organizations`);
}

/**
 * Seed User Accounts
 */
async function seedUserAccounts() {
  console.log('👤 Seeding User Accounts...');

  for (const user of mockUserAccounts) {
    const passwordHash = await bcrypt.hash(user.password, 10);

    await prisma.userAccount.upsert({
      where: { id: user.id },
      update: {},
      create: {
        id: user.id,
        email: user.email,
        passwordHash: passwordHash,
        firstName: user.first_name,
        lastName: user.last_name,
        phone: user.phone,
        avatarUrl: user.avatar_url,
        globalRole: user.global_role === 'super_admin' ? 'SUPER_ADMIN' : 'USER',
        status: user.status === 'active' ? 'ACTIVE' : 'SUSPENDED',
        createdAt: new Date(user.created_at),
        updatedAt: new Date(user.updated_at),
      },
    });
  }

  console.log(`✅ Created ${mockUserAccounts.length} user accounts`);
}

/**
 * Seed Organization Memberships
 */
async function seedMemberships() {
  console.log('🔗 Seeding Organization Memberships...');

  for (const membership of mockMemberships) {
    await prisma.organizationMembership.upsert({
      where: { id: membership.id },
      update: {},
      create: {
        id: membership.id,
        userId: membership.user_id,
        organizationId: membership.organization_id,
        role: membership.role.toUpperCase() as 'MODERATOR' | 'MUALIM' | 'PARENT' | 'DIJETE',
        status: membership.status === 'active' ? 'ACTIVE' : 'SUSPENDED',
        metadata: membership.metadata || {},
        joinedAt: new Date(membership.joined_at),
      },
    });
  }

  console.log(`✅ Created ${mockMemberships.length} memberships`);
}

/**
 * Seed Mualims (Teachers)
 */
async function seedMualims() {
  console.log('👨‍🏫 Seeding Mualims...');

  for (const mualim of mockMualims) {
    let existingUser = await prisma.userAccount.findUnique({
      where: { email: mualim.email },
    });

    let userId: string;
    let membershipId: string;

    if (!existingUser) {
      const passwordHash = await bcrypt.hash('password123', 10);
      const newUser = await prisma.userAccount.create({
        data: {
          email: mualim.email,
          passwordHash: passwordHash,
          firstName: mualim.firstName,
          lastName: mualim.lastName,
          phone: mualim.phone,
          globalRole: 'USER',
          status: 'ACTIVE',
        },
      });

      userId = newUser.id;

      const membership = await prisma.organizationMembership.create({
        data: {
          userId: newUser.id,
          organizationId: mualim.organization_id,
          role: 'MUALIM',
          status: 'ACTIVE',
        },
      });

      membershipId = membership.id;
    } else {
      userId = existingUser.id;

      let membership = await prisma.organizationMembership.findFirst({
        where: {
          userId: existingUser.id,
          organizationId: mualim.organization_id,
          role: 'MUALIM',
        },
      });

      if (!membership) {
        membership = await prisma.organizationMembership.create({
          data: {
            userId: existingUser.id,
            organizationId: mualim.organization_id,
            role: 'MUALIM',
            status: 'ACTIVE',
          },
        });
      }

      membershipId = membership.id;
    }

    await prisma.mualim.upsert({
      where: { id: `mualim_${mualim.id}` },
      update: {},
      create: {
        id: `mualim_${mualim.id}`,
        userId: userId,
        membershipId: membershipId,
        organizationId: mualim.organization_id,
        firstName: mualim.firstName,
        lastName: mualim.lastName,
        email: mualim.email,
        phone: mualim.phone,
      },
    });
  }

  console.log(`✅ Created ${mockMualims.length} mualims`);
}

/**
 * Seed Parents
 */
async function seedParents() {
  console.log('👪 Seeding Parents...');

  for (const parent of mockParents) {
    let existingUser = await prisma.userAccount.findUnique({
      where: { email: parent.email },
    });

    let userId: string;
    let membershipId: string;

    if (!existingUser) {
      const passwordHash = await bcrypt.hash('password123', 10);
      const newUser = await prisma.userAccount.create({
        data: {
          email: parent.email,
          passwordHash: passwordHash,
          firstName: parent.firstName,
          lastName: parent.lastName,
          phone: parent.phone,
          globalRole: 'USER',
          status: 'ACTIVE',
        },
      });

      userId = newUser.id;

      const membership = await prisma.organizationMembership.create({
        data: {
          userId: newUser.id,
          organizationId: parent.organization_id,
          role: 'PARENT',
          status: 'ACTIVE',
        },
      });

      membershipId = membership.id;
    } else {
      userId = existingUser.id;

      let membership = await prisma.organizationMembership.findFirst({
        where: {
          userId: existingUser.id,
          organizationId: parent.organization_id,
          role: 'PARENT',
        },
      });

      if (!membership) {
        membership = await prisma.organizationMembership.create({
          data: {
            userId: existingUser.id,
            organizationId: parent.organization_id,
            role: 'PARENT',
            status: 'ACTIVE',
          },
        });
      }

      membershipId = membership.id;
    }

    await prisma.parent.upsert({
      where: { id: `parent_${parent.id}` },
      update: {},
      create: {
        id: `parent_${parent.id}`,
        userId: userId,
        membershipId: membershipId,
        organizationId: parent.organization_id,
        firstName: parent.firstName,
        lastName: parent.lastName,
        email: parent.email,
        phone: parent.phone,
      },
    });
  }

  console.log(`✅ Created ${mockParents.length} parents`);
}

/**
 * Seed Students
 */
async function seedStudents() {
  console.log('👦 Seeding Students...');

  for (const student of mockStudents) {
    const email = `${student.firstName.toLowerCase()}.${student.lastName.toLowerCase()}@mekteb.ba`;

    let existingUser = await prisma.userAccount.findUnique({
      where: { email: email },
    });

    let userId: string;
    let membershipId: string;

    if (!existingUser) {
      const passwordHash = await bcrypt.hash('password123', 10);
      const newUser = await prisma.userAccount.create({
        data: {
          email: email,
          passwordHash: passwordHash,
          firstName: student.firstName,
          lastName: student.lastName,
          phone: student.phone,
          globalRole: 'USER',
          status: 'ACTIVE',
        },
      });

      userId = newUser.id;

      const membership = await prisma.organizationMembership.create({
        data: {
          userId: newUser.id,
          organizationId: student.organization_id,
          role: 'DIJETE',
          status: 'ACTIVE',
        },
      });

      membershipId = membership.id;
    } else {
      userId = existingUser.id;

      let membership = await prisma.organizationMembership.findFirst({
        where: {
          userId: existingUser.id,
          organizationId: student.organization_id,
          role: 'DIJETE',
        },
      });

      if (!membership) {
        membership = await prisma.organizationMembership.create({
          data: {
            userId: existingUser.id,
            organizationId: student.organization_id,
            role: 'DIJETE',
            status: 'ACTIVE',
          },
        });
      }

      membershipId = membership.id;
    }

    const parent = mockParents.find((p) => p.id === student.parentId);
    const parentDbId = parent ? `parent_${parent.id}` : undefined;

    const mualim = mockMualims.find((m) => m.id === student.mualimId);
    const mualimDbId = mualim ? `mualim_${mualim.id}` : undefined;

    await prisma.student.upsert({
      where: { id: `student_${student.id}` },
      update: {},
      create: {
        id: `student_${student.id}`,
        userId: userId,
        membershipId: membershipId,
        organizationId: student.organization_id,
        firstName: student.firstName,
        lastName: student.lastName,
        parentName: student.parentName,
        dateOfBirth: new Date(student.dateOfBirth),
        phone: student.phone,
        stepen: student.stepen,
        progress: student.progress,
        badges: student.badges || [],
        notes: student.notes || '',
        parentId: parentDbId,
        mualimId: mualimDbId,
      },
    });
  }

  console.log(`✅ Created ${mockStudents.length} students`);
}

/**
 * Seed Lessons (Nova struktura - direktno po stepenima)
 */
async function seedLessons() {
  console.log('📚 Seeding Lessons...');

  let totalLessons = 0;

  for (const [stepenStr, lessons] of Object.entries(LESSONS_BY_STEPEN)) {
    const stepen = parseInt(stepenStr);

    for (let i = 0; i < lessons.length; i++) {
      const lessonId = `lesson_s${stepen}_${i + 1}`;

      await prisma.lesson.upsert({
        where: { id: lessonId },
        update: {},
        create: {
          id: lessonId,
          stepen: stepen,
          title: lessons[i],
          orderIndex: i + 1,
        },
      });

      totalLessons++;
    }
  }

  console.log(`✅ Created ${totalLessons} lessons across 4 stepeni`);
}

/**
 * Seed Razredi (Classes)
 */
async function seedRazredi() {
  console.log('🏫 Seeding Razredi...');

  for (const razred of mockRazredi) {
    const mualim = mockMualims.find((m) => m.id === razred.mualimId);
    const mualimDbId = mualim ? `mualim_${mualim.id}` : null;

    await prisma.razred.upsert({
      where: { id: `razred_${razred.id}` },
      update: {},
      create: {
        id: `razred_${razred.id}`,
        organizationId: razred.organization_id,
        naziv: razred.naziv,
        stepen: razred.stepen,
        mualimId: mualimDbId,
        createdAt: new Date(razred.createdAt),
      },
    });

    // Kreiraj RazredStudent relacije
    for (const studentId of razred.studentIds) {
      const studentDbId = `student_${studentId}`;

      await prisma.razredStudent.upsert({
        where: {
          razredId_studentId: {
            razredId: `razred_${razred.id}`,
            studentId: studentDbId,
          },
        },
        update: {},
        create: {
          razredId: `razred_${razred.id}`,
          studentId: studentDbId,
          enrolledAt: new Date(razred.createdAt),
        },
      });
    }
  }

  console.log(`✅ Created ${mockRazredi.length} razredi`);
}

/**
 * Seed Messages
 */
async function seedMessages() {
  console.log('💬 Seeding Messages...');

  for (const message of mockMessages) {
    let senderUserId: string | undefined;
    let receiverUserId: string | undefined;

    if (message.senderType === 'parent') {
      const parent = mockParents.find((p) => p.id === message.senderId);
      if (parent) {
        const userAccount = mockUserAccounts.find((u) => u.email === parent.email);
        senderUserId = userAccount?.id;
      }
    } else if (message.senderType === 'mualim') {
      const mualim = mockMualims.find((m) => m.id === message.senderId);
      if (mualim) {
        const userAccount = mockUserAccounts.find((u) => u.email === mualim.email);
        senderUserId = userAccount?.id;
      }
    }

    if (message.receiverType === 'parent') {
      const parent = mockParents.find((p) => p.id === message.receiverId);
      if (parent) {
        const userAccount = mockUserAccounts.find((u) => u.email === parent.email);
        receiverUserId = userAccount?.id;
      }
    } else if (message.receiverType === 'mualim') {
      const mualim = mockMualims.find((m) => m.id === message.receiverId);
      if (mualim) {
        const userAccount = mockUserAccounts.find((u) => u.email === mualim.email);
        receiverUserId = userAccount?.id;
      }
    }

    if (!senderUserId || !receiverUserId) {
      console.warn(`⚠️  Skipping message ${message.id} - missing sender or receiver`);
      continue;
    }

    const student = mockStudents.find((s) => s.id === message.studentId);
    if (!student) {
      console.warn(`⚠️  Skipping message ${message.id} - missing student`);
      continue;
    }

    await prisma.message.upsert({
      where: { id: `message_${message.id}` },
      update: {},
      create: {
        id: `message_${message.id}`,
        organizationId: student.organization_id,
        fromUserId: senderUserId,
        toUserId: receiverUserId,
        title: message.subject,
        content: message.content,
        read: message.read,
        createdAt: new Date(message.createdAt),
      },
    });
  }

  console.log(`✅ Created messages`);
}

/**
 * Seed Student Notes
 */
async function seedStudentNotes() {
  console.log('📝 Seeding Student Notes...');

  for (const note of mockNotes) {
    const studentDbId = `student_${note.studentId}`;
    const mualimDbId = `mualim_${note.mualimId}`;

    await prisma.studentNote.upsert({
      where: { id: `note_${note.id}` },
      update: {},
      create: {
        id: `note_${note.id}`,
        organizationId: note.organization_id,
        studentId: studentDbId,
        mualimId: mualimDbId,
        category: note.category.toUpperCase() as 'BEHAVIOR' | 'PROGRESS' | 'GENERAL',
        content: note.content,
        isPrivate: note.isPrivate,
        read: note.read,
        createdAt: new Date(note.createdAt),
      },
    });
  }

  console.log(`✅ Created ${mockNotes.length} student notes`);
}

/**
 * Main seed function
 */
async function main() {
  console.log('🌱 Starting database seed...\n');

  try {
    // 1. Organizations
    await seedOrganizations();

    // 2. User Accounts
    await seedUserAccounts();

    // 3. Memberships
    await seedMemberships();

    // 4. Mualims
    await seedMualims();

    // 5. Parents
    await seedParents();

    // 6. Students
    await seedStudents();

    // 7. Lessons (nova struktura - direktno po stepenima)
    await seedLessons();

    // 8. Razredi
    await seedRazredi();

    // 9. Messages
    await seedMessages();

    // 10. Student Notes
    await seedStudentNotes();

    console.log('\n✅ Database seed completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - Organizations: ${mockOrganizations.length}`);
    console.log(`   - User Accounts: ${mockUserAccounts.length}`);
    console.log(`   - Memberships: ${mockMemberships.length}`);
    console.log(`   - Mualims: ${mockMualims.length}`);
    console.log(`   - Parents: ${mockParents.length}`);
    console.log(`   - Students: ${mockStudents.length}`);
    console.log(`   - Lessons: 115 (I:23, II:28, III:50, IV:14)`);
    console.log(`   - Razredi: ${mockRazredi.length}`);
    console.log(`   - Messages: ${mockMessages.length}`);
    console.log(`   - Student Notes: ${mockNotes.length}`);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
