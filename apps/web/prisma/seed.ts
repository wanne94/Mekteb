/**
 * Prisma Seed Script
 *
 * Nova struktura: Lekcije direktno po stepenima (bez predmeta)
 *
 * Pokretanje: npm run prisma:seed
 */

import { PrismaClient, Prisma } from '../lib/generated/prisma';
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
// BOSANSKA IMENA ZA TEST PODATKE
// =============================================================================

const BOSANSKA_IMENA = {
  muska: ['Ahmed', 'Muhamed', 'Haris', 'Armin', 'Emir', 'Kenan', 'Adnan', 'Tarik',
          'Faruk', 'Anes', 'Hamza', 'Ibrahim', 'Jusuf', 'Selim', 'Omar', 'Adem',
          'Bakir', 'Enis', 'Faris', 'Mirza', 'Nedim', 'Sead', 'Aldin', 'Dino'],
  zenska: ['Amina', 'Aisha', 'Lejla', 'Merjem', 'Fatima', 'Sara', 'Zehra', 'Hana',
           'Dina', 'Lamija', 'Emina', 'Naida', 'Sumeja', 'Ajla', 'Azra', 'Belma',
           'Irma', 'Nura', 'Selma', 'Alma', 'Elma', 'Jasmina', 'Mediha', 'Samra'],
  prezimena: ['Kovacevic', 'Hadzic', 'Mujic', 'Ibrahimovic', 'Hasanovic', 'Delic',
              'Efendic', 'Fazlic', 'Causevic', 'Suljic', 'Alic', 'Sarajlic', 'Mahmutovic',
              'Beganovic', 'Ceric', 'Dizdarevic', 'Filipovic', 'Grabovica', 'Halilovic',
              'Imamovic', 'Jahic', 'Karic', 'Latic', 'Mesic', 'Nuhanovic', 'Omerovic']
};

// Helper funkcije za generisanje podataka
function getRandomName(isMale: boolean): string {
  const names = isMale ? BOSANSKA_IMENA.muska : BOSANSKA_IMENA.zenska;
  return names[Math.floor(Math.random() * names.length)];
}

function getRandomSurname(): string {
  return BOSANSKA_IMENA.prezimena[Math.floor(Math.random() * BOSANSKA_IMENA.prezimena.length)];
}

function getRandomDate(startYear: number, endYear: number): Date {
  const start = new Date(startYear, 0, 1);
  const end = new Date(endYear, 11, 31);
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

// Generise progress za dati stepen i procenat zavrsenosti
function generateProgress(stepen: number, percentComplete: number): Record<string, boolean> {
  const lessonCounts = { 1: 23, 2: 28, 3: 50, 4: 14 };
  const totalLessons = lessonCounts[stepen as keyof typeof lessonCounts] || 23;
  const completedCount = Math.floor((percentComplete / 100) * totalLessons);

  const progress: Record<string, boolean> = {};
  for (let i = 1; i <= totalLessons; i++) {
    progress[`lesson_s${stepen}_${i}`] = i <= completedCount;
  }
  return progress;
}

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
    // Skip mualims without organization_id
    if (!mualim.organization_id) {
      console.warn(`⚠️ Skipping mualim ${mualim.email}: no organization_id`);
      continue;
    }

    const orgId = mualim.organization_id;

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
          organizationId: orgId,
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
          organizationId: orgId,
          role: 'MUALIM',
        },
      });

      if (!membership) {
        membership = await prisma.organizationMembership.create({
          data: {
            userId: existingUser.id,
            organizationId: orgId,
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
        organizationId: orgId,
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
    // Skip parents without organization_id
    if (!parent.organization_id) {
      console.warn(`⚠️ Skipping parent ${parent.email}: no organization_id`);
      continue;
    }

    const orgId = parent.organization_id;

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
          organizationId: orgId,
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
          organizationId: orgId,
          role: 'PARENT',
        },
      });

      if (!membership) {
        membership = await prisma.organizationMembership.create({
          data: {
            userId: existingUser.id,
            organizationId: orgId,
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
        organizationId: orgId,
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
    // Skip students without organization_id
    if (!student.organization_id) {
      console.warn(`⚠️ Skipping student ${student.firstName} ${student.lastName}: no organization_id`);
      continue;
    }

    const orgId = student.organization_id;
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
          organizationId: orgId,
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
          organizationId: orgId,
          role: 'DIJETE',
        },
      });

      if (!membership) {
        membership = await prisma.organizationMembership.create({
          data: {
            userId: existingUser.id,
            organizationId: orgId,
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
        organizationId: orgId,
        firstName: student.firstName,
        lastName: student.lastName,
        parentName: student.parentName,
        dateOfBirth: new Date(student.dateOfBirth),
        phone: student.phone,
        stepen: student.stepen,
        progress: student.progress as unknown as Prisma.InputJsonValue,
        badges: (student.badges || []) as unknown as Prisma.InputJsonValue,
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
    // Skip razredi without organization_id
    if (!razred.organization_id) {
      console.warn(`⚠️ Skipping razred ${razred.naziv}: no organization_id`);
      continue;
    }

    const orgId = razred.organization_id;
    const mualim = mockMualims.find((m) => m.id === razred.mualimId);

    // Skip razredi without mualim (mualimId is required)
    if (!mualim) {
      console.warn(`⚠️ Skipping razred ${razred.naziv}: no mualim found`);
      continue;
    }

    const mualimDbId = `mualim_${mualim.id}`;

    await prisma.razred.upsert({
      where: { id: `razred_${razred.id}` },
      update: {},
      create: {
        id: `razred_${razred.id}`,
        organizationId: orgId,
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
    if (!student || !student.organization_id) {
      console.warn(`⚠️  Skipping message ${message.id} - missing student or organization`);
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
 * Seed Additional Mualims and Razredi (za org_1)
 */
async function seedAdditionalMualimsAndRazredi() {
  console.log('👨‍🏫 Seeding Additional Mualims and Razredi...');

  // Dodatni mualimi za org_1
  const additionalMualims = [
    { id: 'mualim_add_1', firstName: 'Ahmed', lastName: 'Efendic', email: 'ahmed.efendic@mekteb.ba', orgId: 'org_1' },
    { id: 'mualim_add_2', firstName: 'Merjem', lastName: 'Hasic', email: 'merjem.hasic@mekteb.ba', orgId: 'org_1' },
    { id: 'mualim_add_3', firstName: 'Kenan', lastName: 'Alic', email: 'kenan.alic@mekteb.ba', orgId: 'org_1' },
    { id: 'mualim_add_4', firstName: 'Amina', lastName: 'Delic', email: 'amina.delic@mekteb.ba', orgId: 'org_1' },
  ];

  for (const mualim of additionalMualims) {
    const passwordHash = await bcrypt.hash('password123', 10);

    // Kreiraj UserAccount
    const user = await prisma.userAccount.upsert({
      where: { email: mualim.email },
      update: {},
      create: {
        email: mualim.email,
        passwordHash,
        firstName: mualim.firstName,
        lastName: mualim.lastName,
        globalRole: 'USER',
        status: 'ACTIVE',
      },
    });

    // Kreiraj Membership
    const membership = await prisma.organizationMembership.upsert({
      where: { userId_organizationId: { userId: user.id, organizationId: mualim.orgId } },
      update: {},
      create: {
        userId: user.id,
        organizationId: mualim.orgId,
        role: 'MUALIM',
        status: 'ACTIVE',
      },
    });

    // Kreiraj Mualim
    await prisma.mualim.upsert({
      where: { id: mualim.id },
      update: {},
      create: {
        id: mualim.id,
        userId: user.id,
        membershipId: membership.id,
        organizationId: mualim.orgId,
        firstName: mualim.firstName,
        lastName: mualim.lastName,
        email: mualim.email,
      },
    });
  }

  console.log(`✅ Created ${additionalMualims.length} additional mualims`);

  // Dodatni razredi za org_1 - svi stepeni pokriveni
  const additionalRazredi = [
    { id: 'razred_add_1', naziv: 'Razred 1-A (Početnici)', stepen: 1, mualimId: 'mualim_add_1', orgId: 'org_1' },
    { id: 'razred_add_2', naziv: 'Razred 1-B (Početnici)', stepen: 1, mualimId: 'mualim_add_2', orgId: 'org_1' },
    { id: 'razred_add_3', naziv: 'Razred 2-A (Sufara)', stepen: 2, mualimId: 'mualim_add_1', orgId: 'org_1' },
    { id: 'razred_add_4', naziv: 'Razred 2-B (Sufara)', stepen: 2, mualimId: 'mualim_add_3', orgId: 'org_1' },
    { id: 'razred_add_5', naziv: 'Razred 3-A (Kur\'an)', stepen: 3, mualimId: 'mualim_add_2', orgId: 'org_1' },
    { id: 'razred_add_6', naziv: 'Razred 3-B (Kur\'an)', stepen: 3, mualimId: 'mualim_add_3', orgId: 'org_1' },
    { id: 'razred_add_7', naziv: 'Razred 4-A (Tedžvid)', stepen: 4, mualimId: 'mualim_add_4', orgId: 'org_1' },
    { id: 'razred_add_8', naziv: 'Razred 4-B (Tedžvid)', stepen: 4, mualimId: 'mualim_add_4', orgId: 'org_1' },
  ];

  for (const razred of additionalRazredi) {
    await prisma.razred.upsert({
      where: { id: razred.id },
      update: {},
      create: {
        id: razred.id,
        organizationId: razred.orgId,
        naziv: razred.naziv,
        stepen: razred.stepen,
        mualimId: razred.mualimId,
      },
    });
  }

  console.log(`✅ Created ${additionalRazredi.length} additional razredi`);

  // Dodaj ucenike u nove razrede
  const studentsPerRazred = [
    // Razred 1-A: novi ucenici stepen 1
    { razredId: 'razred_add_1', students: [
      { id: 'st_r1a_1', firstName: 'Amir', lastName: 'Kovacevic', stepen: 1, progress: 30 },
      { id: 'st_r1a_2', firstName: 'Lejla', lastName: 'Hadzic', stepen: 1, progress: 45 },
      { id: 'st_r1a_3', firstName: 'Haris', lastName: 'Mujic', stepen: 1, progress: 60 },
      { id: 'st_r1a_4', firstName: 'Sara', lastName: 'Ibrahimovic', stepen: 1, progress: 75 },
    ]},
    // Razred 1-B: novi ucenici stepen 1
    { razredId: 'razred_add_2', students: [
      { id: 'st_r1b_1', firstName: 'Emir', lastName: 'Hasanovic', stepen: 1, progress: 20 },
      { id: 'st_r1b_2', firstName: 'Amina', lastName: 'Delic', stepen: 1, progress: 40 },
      { id: 'st_r1b_3', firstName: 'Adnan', lastName: 'Efendic', stepen: 1, progress: 55 },
      { id: 'st_r1b_4', firstName: 'Merjem', lastName: 'Fazlic', stepen: 1, progress: 85 },
    ]},
    // Razred 2-A: ucenici stepen 2
    { razredId: 'razred_add_3', students: [
      { id: 'st_r2a_1', firstName: 'Tarik', lastName: 'Causevic', stepen: 2, progress: 25 },
      { id: 'st_r2a_2', firstName: 'Zehra', lastName: 'Suljic', stepen: 2, progress: 50 },
      { id: 'st_r2a_3', firstName: 'Armin', lastName: 'Alic', stepen: 2, progress: 70 },
    ]},
    // Razred 2-B: ucenici stepen 2
    { razredId: 'razred_add_4', students: [
      { id: 'st_r2b_1', firstName: 'Fatima', lastName: 'Sarajlic', stepen: 2, progress: 35 },
      { id: 'st_r2b_2', firstName: 'Omar', lastName: 'Mahmutovic', stepen: 2, progress: 60 },
      { id: 'st_r2b_3', firstName: 'Ajla', lastName: 'Beganovic', stepen: 2, progress: 80 },
    ]},
    // Razred 3-A: ucenici stepen 3
    { razredId: 'razred_add_5', students: [
      { id: 'st_r3a_1', firstName: 'Bakir', lastName: 'Ceric', stepen: 3, progress: 20 },
      { id: 'st_r3a_2', firstName: 'Dina', lastName: 'Dizdarevic', stepen: 3, progress: 45 },
      { id: 'st_r3a_3', firstName: 'Enis', lastName: 'Filipovic', stepen: 3, progress: 65 },
    ]},
    // Razred 3-B: ucenici stepen 3
    { razredId: 'razred_add_6', students: [
      { id: 'st_r3b_1', firstName: 'Faris', lastName: 'Grabovica', stepen: 3, progress: 30 },
      { id: 'st_r3b_2', firstName: 'Hana', lastName: 'Halilovic', stepen: 3, progress: 55 },
      { id: 'st_r3b_3', firstName: 'Irma', lastName: 'Imamovic', stepen: 3, progress: 75 },
    ]},
    // Razred 4-A: ucenici stepen 4
    { razredId: 'razred_add_7', students: [
      { id: 'st_r4a_1', firstName: 'Jusuf', lastName: 'Jahic', stepen: 4, progress: 40 },
      { id: 'st_r4a_2', firstName: 'Lamija', lastName: 'Karic', stepen: 4, progress: 70 },
      { id: 'st_r4a_3', firstName: 'Mirza', lastName: 'Latic', stepen: 4, progress: 90 },
    ]},
    // Razred 4-B: ucenici stepen 4
    { razredId: 'razred_add_8', students: [
      { id: 'st_r4b_1', firstName: 'Nura', lastName: 'Mesic', stepen: 4, progress: 25 },
      { id: 'st_r4b_2', firstName: 'Selim', lastName: 'Nuhanovic', stepen: 4, progress: 50 },
      { id: 'st_r4b_3', firstName: 'Azra', lastName: 'Omerovic', stepen: 4, progress: 100 },
    ]},
  ];

  let totalStudents = 0;
  for (const razredData of studentsPerRazred) {
    for (const student of razredData.students) {
      const email = `${student.firstName.toLowerCase()}.${student.lastName.toLowerCase()}.new@mekteb.ba`;
      const passwordHash = await bcrypt.hash('password123', 10);

      // Kreiraj UserAccount
      const user = await prisma.userAccount.upsert({
        where: { email },
        update: {},
        create: {
          email,
          passwordHash,
          firstName: student.firstName,
          lastName: student.lastName,
          globalRole: 'USER',
          status: 'ACTIVE',
        },
      });

      // Kreiraj Membership
      const membership = await prisma.organizationMembership.upsert({
        where: { userId_organizationId: { userId: user.id, organizationId: 'org_1' } },
        update: {},
        create: {
          userId: user.id,
          organizationId: 'org_1',
          role: 'DIJETE',
          status: 'ACTIVE',
        },
      });

      // Kreiraj Student
      await prisma.student.upsert({
        where: { id: student.id },
        update: {},
        create: {
          id: student.id,
          userId: user.id,
          membershipId: membership.id,
          organizationId: 'org_1',
          firstName: student.firstName,
          lastName: student.lastName,
          dateOfBirth: getRandomDate(2012, 2017),
          stepen: student.stepen,
          status: 'ACTIVE',
          progress: generateProgress(student.stepen, student.progress),
          badges: [],
        },
      });

      // Dodaj u razred
      await prisma.razredStudent.upsert({
        where: { razredId_studentId: { razredId: razredData.razredId, studentId: student.id } },
        update: {},
        create: {
          razredId: razredData.razredId,
          studentId: student.id,
        },
      });

      totalStudents++;
    }
  }

  console.log(`✅ Created ${totalStudents} students in new razredi`);
}

/**
 * Seed Additional Students (Aktivni sa razlicitim progresima)
 */
async function seedAdditionalStudents() {
  console.log('👦 Seeding Additional Students...');

  const additionalStudents = [
    // Stepen 1 - dodatni ucenici sa razlicitim progresima
    { id: 'add_s1_1', firstName: 'Adem', lastName: 'Beganovic', stepen: 1, progress: 25, orgId: 'org_1', razredId: 'razred_1' },
    { id: 'add_s1_2', firstName: 'Belma', lastName: 'Ceric', stepen: 1, progress: 50, orgId: 'org_1', razredId: 'razred_1' },
    { id: 'add_s1_3', firstName: 'Dino', lastName: 'Dizdarevic', stepen: 1, progress: 75, orgId: 'org_1', razredId: 'razred_1' },
    { id: 'add_s1_4', firstName: 'Elma', lastName: 'Filipovic', stepen: 1, progress: 100, orgId: 'org_1', razredId: 'razred_1' },

    // Stepen 2 - dodatni ucenici
    { id: 'add_s2_1', firstName: 'Faris', lastName: 'Grabovica', stepen: 2, progress: 20, orgId: 'org_1', razredId: 'razred_2' },
    { id: 'add_s2_2', firstName: 'Hana', lastName: 'Halilovic', stepen: 2, progress: 45, orgId: 'org_1', razredId: 'razred_2' },
    { id: 'add_s2_3', firstName: 'Irma', lastName: 'Imamovic', stepen: 2, progress: 70, orgId: 'org_1', razredId: 'razred_2' },
    { id: 'add_s2_4', firstName: 'Jusuf', lastName: 'Jahic', stepen: 2, progress: 90, orgId: 'org_1', razredId: 'razred_2' },

    // Stepen 3 - dodatni ucenici
    { id: 'add_s3_1', firstName: 'Kenan', lastName: 'Karic', stepen: 3, progress: 15, orgId: 'org_2', razredId: 'razred_3' },
    { id: 'add_s3_2', firstName: 'Lamija', lastName: 'Latic', stepen: 3, progress: 40, orgId: 'org_2', razredId: 'razred_3' },
    { id: 'add_s3_3', firstName: 'Mirza', lastName: 'Mesic', stepen: 3, progress: 65, orgId: 'org_2', razredId: 'razred_3' },
    { id: 'add_s3_4', firstName: 'Nura', lastName: 'Nuhanovic', stepen: 3, progress: 85, orgId: 'org_2', razredId: 'razred_3' },

    // Stepen 4 - dodatni ucenici
    { id: 'add_s4_1', firstName: 'Omar', lastName: 'Omerovic', stepen: 4, progress: 30, orgId: 'org_2', razredId: 'razred_4' },
    { id: 'add_s4_2', firstName: 'Selma', lastName: 'Suljic', stepen: 4, progress: 55, orgId: 'org_2', razredId: 'razred_4' },
    { id: 'add_s4_3', firstName: 'Tarik', lastName: 'Alic', stepen: 4, progress: 80, orgId: 'org_2', razredId: 'razred_4' },
    { id: 'add_s4_4', firstName: 'Azra', lastName: 'Hadzic', stepen: 4, progress: 100, orgId: 'org_2', razredId: 'razred_4' },
  ];

  for (const student of additionalStudents) {
    const email = `${student.firstName.toLowerCase()}.${student.lastName.toLowerCase()}@test.mekteb.ba`;
    const passwordHash = await bcrypt.hash('password123', 10);

    // Kreiraj UserAccount
    const user = await prisma.userAccount.upsert({
      where: { email },
      update: {},
      create: {
        email,
        passwordHash,
        firstName: student.firstName,
        lastName: student.lastName,
        globalRole: 'USER',
        status: 'ACTIVE',
      },
    });

    // Kreiraj Membership
    const membership = await prisma.organizationMembership.upsert({
      where: { userId_organizationId: { userId: user.id, organizationId: student.orgId } },
      update: {},
      create: {
        userId: user.id,
        organizationId: student.orgId,
        role: 'DIJETE',
        status: 'ACTIVE',
      },
    });

    // Kreiraj Student
    await prisma.student.upsert({
      where: { id: student.id },
      update: {},
      create: {
        id: student.id,
        userId: user.id,
        membershipId: membership.id,
        organizationId: student.orgId,
        firstName: student.firstName,
        lastName: student.lastName,
        dateOfBirth: getRandomDate(2012, 2017),
        stepen: student.stepen,
        status: 'ACTIVE',
        progress: generateProgress(student.stepen, student.progress),
        badges: [],
      },
    });

    // Dodaj u razred
    await prisma.razredStudent.upsert({
      where: { razredId_studentId: { razredId: student.razredId, studentId: student.id } },
      update: {},
      create: {
        razredId: student.razredId,
        studentId: student.id,
      },
    });
  }

  console.log(`✅ Created ${additionalStudents.length} additional students`);
}

/**
 * Seed Unassigned Students (Nesvrstani - bez razreda)
 */
async function seedUnassignedStudents() {
  console.log('👤 Seeding Unassigned Students...');

  const unassignedStudents = [
    // Stepen 1 - novi upisi
    { id: 'unsn_s1_1', firstName: 'Aldin', lastName: 'Kovacevic', stepen: 1, orgId: 'org_1' },
    { id: 'unsn_s1_2', firstName: 'Ajla', lastName: 'Mujic', stepen: 1, orgId: 'org_1' },
    { id: 'unsn_s1_3', firstName: 'Anes', lastName: 'Hasanovic', stepen: 1, orgId: 'org_1' },
    { id: 'unsn_s1_4', firstName: 'Amina', lastName: 'Delic', stepen: 1, orgId: 'org_2' },
    { id: 'unsn_s1_5', firstName: 'Bakir', lastName: 'Efendic', stepen: 1, orgId: 'org_2' },

    // Stepen 2 - zavrsili stepen 1, cekaju raspodjelu
    { id: 'unsn_s2_1', firstName: 'Nedim', lastName: 'Fazlic', stepen: 2, orgId: 'org_1' },
    { id: 'unsn_s2_2', firstName: 'Mediha', lastName: 'Causevic', stepen: 2, orgId: 'org_1' },
    { id: 'unsn_s2_3', firstName: 'Sead', lastName: 'Sarajlic', stepen: 2, orgId: 'org_2' },
    { id: 'unsn_s2_4', firstName: 'Samra', lastName: 'Mahmutovic', stepen: 2, orgId: 'org_2' },
    { id: 'unsn_s2_5', firstName: 'Emir', lastName: 'Beganovic', stepen: 2, orgId: 'org_2' },

    // Stepen 3 - zavrsili stepen 2, cekaju raspodjelu
    { id: 'unsn_s3_1', firstName: 'Naida', lastName: 'Ceric', stepen: 3, orgId: 'org_1' },
    { id: 'unsn_s3_2', firstName: 'Adnan', lastName: 'Dizdarevic', stepen: 3, orgId: 'org_1' },
    { id: 'unsn_s3_3', firstName: 'Zehra', lastName: 'Filipovic', stepen: 3, orgId: 'org_2' },
    { id: 'unsn_s3_4', firstName: 'Hamza', lastName: 'Grabovica', stepen: 3, orgId: 'org_2' },
    { id: 'unsn_s3_5', firstName: 'Sumeja', lastName: 'Halilovic', stepen: 3, orgId: 'org_2' },

    // Stepen 4 - zavrsili stepen 3, cekaju raspodjelu
    { id: 'unsn_s4_1', firstName: 'Ibrahim', lastName: 'Imamovic', stepen: 4, orgId: 'org_1' },
    { id: 'unsn_s4_2', firstName: 'Emina', lastName: 'Jahic', stepen: 4, orgId: 'org_1' },
    { id: 'unsn_s4_3', firstName: 'Faruk', lastName: 'Karic', stepen: 4, orgId: 'org_2' },
    { id: 'unsn_s4_4', firstName: 'Lejla', lastName: 'Latic', stepen: 4, orgId: 'org_2' },
    { id: 'unsn_s4_5', firstName: 'Selim', lastName: 'Mesic', stepen: 4, orgId: 'org_2' },
  ];

  for (const student of unassignedStudents) {
    const email = `${student.firstName.toLowerCase()}.${student.lastName.toLowerCase()}.unsn@test.mekteb.ba`;
    const passwordHash = await bcrypt.hash('password123', 10);

    // Kreiraj UserAccount
    const user = await prisma.userAccount.upsert({
      where: { email },
      update: {},
      create: {
        email,
        passwordHash,
        firstName: student.firstName,
        lastName: student.lastName,
        globalRole: 'USER',
        status: 'ACTIVE',
      },
    });

    // Kreiraj Membership
    const membership = await prisma.organizationMembership.upsert({
      where: { userId_organizationId: { userId: user.id, organizationId: student.orgId } },
      update: {},
      create: {
        userId: user.id,
        organizationId: student.orgId,
        role: 'DIJETE',
        status: 'ACTIVE',
      },
    });

    // Kreiraj Student (BEZ razreda - nesvrstani)
    await prisma.student.upsert({
      where: { id: student.id },
      update: {},
      create: {
        id: student.id,
        userId: user.id,
        membershipId: membership.id,
        organizationId: student.orgId,
        firstName: student.firstName,
        lastName: student.lastName,
        dateOfBirth: getRandomDate(2012, 2017),
        stepen: student.stepen,
        status: 'ACTIVE',
        progress: generateProgress(student.stepen, 0), // Prazan progress za novi stepen
        badges: [],
      },
    });

    // Za ucenike stepena 2, 3, 4 dodaj StepenCompletion za prethodne stepene
    if (student.stepen > 1) {
      for (let s = 1; s < student.stepen; s++) {
        await prisma.stepenCompletion.upsert({
          where: { studentId_stepen: { studentId: student.id, stepen: s } },
          update: {},
          create: {
            studentId: student.id,
            stepen: s,
            completedAt: getRandomDate(2022, 2024),
            verifiedBy: 'mualim_1',
            mualimName: 'Muhamed Efendic',
          },
        });
      }
    }
  }

  console.log(`✅ Created ${unassignedStudents.length} unassigned students`);
}

/**
 * Seed Alumni (Zavrseni ucenici)
 */
async function seedAlumni() {
  console.log('🎓 Seeding Alumni...');

  const alumniData = [
    // Zavrseni 2022
    { id: 'alumni_1', firstName: 'Amir', lastName: 'Kovacevic', orgId: 'org_1', graduatedYear: 2022, enrolledYear: 2018 },
    { id: 'alumni_2', firstName: 'Jasmina', lastName: 'Hadzic', orgId: 'org_1', graduatedYear: 2022, enrolledYear: 2019 },
    { id: 'alumni_3', firstName: 'Enis', lastName: 'Mujic', orgId: 'org_2', graduatedYear: 2022, enrolledYear: 2018 },

    // Zavrseni 2023
    { id: 'alumni_4', firstName: 'Alma', lastName: 'Ibrahimovic', orgId: 'org_1', graduatedYear: 2023, enrolledYear: 2019 },
    { id: 'alumni_5', firstName: 'Haris', lastName: 'Hasanovic', orgId: 'org_1', graduatedYear: 2023, enrolledYear: 2020 },
    { id: 'alumni_6', firstName: 'Sara', lastName: 'Delic', orgId: 'org_2', graduatedYear: 2023, enrolledYear: 2019 },
    { id: 'alumni_7', firstName: 'Armin', lastName: 'Efendic', orgId: 'org_2', graduatedYear: 2023, enrolledYear: 2020 },

    // Zavrseni 2024
    { id: 'alumni_8', firstName: 'Merjem', lastName: 'Fazlic', orgId: 'org_1', graduatedYear: 2024, enrolledYear: 2020 },
    { id: 'alumni_9', firstName: 'Kenan', lastName: 'Causevic', orgId: 'org_2', graduatedYear: 2024, enrolledYear: 2021 },
    { id: 'alumni_10', firstName: 'Fatima', lastName: 'Suljic', orgId: 'org_2', graduatedYear: 2024, enrolledYear: 2021 },
  ];

  const mualimNames = ['Hfz. Muhamed Efendic', 'Hfz. Ahmed Hasic', 'Mualim Kenan Alic', 'Mualima Amina Delic'];

  for (const alumni of alumniData) {
    // Generiraj completedSteps za sva 4 stepena
    const completedSteps = [];
    let currentDate = new Date(alumni.enrolledYear, 8, 1); // Pocetak skolske godine

    for (let s = 1; s <= 4; s++) {
      // Dodaj 8-12 mjeseci za svaki stepen
      currentDate = new Date(currentDate.getTime() + (8 + Math.random() * 4) * 30 * 24 * 60 * 60 * 1000);
      completedSteps.push({
        stepen: s,
        mualimName: mualimNames[s - 1] || mualimNames[0],
        completedAt: currentDate.toISOString(),
      });
    }

    await prisma.alumni.upsert({
      where: { id: alumni.id },
      update: {},
      create: {
        id: alumni.id,
        organizationId: alumni.orgId,
        firstName: alumni.firstName,
        lastName: alumni.lastName,
        dateOfBirth: getRandomDate(2005, 2012),
        city: alumni.orgId === 'org_1' ? 'Prizren' : 'Sarajevo',
        enrolledAt: new Date(alumni.enrolledYear, 8, 1),
        graduatedAt: new Date(alumni.graduatedYear, 5, 15),
        completedSteps,
        quizResults: [
          { quizTitle: 'Kviz Stepena 1', score: 80 + Math.floor(Math.random() * 20), maxScore: 100 },
          { quizTitle: 'Kviz Stepena 2', score: 75 + Math.floor(Math.random() * 25), maxScore: 100 },
          { quizTitle: 'Kviz Stepena 3', score: 70 + Math.floor(Math.random() * 30), maxScore: 100 },
          { quizTitle: 'Kviz Stepena 4', score: 85 + Math.floor(Math.random() * 15), maxScore: 100 },
        ],
        badges: ['ustrajnost', 'odlican_uspjeh'],
      },
    });
  }

  console.log(`✅ Created ${alumniData.length} alumni records`);
}

/**
 * Seed Mobile Test Users (Specifični korisnici za testiranje mobile app)
 */
async function seedMobileTestUsers() {
  console.log('📱 Seeding Mobile Test Users...');

  const passwordHash = await bcrypt.hash('password123', 10);
  const orgId = 'org_1';

  // ============================================
  // 1. Test Dijete (učenik)
  // ============================================
  const testDijeteEmail = 'test.dijete@mekteb.ba';

  // Kreiraj UserAccount za dijete
  const dijeteUser = await prisma.userAccount.upsert({
    where: { email: testDijeteEmail },
    update: {
      passwordHash,
      firstName: 'Test',
      lastName: 'Dijete',
      status: 'ACTIVE',
    },
    create: {
      email: testDijeteEmail,
      passwordHash,
      firstName: 'Test',
      lastName: 'Dijete',
      globalRole: 'USER',
      status: 'ACTIVE',
    },
  });

  // Kreiraj Membership za dijete
  const dijeteMembership = await prisma.organizationMembership.upsert({
    where: { userId_organizationId: { userId: dijeteUser.id, organizationId: orgId } },
    update: { status: 'ACTIVE', role: 'DIJETE' },
    create: {
      userId: dijeteUser.id,
      organizationId: orgId,
      role: 'DIJETE',
      status: 'ACTIVE',
    },
  });

  // ============================================
  // 2. Test Roditelj
  // ============================================
  const testRoditeljEmail = 'test.roditelj@mekteb.ba';

  // Kreiraj UserAccount za roditelja
  const roditeljUser = await prisma.userAccount.upsert({
    where: { email: testRoditeljEmail },
    update: {
      passwordHash,
      firstName: 'Test',
      lastName: 'Roditelj',
      status: 'ACTIVE',
    },
    create: {
      email: testRoditeljEmail,
      passwordHash,
      firstName: 'Test',
      lastName: 'Roditelj',
      phone: '+387 61 123 456',
      globalRole: 'USER',
      status: 'ACTIVE',
    },
  });

  // Kreiraj Membership za roditelja
  const roditeljMembership = await prisma.organizationMembership.upsert({
    where: { userId_organizationId: { userId: roditeljUser.id, organizationId: orgId } },
    update: { status: 'ACTIVE', role: 'PARENT' },
    create: {
      userId: roditeljUser.id,
      organizationId: orgId,
      role: 'PARENT',
      status: 'ACTIVE',
    },
  });

  // Kreiraj Parent profil za roditelja
  const testParent = await prisma.parent.upsert({
    where: { id: 'parent_test_mobile' },
    update: {
      firstName: 'Test',
      lastName: 'Roditelj',
      email: testRoditeljEmail,
    },
    create: {
      id: 'parent_test_mobile',
      userId: roditeljUser.id,
      membershipId: roditeljMembership.id,
      organizationId: orgId,
      firstName: 'Test',
      lastName: 'Roditelj',
      email: testRoditeljEmail,
      phone: '+387 61 123 456',
    },
  });

  // Nađi prvog mualima za org_1
  const mualim = await prisma.mualim.findFirst({
    where: { organizationId: orgId },
  });

  // Kreiraj Student profil za dijete (povezan sa test roditeljom)
  const testStudent = await prisma.student.upsert({
    where: { id: 'student_test_mobile' },
    update: {
      firstName: 'Test',
      lastName: 'Dijete',
      parentId: testParent.id,
      mualimId: mualim?.id,
    },
    create: {
      id: 'student_test_mobile',
      userId: dijeteUser.id,
      membershipId: dijeteMembership.id,
      organizationId: orgId,
      firstName: 'Test',
      lastName: 'Dijete',
      parentName: 'Test Roditelj',
      dateOfBirth: new Date('2015-05-15'),
      stepen: 2,
      status: 'ACTIVE',
      progress: generateProgress(2, 60), // 60% zavrseno na stepenu 2
      badges: ['ustrajnost'],
      parentId: testParent.id,
      mualimId: mualim?.id,
    },
  });

  // Dodaj test ucenika u razred (ako postoji razred_2)
  const razred2 = await prisma.razred.findUnique({ where: { id: 'razred_2' } });
  if (razred2) {
    await prisma.razredStudent.upsert({
      where: { razredId_studentId: { razredId: 'razred_2', studentId: testStudent.id } },
      update: {},
      create: {
        razredId: 'razred_2',
        studentId: testStudent.id,
      },
    });
  }

  // Dodaj LessonCompletion za neke lekcije (da se vidi napredak)
  if (mualim) {
    const completedLessons = ['lesson_s2_1', 'lesson_s2_2', 'lesson_s2_3', 'lesson_s2_4', 'lesson_s2_5'];
    for (const lessonId of completedLessons) {
      await prisma.lessonCompletion.upsert({
        where: { studentId_lessonId: { studentId: testStudent.id, lessonId } },
        update: {},
        create: {
          studentId: testStudent.id,
          lessonId,
          mualimId: mualim.id,
          razredId: razred2?.id,
          completedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        },
      });
    }
  }

  // Dodaj StepenCompletion za stepen 1 (test dijete je sada na stepenu 2)
  await prisma.stepenCompletion.upsert({
    where: { studentId_stepen: { studentId: testStudent.id, stepen: 1 } },
    update: {},
    create: {
      studentId: testStudent.id,
      stepen: 1,
      completedAt: new Date('2024-06-15'),
      verifiedBy: mualim?.id || 'mualim_1',
      mualimName: mualim ? `${mualim.firstName} ${mualim.lastName}` : 'Muhamed Efendic',
    },
  });

  // Dodaj neke StudentNote za test dijete
  if (mualim) {
    await prisma.studentNote.upsert({
      where: { id: 'note_test_mobile_1' },
      update: {},
      create: {
        id: 'note_test_mobile_1',
        organizationId: orgId,
        studentId: testStudent.id,
        mualimId: mualim.id,
        category: 'PROGRESS',
        content: 'Test dijete odlično napreduje u učenju arapskih slova. Posebno dobro poznaje harfove sa tačkama.',
        isPrivate: false,
        read: false,
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
    });

    await prisma.studentNote.upsert({
      where: { id: 'note_test_mobile_2' },
      update: {},
      create: {
        id: 'note_test_mobile_2',
        organizationId: orgId,
        studentId: testStudent.id,
        mualimId: mualim.id,
        category: 'BEHAVIOR',
        content: 'Redovno dolazi na nastavu i pokazuje veliku zainteresovanost za učenje.',
        isPrivate: false,
        read: true,
        createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      },
    });
  }

  // Dodaj odsustvo za test dijete (najavljeno za sutra)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);

  await prisma.odsustvo.upsert({
    where: { studentId_datum: { studentId: testStudent.id, datum: tomorrow } },
    update: {},
    create: {
      organizationId: orgId,
      studentId: testStudent.id,
      parentId: testParent.id,
      datum: tomorrow,
      razlog: 'Porodični razlozi',
      status: 'NAJAVLJENO',
    },
  });

  // Dodaj poruku od mualima ka roditelju
  if (mualim) {
    const mualimUser = await prisma.userAccount.findUnique({ where: { id: mualim.userId } });
    if (mualimUser) {
      await prisma.message.upsert({
        where: { id: 'msg_test_mobile_1' },
        update: {},
        create: {
          id: 'msg_test_mobile_1',
          organizationId: orgId,
          fromUserId: mualimUser.id,
          toUserId: roditeljUser.id,
          title: 'Napredak vašeg djeteta',
          content: 'Poštovani roditelju, htio sam vas obavijestiti da vaše dijete odlično napreduje u učenju. Posebno me raduje njegova ustrajnost i zainteresovanost za gradivo.',
          read: false,
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        },
      });
    }
  }

  console.log(`✅ Created mobile test users:`);
  console.log(`   📱 Dijete: ${testDijeteEmail} / password123`);
  console.log(`   📱 Roditelj: ${testRoditeljEmail} / password123`);
  console.log(`   🏫 Organizacija: org_1 (Mekteb Prizren)`);
}

/**
 * Seed Quizzes (Kvizovi sa pitanjima i pokusajima)
 */
async function seedQuizzes() {
  console.log('📝 Seeding Quizzes...');

  // Provjeri da li postoje razredi i mualimi
  const razred1 = await prisma.razred.findUnique({ where: { id: 'razred_1' } });
  const razred2 = await prisma.razred.findUnique({ where: { id: 'razred_2' } });
  const mualim1 = await prisma.mualim.findFirst({ where: { organizationId: 'org_1' } });

  if (!razred1 || !razred2 || !mualim1) {
    console.log('⚠️  Skipping quizzes - missing razred or mualim');
    return;
  }

  const POINTS_PER_QUESTION = 5; // 5 bodova po pitanju
  const TOTAL_QUESTIONS = 5;
  const MAX_SCORE = POINTS_PER_QUESTION * TOTAL_QUESTIONS; // 25 bodova max

  const quizzes = [
    {
      id: 'quiz_1',
      title: 'Kviz: Osnove Islama',
      description: 'Test znanja iz osnova islama za I stepen',
      orgId: 'org_1',
      razredId: 'razred_1',
      mualimId: mualim1.id,
      questions: [
        { text: 'Koliko ima islamskih ruknova?', options: ['3', '4', '5', '6'], correct: 2 },
        { text: 'Koliko ima imanskih ruknova?', options: ['4', '5', '6', '7'], correct: 2 },
        { text: 'Koji je prvi stub islama?', options: ['Namaz', 'Zekat', 'Sehadet', 'Post'], correct: 2 },
        { text: 'Koliko rekata ima sabah namaz?', options: ['2', '3', '4', '5'], correct: 0 },
        { text: 'Koliko farzova ima abdest?', options: ['3', '4', '5', '6'], correct: 1 },
      ],
    },
    {
      id: 'quiz_2',
      title: 'Kviz: Arapska slova',
      description: 'Test poznavanja arapskih slova za II stepen',
      orgId: 'org_1',
      razredId: 'razred_2',
      mualimId: mualim1.id,
      questions: [
        { text: 'Koliko slova ima arapski alfabet?', options: ['26', '28', '30', '32'], correct: 1 },
        { text: 'Koje je prvo slovo arapskog alfabeta?', options: ['Ba', 'Elif', 'Ta', 'Tha'], correct: 1 },
        { text: 'Koje slovo se cita kao "Dzim"?', options: ['ج', 'ح', 'خ', 'د'], correct: 0 },
        { text: 'Koje slovo ima tacku ispod?', options: ['Ba', 'Ta', 'Nun', 'Ya'], correct: 0 },
        { text: 'Koje slovo se zove "Mim"?', options: ['ن', 'م', 'ل', 'ك'], correct: 1 },
      ],
    },
  ];

  for (const quiz of quizzes) {
    // Kreiraj kviz
    await prisma.quiz.upsert({
      where: { id: quiz.id },
      update: {},
      create: {
        id: quiz.id,
        organizationId: quiz.orgId,
        mualimId: quiz.mualimId,
        razredId: quiz.razredId,
        title: quiz.title,
        description: quiz.description,
        timePerQuestion: 30,
        maxAttempts: 3,
        isActive: true,
      },
    });

    // Kreiraj pitanja (5 bodova po pitanju)
    for (let i = 0; i < quiz.questions.length; i++) {
      const q = quiz.questions[i];
      await prisma.quizQuestion.upsert({
        where: { id: `${quiz.id}_q${i + 1}` },
        update: {},
        create: {
          id: `${quiz.id}_q${i + 1}`,
          quizId: quiz.id,
          questionText: q.text,
          type: 'MULTIPLE_CHOICE',
          options: q.options,
          correctAnswer: q.correct,
          points: POINTS_PER_QUESTION,
          orderIndex: i + 1,
        },
      });
    }
  }

  // Kreiraj pokusaje za rang listu - svi ucenici iz razreda 1
  const studentsRazred1 = await prisma.student.findMany({
    where: { organizationId: 'org_1' },
    include: { razredStudents: true },
  });

  const razred1Students = studentsRazred1.filter(s =>
    s.razredStudents.some(rs => rs.razredId === 'razred_1')
  );

  // Rang lista rezultata (razliciti rezultati za svakog ucenika)
  const scoreDistribution = [25, 25, 20, 20, 15, 15, 10, 10, 5]; // razliciti rezultati

  for (let idx = 0; idx < razred1Students.length; idx++) {
    const student = razred1Students[idx];
    const attemptId = `attempt_${student.id}_quiz_1`;
    const targetScore = scoreDistribution[idx % scoreDistribution.length];
    const correctCount = targetScore / POINTS_PER_QUESTION;

    await prisma.quizAttempt.upsert({
      where: { id: attemptId },
      update: {},
      create: {
        id: attemptId,
        quizId: 'quiz_1',
        studentId: student.id,
        startedAt: new Date(Date.now() - (7 + idx) * 24 * 60 * 60 * 1000),
        completedAt: new Date(Date.now() - (7 + idx) * 24 * 60 * 60 * 1000 + 10 * 60 * 1000),
        totalScore: targetScore,
        maxScore: MAX_SCORE,
        status: 'COMPLETED',
      },
    });

    // Kreiraj odgovore
    for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
      const isCorrect = i <= correctCount;
      await prisma.quizAnswer.upsert({
        where: { attemptId_questionId: { attemptId, questionId: `quiz_1_q${i}` } },
        update: {},
        create: {
          attemptId,
          questionId: `quiz_1_q${i}`,
          selectedAnswer: isCorrect ? (i - 1) : ((i + 1) % 4),
          isCorrect,
          pointsEarned: isCorrect ? POINTS_PER_QUESTION : 0,
        },
      });
    }
  }

  // Isto za razred 2
  const razred2Students = studentsRazred1.filter(s =>
    s.razredStudents.some(rs => rs.razredId === 'razred_2')
  );

  for (let idx = 0; idx < razred2Students.length; idx++) {
    const student = razred2Students[idx];
    const attemptId = `attempt_${student.id}_quiz_2`;
    const targetScore = scoreDistribution[(idx + 2) % scoreDistribution.length];
    const correctCount = targetScore / POINTS_PER_QUESTION;

    await prisma.quizAttempt.upsert({
      where: { id: attemptId },
      update: {},
      create: {
        id: attemptId,
        quizId: 'quiz_2',
        studentId: student.id,
        startedAt: new Date(Date.now() - (5 + idx) * 24 * 60 * 60 * 1000),
        completedAt: new Date(Date.now() - (5 + idx) * 24 * 60 * 60 * 1000 + 12 * 60 * 1000),
        totalScore: targetScore,
        maxScore: MAX_SCORE,
        status: 'COMPLETED',
      },
    });

    for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
      const isCorrect = i <= correctCount;
      await prisma.quizAnswer.upsert({
        where: { attemptId_questionId: { attemptId, questionId: `quiz_2_q${i}` } },
        update: {},
        create: {
          attemptId,
          questionId: `quiz_2_q${i}`,
          selectedAnswer: isCorrect ? (i - 1) : ((i + 1) % 4),
          isCorrect,
          pointsEarned: isCorrect ? POINTS_PER_QUESTION : 0,
        },
      });
    }
  }

  console.log(`✅ Created ${quizzes.length} quizzes with ${razred1Students.length + razred2Students.length} quiz attempts`);
}

/**
 * Seed Student Notes
 */
async function seedStudentNotes() {
  console.log('📝 Seeding Student Notes...');

  for (const note of mockNotes) {
    // Skip notes without organization_id
    if (!note.organization_id) {
      console.warn(`⚠️ Skipping note ${note.id}: no organization_id`);
      continue;
    }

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

    // 11. Additional Mualims and Razredi (8 novih razreda za org_1)
    await seedAdditionalMualimsAndRazredi();

    // 12. Additional Students (aktivni sa razlicitim progresima)
    await seedAdditionalStudents();

    // 13. Unassigned Students (nesvrstani)
    await seedUnassignedStudents();

    // 14. Alumni (zavrseni ucenici)
    await seedAlumni();

    // 15. Quizzes (kvizovi sa pitanjima i pokusajima)
    await seedQuizzes();

    // 16. Mobile Test Users (specifični korisnici za testiranje mobile app)
    await seedMobileTestUsers();

    console.log('\n✅ Database seed completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - Organizations: ${mockOrganizations.length}`);
    console.log(`   - User Accounts: ${mockUserAccounts.length} + dodatni`);
    console.log(`   - Memberships: ${mockMemberships.length} + dodatni`);
    console.log(`   - Mualims: ${mockMualims.length} + 4 dodatnih = 9 ukupno`);
    console.log(`   - Parents: ${mockParents.length}`);
    console.log(`   - Students: ${mockStudents.length} + 16 + 26 u novim razredima + 20 nesvrstanih`);
    console.log(`   - Lessons: 115 (I:23, II:28, III:50, IV:14)`);
    console.log(`   - Razredi: ${mockRazredi.length} + 8 novih = 16 ukupno`);
    console.log(`   - Messages: ${mockMessages.length}`);
    console.log(`   - Student Notes: ${mockNotes.length}`);
    console.log(`   - Alumni: 10`);
    console.log(`   - Quizzes: 2 (with questions and attempts)`);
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
