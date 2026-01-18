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
// MAPIRANJE DEMO KORISNIKA NA STUDENTE
// =============================================================================
// Ovo omogućava da demo korisnici (ahmed.dijete@demo.ba) budu povezani
// sa Student recordima umjesto kreiranja novih korisnika
const DEMO_USER_TO_STUDENT: Record<number, string> = {
  5: 'user_9',   // Ahmed Kovačević → ahmed.dijete@demo.ba
  1: 'user_10',  // Lejla Kovačević → lejla.dijete@demo.ba
  9: 'user_11',  // Selma Hodžić → selma.dijete@demo.ba
  6: 'user_12',  // Emir Softić → emir.dijete@demo.ba
  2: 'user_13',  // Sara Softić → sara.dijete@demo.ba
  10: 'user_14', // Nejra Begić → nejra.dijete@demo.ba
  3: 'user_15',  // Haris Begić → haris.dijete@demo.ba
  11: 'user_16', // Lamija Mujić → lamija.dijete@demo.ba
  7: 'user_17',  // Faruk Mujić → faruk.dijete@demo.ba
  4: 'user_18',  // Amina Čolić → amina.dijete@demo.ba
  8: 'user_19',  // Dino Hasanović → dino.dijete@demo.ba
};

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

    // Provjeri da li ovaj student ima mapiranog demo korisnika
    const demoUserId = DEMO_USER_TO_STUDENT[student.id];

    let userId: string;
    let membershipId: string;

    if (demoUserId) {
      // Koristi demo korisnika iz users.ts
      const demoUser = await prisma.userAccount.findUnique({
        where: { id: demoUserId },
      });

      if (demoUser) {
        userId = demoUser.id;
        console.log(`   ↳ Koristim demo korisnika ${demoUser.email} za ${student.firstName} ${student.lastName}`);

        // Provjeri/kreiraj membership za demo korisnika
        let membership = await prisma.organizationMembership.findFirst({
          where: {
            userId: demoUser.id,
            organizationId: orgId,
            role: 'DIJETE',
          },
        });

        if (!membership) {
          membership = await prisma.organizationMembership.create({
            data: {
              userId: demoUser.id,
              organizationId: orgId,
              role: 'DIJETE',
              status: 'ACTIVE',
            },
          });
        }

        membershipId = membership.id;
      } else {
        // Demo korisnik ne postoji, preskoci
        console.warn(`⚠️ Demo korisnik ${demoUserId} ne postoji za ${student.firstName} ${student.lastName}`);
        continue;
      }
    } else {
      // Nema demo korisnika, kreiraj novog korisnika sa @mekteb.ba emailom
      const email = `${student.firstName.toLowerCase()}.${student.lastName.toLowerCase()}@mekteb.ba`;

      let existingUser = await prisma.userAccount.findUnique({
        where: { email: email },
      });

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
    }

    const parent = mockParents.find((p) => p.id === student.parentId);
    const parentDbId = parent ? `parent_${parent.id}` : undefined;

    const mualim = mockMualims.find((m) => m.id === student.mualimId);
    const mualimDbId = mualim ? `mualim_${mualim.id}` : undefined;

    await prisma.student.upsert({
      where: { id: `student_${student.id}` },
      update: {
        // Ažuriraj userId ako se promijenio (npr. sada koristi demo korisnika)
        userId: userId,
        membershipId: membershipId,
      },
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
    { id: 'add_s3_1', firstName: 'Kenan', lastName: 'Karic', stepen: 3, progress: 15, orgId: 'org_1', razredId: 'razred_3' },
    { id: 'add_s3_2', firstName: 'Lamija', lastName: 'Latic', stepen: 3, progress: 40, orgId: 'org_1', razredId: 'razred_3' },
    { id: 'add_s3_3', firstName: 'Mirza', lastName: 'Mesic', stepen: 3, progress: 65, orgId: 'org_1', razredId: 'razred_3' },
    { id: 'add_s3_4', firstName: 'Nura', lastName: 'Nuhanovic', stepen: 3, progress: 85, orgId: 'org_1', razredId: 'razred_3' },

    // Stepen 4 - dodatni ucenici
    { id: 'add_s4_1', firstName: 'Omar', lastName: 'Omerovic', stepen: 4, progress: 30, orgId: 'org_1', razredId: 'razred_4' },
    { id: 'add_s4_2', firstName: 'Selma', lastName: 'Suljic', stepen: 4, progress: 55, orgId: 'org_1', razredId: 'razred_4' },
    { id: 'add_s4_3', firstName: 'Tarik', lastName: 'Alic', stepen: 4, progress: 80, orgId: 'org_1', razredId: 'razred_4' },
    { id: 'add_s4_4', firstName: 'Azra', lastName: 'Hadzic', stepen: 4, progress: 100, orgId: 'org_1', razredId: 'razred_4' },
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
    { id: 'unsn_s1_4', firstName: 'Amina', lastName: 'Delic', stepen: 1, orgId: 'org_1' },
    { id: 'unsn_s1_5', firstName: 'Bakir', lastName: 'Efendic', stepen: 1, orgId: 'org_1' },

    // Stepen 2 - zavrsili stepen 1, cekaju raspodjelu
    { id: 'unsn_s2_1', firstName: 'Nedim', lastName: 'Fazlic', stepen: 2, orgId: 'org_1' },
    { id: 'unsn_s2_2', firstName: 'Mediha', lastName: 'Causevic', stepen: 2, orgId: 'org_1' },
    { id: 'unsn_s2_3', firstName: 'Sead', lastName: 'Sarajlic', stepen: 2, orgId: 'org_1' },
    { id: 'unsn_s2_4', firstName: 'Samra', lastName: 'Mahmutovic', stepen: 2, orgId: 'org_1' },
    { id: 'unsn_s2_5', firstName: 'Emir', lastName: 'Beganovic', stepen: 2, orgId: 'org_1' },

    // Stepen 3 - zavrsili stepen 2, cekaju raspodjelu
    { id: 'unsn_s3_1', firstName: 'Naida', lastName: 'Ceric', stepen: 3, orgId: 'org_1' },
    { id: 'unsn_s3_2', firstName: 'Adnan', lastName: 'Dizdarevic', stepen: 3, orgId: 'org_1' },
    { id: 'unsn_s3_3', firstName: 'Zehra', lastName: 'Filipovic', stepen: 3, orgId: 'org_1' },
    { id: 'unsn_s3_4', firstName: 'Hamza', lastName: 'Grabovica', stepen: 3, orgId: 'org_1' },
    { id: 'unsn_s3_5', firstName: 'Sumeja', lastName: 'Halilovic', stepen: 3, orgId: 'org_1' },

    // Stepen 4 - zavrsili stepen 3, cekaju raspodjelu
    { id: 'unsn_s4_1', firstName: 'Ibrahim', lastName: 'Imamovic', stepen: 4, orgId: 'org_1' },
    { id: 'unsn_s4_2', firstName: 'Emina', lastName: 'Jahic', stepen: 4, orgId: 'org_1' },
    { id: 'unsn_s4_3', firstName: 'Faruk', lastName: 'Karic', stepen: 4, orgId: 'org_1' },
    { id: 'unsn_s4_4', firstName: 'Lejla', lastName: 'Latic', stepen: 4, orgId: 'org_1' },
    { id: 'unsn_s4_5', firstName: 'Selim', lastName: 'Mesic', stepen: 4, orgId: 'org_1' },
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
            verifiedById: 'mualim_1',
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
    { id: 'alumni_3', firstName: 'Enis', lastName: 'Mujic', orgId: 'org_1', graduatedYear: 2022, enrolledYear: 2018 },

    // Zavrseni 2023
    { id: 'alumni_4', firstName: 'Alma', lastName: 'Ibrahimovic', orgId: 'org_1', graduatedYear: 2023, enrolledYear: 2019 },
    { id: 'alumni_5', firstName: 'Haris', lastName: 'Hasanovic', orgId: 'org_1', graduatedYear: 2023, enrolledYear: 2020 },
    { id: 'alumni_6', firstName: 'Sara', lastName: 'Delic', orgId: 'org_1', graduatedYear: 2023, enrolledYear: 2019 },
    { id: 'alumni_7', firstName: 'Armin', lastName: 'Efendic', orgId: 'org_1', graduatedYear: 2023, enrolledYear: 2020 },

    // Zavrseni 2024
    { id: 'alumni_8', firstName: 'Merjem', lastName: 'Fazlic', orgId: 'org_1', graduatedYear: 2024, enrolledYear: 2020 },
    { id: 'alumni_9', firstName: 'Kenan', lastName: 'Causevic', orgId: 'org_1', graduatedYear: 2024, enrolledYear: 2021 },
    { id: 'alumni_10', firstName: 'Fatima', lastName: 'Suljic', orgId: 'org_1', graduatedYear: 2024, enrolledYear: 2021 },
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
        city: 'Prizren',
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
      verifiedById: mualim?.id || 'mualim_1',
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
    {
      id: 'quiz_3',
      title: 'Kviz: Namaz',
      description: 'Test znanja o namazu i njegovim uvjetima',
      orgId: 'org_1',
      razredId: 'razred_2',
      mualimId: mualim1.id,
      questions: [
        { text: 'Koliko farz-namaza ima u toku dana?', options: ['3', '4', '5', '6'], correct: 2 },
        { text: 'Koji je uvjet za valjanost namaza?', options: ['Hadžluk', 'Čistoća', 'Post', 'Sadaka'], correct: 1 },
        { text: 'Koliko rekata ima podne namaz?', options: ['2', '3', '4', '5'], correct: 2 },
        { text: 'Šta znači "kıble"?', options: ['Smjer ka Mekki', 'Smjer ka istoku', 'Smjer ka zapadu', 'Smjer ka sjeveru'], correct: 0 },
        { text: 'Koliko farzova ima namaz?', options: ['5', '6', '7', '8'], correct: 1 },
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
 * Seed Learning Materials (Tekstualni opisi za svaku lekciju)
 */
async function seedLearningMaterials() {
  console.log('📖 Seeding Learning Materials...');

  // Tekstualni opisi za I Stepen lekcije
  const stepenOneDescriptions: Record<string, string> = {
    'Šehadet i njegovo značenje': 'Šehadet je islamska izjava vjere koja glasi: "Ešhedu en la ilahe illallah ve ešhedu enne Muhammeden abduhu ve resuluhu" - Svjedočim da nema boga osim Allaha i svjedočim da je Muhammed Njegov rob i poslanik. Ovo je prvi i najvažniji stub islama.',
    'Fatiha': 'Sura El-Fatiha (Otvaranje) je prva sura u Kur\'anu i najčešće učena sura u namazu. Sastoji se od 7 ajeta i naziva se "Majka Kur\'ana" (Ummul-Kitab).',
    'Sura Ihlas': 'Sura El-Ihlas govori o Allahovoj jednoći (tevhid). "Reci: On je Allah - Jedan! Allah je utočište svakom! Nije rodio i rođen nije, i niko Mu ravan nije!"',
    'Sura Felek': 'Sura El-Felek je zaštitna sura u kojoj tražimo utočište kod Gospodara zore od zla onoga što je On stvorio.',
    'Sura Nas': 'Sura En-Nas je zaštitna sura u kojoj tražimo utočište kod Gospodara ljudi od zla šejtana.',
    'Sura Leheb': 'Sura El-Leheb (Plamen) govori o Ebu Lehebu, Poslanikovom amidži koji je bio žestoki protivnik islama.',
    'Sura EnNasr': 'Sura En-Nasr (Pomoć) objavljena je pred kraj Poslanikovog života i govori o Allahovoj pomoći i pobjedi.',
    'Sura Kevser': 'Sura El-Kevser je najkraća sura u Kur\'anu. Kevser znači "obilno dobro" - rijeka u Džennetu.',
    'Sura El Asr': 'Sura El-Asr govori o vremenu i čovjekovom gubitku, osim onih koji vjeruju i čine dobra djela.',
    'Sura Fil': 'Sura El-Fil govori o godini slona kada je Ebrehe pokušao srušiti Ka\'bu, a Allah ga uništio pticama.',
    'Sura Kurejš': 'Sura Kurejš govori o plemenu Kurejš i njihovim trgovačkim putovanjima ljeti i zimi.',
    'Sura Maun': 'Sura El-Maun govori o onima koji negiraju Sudnji dan i ne pomažu siromašne.',
    'Islamski ruknovi': 'Pet stubova islama: 1. Šehadet (svjedočenje), 2. Namaz (molitva), 3. Zekat (obavezna milostinja), 4. Post (Ramazan), 5. Hadž (hodočašće).',
    'Imanski ruknovi': 'Šest stubova imana: 1. Vjerovanje u Allaha, 2. Meleke, 3. Knjige, 4. Poslanike, 5. Sudnji dan, 6. Kader (sudbinu).',
    'Abdest - Farzovi': 'Četiri farza abdesta: 1. Pranje lica, 2. Pranje ruku do lakata, 3. Potiranje glave, 4. Pranje nogu do članaka.',
    'Abdest - Sunneti': 'Sunneti abdesta uključuju: Bismilu, pranje šaka, misvak, ispiranje usta i nosa, potiranje ušiju, pranje između prstiju.',
    'Ezan': 'Ezan je poziv na namaz koji se uči pet puta dnevno. Riječi ezana pozivaju vjernike na molitvu i uspjeh.',
    'Ikamet': 'Ikamet se uči neposredno prije početka namaza. Sličan je ezanu ali kraći i dodaje se "Kad kametis-salah".',
    'Sabah namaz': 'Sabah namaz ima 4 rekata: 2 sunneta i 2 farza. Klanja se od zore do izlaska sunca.',
    'Podne namaz': 'Podne namaz ima 10 rekata: 4 sunneta, 4 farza i 2 sunneta. Klanja se kada sunce prođe zenit.',
    'Ikindija namaz': 'Ikindija namaz ima 8 rekata: 4 sunneta i 4 farza. Klanja se poslijepodne.',
    'Akšam namaz': 'Akšam namaz ima 5 rekata: 3 farza i 2 sunneta. Klanja se nakon zalaska sunca.',
    'Jacija namaz': 'Jacija namaz ima 13 rekata: 4 sunneta, 4 farza, 2 sunneta, 3 vitra. Klanja se noću.',
  };

  // Tekstualni opisi za II Stepen (arapska slova)
  const stepenTwoDescriptions: Record<string, string> = {
    'Elif - ا': 'Elif je prvo slovo arapskog alfabeta. Izgovara se kao dugi vokal "a". Nema spojeve - uvijek stoji samostalno.',
    'Ba - ب': 'Ba je slovo sa jednom tačkom ispod. Izgovara se kao "b". Ima početni, srednji i krajnji oblik.',
    'Ta - ت': 'Ta ima dvije tačke iznad. Izgovara se kao "t". Razlikuje se od Tha po broju tačaka.',
    'Tha - ث': 'Tha ima tri tačke iznad. Izgovara se kao meko "th" (kao u engleskom "think").',
    'Džim - ج': 'Džim ima jednu tačku ispod. Izgovara se kao "dž". U nekim dijalektima kao "g".',
    'Ha - ح': 'Ha je grleno slovo bez tačaka. Izgovara se iz grla, kao da izdišete na ogledalo.',
    'Kha - خ': 'Kha ima jednu tačku iznad. Izgovara se kao hrčanje, slično njemačkom "ch" u "Bach".',
    'Dal - د': 'Dal nema tačke. Izgovara se kao "d". Nema spojeva na lijevoj strani.',
    'Zal - ذ': 'Zal ima jednu tačku iznad. Izgovara se kao meko "z" (kao u engleskom "the").',
    'Ra - ر': 'Ra nema tačke. Izgovara se kao vibranto "r". Nema spojeva na lijevoj strani.',
    'Za - ز': 'Za ima jednu tačku iznad. Izgovara se kao "z". Nema spojeva na lijevoj strani.',
    'Sin - س': 'Sin ima tri zupca bez tačaka. Izgovara se kao "s".',
    'Šin - ش': 'Šin ima tri zupca sa tri tačke iznad. Izgovara se kao "š".',
    'Sad - ص': 'Sad je emfatično slovo. Izgovara se kao teško "s" sa jezikom pri nepcu.',
    'Dad - ض': 'Dad je jedinstveno arapsko slovo. Izgovara se kao teško "d". Arapski se naziva "jezik Dad-a".',
    "Ta' - ط": "Ta' je emfatično slovo. Izgovara se kao teško \"t\" sa jezikom pri nepcu.",
    "Za' - ظ": "Za' je emfatično slovo. Izgovara se kao teško \"z\" sa jezikom pri nepcu.",
    'Ain - ع': 'Ain je grleno slovo karakteristično za arapski. Izgovara se stiskanjem grla.',
    'Ghain - غ': 'Ghain ima tačku iznad. Izgovara se kao francuski "r" ili grgljanje.',
    'Fa - ف': 'Fa ima jednu tačku iznad. Izgovara se kao "f".',
    'Kaf - ق': 'Kaf ima dvije tačke iznad. Izgovara se duboko iz grla, kao teško "k".',
    'Kef - ك': 'Kef nema tačke (ili ima mali elif unutar). Izgovara se kao obično "k".',
    'Lam - ل': 'Lam nema tačke. Izgovara se kao "l". Važno slovo za određeni član "el".',
    'Mim - م': 'Mim nema tačke. Izgovara se kao "m".',
    'Nun - ن': 'Nun ima jednu tačku iznad. Izgovara se kao "n". Važno za pravila tedžvida.',
    'Vav - و': 'Vav nema tačke. Izgovara se kao "v" ili dugi vokal "u". Nema spojeva na lijevoj strani.',
    'Ha - ه': 'Ha (na kraju) nema tačke. Izgovara se kao blago "h". Razlikuje se od grlenog Ha.',
    'Hemze - ء': 'Hemze je glotalni prekid. Izgovara se kao kratki zastoj u grlu. Može stajati samostalno ili na nosaču.',
  };

  // Kreiraj materijale za I Stepen
  const stepen1Lessons = await prisma.lesson.findMany({ where: { stepen: 1 } });
  for (const lesson of stepen1Lessons) {
    const description = stepenOneDescriptions[lesson.title];
    if (description) {
      await prisma.learningMaterial.upsert({
        where: { id: `material_${lesson.id}` },
        update: {},
        create: {
          id: `material_${lesson.id}`,
          organizationId: 'org_1',
          lessonId: lesson.id,
          type: 'TEXT',
          title: `Objašnjenje: ${lesson.title}`,
          description: 'Tekstualni materijal za učenje',
          content: description,
          uploadedBy: 'system',
        },
      });
    }
  }

  // Kreiraj materijale za II Stepen
  const stepen2Lessons = await prisma.lesson.findMany({ where: { stepen: 2 } });
  for (const lesson of stepen2Lessons) {
    const description = stepenTwoDescriptions[lesson.title];
    if (description) {
      await prisma.learningMaterial.upsert({
        where: { id: `material_${lesson.id}` },
        update: {},
        create: {
          id: `material_${lesson.id}`,
          organizationId: 'org_1',
          lessonId: lesson.id,
          type: 'TEXT',
          title: `Objašnjenje: ${lesson.title}`,
          description: 'Tekstualni materijal za učenje arapskog slova',
          content: description,
          uploadedBy: 'system',
        },
      });
    }
  }

  // Kreiraj jednostavne materijale za III Stepen (Kur'an stranice)
  const stepen3Lessons = await prisma.lesson.findMany({ where: { stepen: 3 } });
  for (const lesson of stepen3Lessons) {
    const pageNum = lesson.orderIndex;
    await prisma.learningMaterial.upsert({
      where: { id: `material_${lesson.id}` },
      update: {},
      create: {
        id: `material_${lesson.id}`,
        organizationId: 'org_1',
        lessonId: lesson.id,
        type: 'TEXT',
        title: `Kur\'an - ${lesson.title}`,
        description: 'Upute za učenje stranice',
        content: `Ova lekcija pokriva stranicu ${pageNum} Kur\'ana. Cilj je pravilno čitanje svih ajeta na stranici uz primjenu osnovnih pravila tedžvida. Učenik treba vježbati čitanje dok ne postigne tečnost.`,
        uploadedBy: 'system',
      },
    });
  }

  // Kreiraj materijale za IV Stepen (Tedžvid pravila)
  const stepenFourDescriptions: Record<string, string> = {
    'Izgovor harfova (makharidž)': 'Makharidžul-huruf su mjesta izgovora arapskih slova. Postoji 17 osnovnih mjesta izgovora: grlo (halq), jezik (lisan), usne (šefetan), nos (hajšum) i usta (džeof).',
    'Sifati harfova': 'Sifat (svojstva) harfova dijele se na stalne i promjenjive. Stalna svojstva: džehr/hems, šidde/rihve, isti\'la/istifal, itbak/infitah, izlak/ismat. Promjenjiva: tefhim/terkik, idgam/izhar.',
    'Gunna': 'Gunna je nazalni zvuk koji se proizvodi kroz nos. Traje dva hareketa. Javlja se kod slova nun i mim u određenim situacijama.',
    'Idgham': 'Idgham znači stapanje. Nun sakin ili tenvin se stapaju u sljedeće slovo. Idgham sa gunnom (u slova ja, nun, mim, vav) i bez gunne (u slova lam, ra).',
    'Ikhfa': 'Ikhfa znači skrivanje. Nun sakin ili tenvin se skrivaju pred 15 slova. Zvuk je između izhar i idgham, sa gunnon od 2 hareketa.',
    'Iqlab': 'Iqlab znači pretvaranje. Nun sakin ili tenvin se pretvaraju u mim kada dolaze prije slova ba. Čita se sa gunnom.',
    'Izhar': 'Izhar znači jasnoća. Nun sakin ili tenvin se jasno izgovaraju pred 6 grlenih slova: hemze, ha, \'ajn, ha, ghajn, kha.',
    'Medovi (kratki i dugi)': 'Med je produženje vokala. Medd tabiʼi traje 2 hareketa. Medd lazim traje 6 hareketa. Medd munfasil i muttasil traju 4-5 hareketa.',
    'Vukuf i ibtida (stajanje i početak)': 'Vukuf su znakovi stajanja u Kur\'anu: م (obavezno), ج (dozvoljeno), صلى (bolje nastaviti), قلى (bolje stati), ۘ (spojeno), ۙ (jedno od dva).',
    'Pravila tenvina i nun sâkina': 'Tenvin i nun sakin imaju 4 pravila: izhar, idgham, iqlab, ikhfa. Svako pravilo ima specifična slova koja ga aktiviraju.',
    'Pravila mim sâkina': 'Mim sakin ima 3 pravila: idgham šefevi (pred mim), ikhfa šefevi (pred ba), izhar šefevi (pred ostala slova).',
    'Teška i laka slova (tafhim i tarqiq)': 'Tafhim (podebljanje) se primjenjuje na 7 slova: خص ضغط قظ. Tarqiq (stanjivanje) na ostala slova. Ra i lam imaju posebna pravila.',
    'Pravila vezana za ra i lam': 'Ra može biti tafhim ili tarqiq ovisno o hareketima i okolnim slovima. Lam u riječi Allah je tafhim poslije fethe i damme, tarqiq poslije kesre.',
    'Pravila stajanja (vakf) i početka (ibtida)': 'Vakf tam (potpuno stajanje) na kraju ajeta. Vakf kafi (dovoljno) na smislenim mjestima. Vakf hasen (lijepo) bez narušavanja značenja. Vakf kabih (ružno) treba izbjegavati.',
  };

  const stepen4Lessons = await prisma.lesson.findMany({ where: { stepen: 4 } });
  for (const lesson of stepen4Lessons) {
    const description = stepenFourDescriptions[lesson.title];
    if (description) {
      await prisma.learningMaterial.upsert({
        where: { id: `material_${lesson.id}` },
        update: {},
        create: {
          id: `material_${lesson.id}`,
          organizationId: 'org_1',
          lessonId: lesson.id,
          type: 'TEXT',
          title: `Tedžvid: ${lesson.title}`,
          description: 'Pravila tedžvida - teorija i primjeri',
          content: description,
          uploadedBy: 'system',
        },
      });
    }
  }

  const totalMaterials = stepen1Lessons.length + stepen2Lessons.length + stepen3Lessons.length + stepen4Lessons.length;
  console.log(`✅ Created ${totalMaterials} learning materials`);
}

/**
 * Seed Holidays (Islamski praznici i školski raspusti)
 */
async function seedHolidays() {
  console.log('🎉 Seeding Holidays...');

  const currentYear = new Date().getFullYear();

  // Islamski praznici (približni datumi za 2025/1446-1447 H)
  const holidays = [
    // Ramazan Bajram (Eid ul-Fitr) 2025
    {
      id: 'holiday_ramazan_bajram_2025',
      name: 'Ramazan Bajram',
      startDate: new Date(currentYear, 2, 30), // 30. mart 2025
      endDate: new Date(currentYear, 3, 2), // 2. april 2025
      description: 'Ramazanski bajram - praznik nakon mjeseca posta. Tri dana slavlja, posjete rodbini i dijeljenja radosti.',
      orgId: 'org_1',
    },
    // Kurban Bajram (Eid ul-Adha) 2025
    {
      id: 'holiday_kurban_bajram_2025',
      name: 'Kurban Bajram',
      startDate: new Date(currentYear, 5, 6), // 6. juni 2025
      endDate: new Date(currentYear, 5, 9), // 9. juni 2025
      description: 'Kurban bajram - praznik žrtve. Četiri dana slavlja u spomen na Ibrahimovu spremnost na žrtvu.',
      orgId: 'org_1',
    },
    // Nova hidžretska godina 1447
    {
      id: 'holiday_nova_godina_1447',
      name: 'Nova hidžretska godina 1447',
      startDate: new Date(currentYear, 5, 26), // 26. juni 2025
      endDate: new Date(currentYear, 5, 26),
      description: 'Početak nove islamske godine 1447. po hidžri.',
      orgId: 'org_1',
    },
    // Mevlud (Rođendan Poslanika)
    {
      id: 'holiday_mevlud_2025',
      name: 'Mevlud - Rođendan Poslanika',
      startDate: new Date(currentYear, 8, 4), // 4. septembar 2025
      endDate: new Date(currentYear, 8, 4),
      description: 'Obilježavanje rođenja Poslanika Muhammeda, s.a.v.s. Dan za učenje o njegovom životu i sunnetu.',
      orgId: 'org_1',
    },
    // Lejletul-Kadr
    {
      id: 'holiday_lejletul_kadr_2025',
      name: 'Lejletul-Kadr',
      startDate: new Date(currentYear, 2, 26), // 26. mart 2025 (27. noć Ramazana)
      endDate: new Date(currentYear, 2, 26),
      description: 'Noć Kadr - noć u kojoj je objavljen Kur\'an. Vrijednija od hiljadu mjeseci.',
      orgId: 'org_1',
    },
    // Zimski raspust
    {
      id: 'holiday_zimski_raspust_2025',
      name: 'Zimski raspust',
      startDate: new Date(currentYear, 11, 23), // 23. decembar
      endDate: new Date(currentYear + 1, 0, 6), // 6. januar sljedeće godine
      description: 'Zimski raspust - pauza u nastavi za novogodišnje i božićne praznike.',
      orgId: 'org_1',
    },
    // Ljetni raspust
    {
      id: 'holiday_ljetni_raspust_2025',
      name: 'Ljetni raspust',
      startDate: new Date(currentYear, 6, 1), // 1. juli
      endDate: new Date(currentYear, 7, 31), // 31. august
      description: 'Ljetni raspust - godišnja pauza u nastavi.',
      orgId: 'org_1',
    },
  ];

  for (const holiday of holidays) {
    await prisma.holiday.upsert({
      where: { id: holiday.id },
      update: {},
      create: {
        id: holiday.id,
        organizationId: holiday.orgId,
        name: holiday.name,
        startDate: holiday.startDate,
        endDate: holiday.endDate,
        description: holiday.description,
        createdBy: 'system',
      },
    });
  }

  console.log(`✅ Created ${holidays.length} holidays`);
}

/**
 * Seed Additional Odsustva (Više test odsustva sa različitim statusima)
 */
async function seedAdditionalOdsustva() {
  console.log('📋 Seeding Additional Odsustva...');

  // Pronađi test studenta i roditelja
  const testStudent = await prisma.student.findUnique({ where: { id: 'student_test_mobile' } });
  const testParent = await prisma.parent.findUnique({ where: { id: 'parent_test_mobile' } });

  if (!testStudent || !testParent) {
    console.log('⚠️  Skipping additional odsustva - test student or parent not found');
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const odsustva = [
    // Prošla odsustva (EVIDENTIRANO)
    {
      id: 'odsustvo_test_1',
      datum: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000), // prije 7 dana
      razlog: 'Bolest - prehlada',
      status: 'EVIDENTIRANO' as const,
    },
    {
      id: 'odsustvo_test_2',
      datum: new Date(today.getTime() - 14 * 24 * 60 * 60 * 1000), // prije 14 dana
      razlog: 'Porodična proslava',
      status: 'EVIDENTIRANO' as const,
    },
    {
      id: 'odsustvo_test_3',
      datum: new Date(today.getTime() - 21 * 24 * 60 * 60 * 1000), // prije 21 dan
      razlog: 'Ljekarski pregled',
      status: 'EVIDENTIRANO' as const,
    },
    // Buduća odsustva (NAJAVLJENO)
    {
      id: 'odsustvo_test_4',
      datum: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000), // za 3 dana
      razlog: 'Putovanje sa porodicom',
      status: 'NAJAVLJENO' as const,
    },
    {
      id: 'odsustvo_test_5',
      datum: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000), // za 7 dana
      razlog: 'Posjeta rodbini',
      status: 'NAJAVLJENO' as const,
    },
  ];

  for (const odsustvo of odsustva) {
    await prisma.odsustvo.upsert({
      where: { studentId_datum: { studentId: testStudent.id, datum: odsustvo.datum } },
      update: { status: odsustvo.status, razlog: odsustvo.razlog },
      create: {
        id: odsustvo.id,
        organizationId: 'org_1',
        studentId: testStudent.id,
        parentId: testParent.id,
        datum: odsustvo.datum,
        razlog: odsustvo.razlog,
        status: odsustvo.status,
      },
    });
  }

  console.log(`✅ Created ${odsustva.length} additional odsustva`);
}

/**
 * Seed Quick Login Users (za web aplikaciju quick login dugmad)
 * Povezuje mock korisnike sa Mualim, Parent i Student recordima
 */
async function seedQuickLoginUsers() {
  console.log('🔗 Seeding Quick Login Users (Mualim, Parent, Students)...');

  const orgId = 'org_1';

  // 1. MUALIM - user_3 (ahmed.mualim@mekteb.app)
  const mualimUserId = 'user_3';
  const existingMualim = await prisma.mualim.findFirst({
    where: { userId: mualimUserId, organizationId: orgId },
  });

  if (!existingMualim) {
    // Dohvati ili kreiraj membership za mualima
    let mualimMembership = await prisma.organizationMembership.findFirst({
      where: { userId: mualimUserId, organizationId: orgId },
    });

    if (!mualimMembership) {
      mualimMembership = await prisma.organizationMembership.create({
        data: {
          userId: mualimUserId,
          organizationId: orgId,
          role: 'MUALIM',
          status: 'ACTIVE',
        },
      });
    }

    await prisma.mualim.create({
      data: {
        userId: mualimUserId,
        membershipId: mualimMembership.id,
        organizationId: orgId,
        firstName: 'Ahmed',
        lastName: 'Spahić',
        email: 'ahmed.mualim@mekteb.app',
        phone: '+383 44 222 333',
      },
    });
    console.log('   ✓ Kreiran Mualim Ahmed Spahić (user_3)');
  } else {
    console.log('   ↳ Mualim Ahmed Spahić već postoji');
  }

  // 2. PARENT - user_5 (mustafa.parent@mekteb.app)
  const parentUserId = 'user_5';
  const existingParent = await prisma.parent.findFirst({
    where: { userId: parentUserId, organizationId: orgId },
  });

  let quickLoginParentId: string | undefined;

  if (!existingParent) {
    // Dohvati ili kreiraj membership za roditelja
    let parentMembership = await prisma.organizationMembership.findFirst({
      where: { userId: parentUserId, organizationId: orgId },
    });

    if (!parentMembership) {
      parentMembership = await prisma.organizationMembership.create({
        data: {
          userId: parentUserId,
          organizationId: orgId,
          role: 'PARENT',
          status: 'ACTIVE',
        },
      });
    }

    const newParent = await prisma.parent.create({
      data: {
        userId: parentUserId,
        membershipId: parentMembership.id,
        organizationId: orgId,
        firstName: 'Mustafa',
        lastName: 'Mahmutović',
        email: 'mustafa.parent@mekteb.app',
        phone: '+383 44 444 555',
      },
    });
    quickLoginParentId = newParent.id;
    console.log('   ✓ Kreiran Parent Mustafa Mahmutović (user_5)');
  } else {
    quickLoginParentId = existingParent.id;
    console.log('   ↳ Parent Mustafa Mahmutović već postoji');
  }

  console.log('✅ Quick Login Mualim i Parent seeded');
}

/**
 * Seed Quick Login Students (za web aplikaciju quick login dugmad)
 * Povezuje mock korisnike sa Student recordima
 */
async function seedQuickLoginStudents() {
  console.log('🔗 Seeding Quick Login Students...');

  const orgId = 'org_1';

  // Mapiranje mock korisnika na studente (3 djece sa različitim stepenima)
  const quickLoginStudents = [
    { userId: 'user_10', firstName: 'Amir', lastName: 'Mahmutović', stepen: 1 },
    { userId: 'user_11', firstName: 'Lejla', lastName: 'Mahmutović', stepen: 2 },
    { userId: 'user_12', firstName: 'Kenan', lastName: 'Mahmutović', stepen: 3 },
  ];

  // Dohvati quick login mualima (user_3)
  const mualim = await prisma.mualim.findFirst({
    where: { userId: 'user_3', organizationId: orgId },
  });

  // Dohvati quick login roditelja (user_5)
  const parent = await prisma.parent.findFirst({
    where: { userId: 'user_5', organizationId: orgId },
  });

  for (const studentData of quickLoginStudents) {
    // Provjeri da li već postoji student sa tim userId
    const existingStudent = await prisma.student.findFirst({
      where: { userId: studentData.userId, organizationId: orgId },
    });

    if (existingStudent) {
      console.log(`   ↳ Student ${studentData.firstName} ${studentData.lastName} već postoji`);
      continue;
    }

    // Dohvati membership za korisnika
    let membership = await prisma.organizationMembership.findFirst({
      where: { userId: studentData.userId, organizationId: orgId },
    });

    // Ako ne postoji membership, kreiraj ga
    if (!membership) {
      membership = await prisma.organizationMembership.create({
        data: {
          userId: studentData.userId,
          organizationId: orgId,
          role: 'DIJETE',
          status: 'ACTIVE',
        },
      });
    }

    // Generiši progress za stepen
    const progress = generateProgress(studentData.stepen, Math.floor(Math.random() * 60) + 20);

    // Kreiraj studenta
    await prisma.student.create({
      data: {
        userId: studentData.userId,
        membershipId: membership.id,
        organizationId: orgId,
        firstName: studentData.firstName,
        lastName: studentData.lastName,
        parentName: 'Mustafa',
        dateOfBirth: getRandomDate(2010, 2015),
        stepen: studentData.stepen,
        mualimId: mualim?.id,
        parentId: parent?.id,
        progress: progress as Prisma.InputJsonValue,
        badges: [] as Prisma.InputJsonValue,
      },
    });

    console.log(`   ✓ Kreiran student ${studentData.firstName} ${studentData.lastName} (${studentData.userId})`);
  }

  console.log(`✅ Quick Login Students seeded`);
}

/**
 * Seed Comprehensive Messages (25+ realističnih poruka)
 */
async function seedComprehensiveMessages() {
  console.log('💬 Seeding Comprehensive Messages...');

  const orgId = 'org_1';

  // Dohvati mualime i roditelje
  const mualims = await prisma.mualim.findMany({
    where: { organizationId: orgId },
    include: { user: true },
  });

  const parents = await prisma.parent.findMany({
    where: { organizationId: orgId },
    include: { user: true, children: true },
  });

  if (mualims.length === 0 || parents.length === 0) {
    console.log('⚠️  Skipping comprehensive messages - no mualims or parents');
    return;
  }

  const messageTemplates = [
    // Pohvale
    { title: 'Odličan napredak!', content: 'Poštovani, htio/la sam vas obavijestiti da vaše dijete pokazuje izuzetan napredak u učenju. Posebno me raduje njegova/njena ustrajnost i redovnost u dolascima na nastavu. Nastavite sa podrškom!', read: true },
    { title: 'Pohvala za kviz', content: 'Vaše dijete je postiglo odličan rezultat na posljednjem kvizu! Osvojilo je maksimalan broj bodova što pokazuje da redovno uči i prati gradivo. Čestitke!', read: true },
    { title: 'Završen stepen', content: 'Sa velikim zadovoljstvom vas obavještavam da je vaše dijete uspješno završilo trenutni stepen. Možete biti ponosni na ovaj uspjeh!', read: false },

    // Obavijesti
    { title: 'Obavijest o kvizu', content: 'Podsjetnik da je sljedeće sedmice zakazan kviz iz trenutnog gradiva. Molim vas da pomognete djetetu u pripremi.', read: false },
    { title: 'Promjena rasporeda', content: 'Obavještavamo vas da je došlo do promjene u rasporedu nastave. Molimo provjerite novi raspored u aplikaciji.', read: true },
    { title: 'Praznik - nema nastave', content: 'Podsjećamo vas da naredne sedmice nema nastave zbog praznika. Vidimo se nakon praznika!', read: true },

    // Pitanja roditelja
    { title: 'Pitanje o gradivu', content: 'Poštovani mualime, imam pitanje vezano za trenutno gradivo. Dijete mi je reklo da ima poteškoća sa nekim dijelovima. Možete li mi dati savjet kako da mu pomognem kod kuće?', read: true },
    { title: 'Upit o napretku', content: 'Pozdrav! Zanima me kako moje dijete napreduje u učenju? Da li ima nekih područja gdje treba dodatnu pomoć?', read: false },
    { title: 'Informacija o odsustvu', content: 'Poštovani, htio/la bih vas obavijestiti da će moje dijete biti odsutno naredne sedmice zbog porodičnih obaveza. Hvala na razumijevanju.', read: true },

    // Upozorenja (blaga)
    { title: 'Podsjetnik na domaći', content: 'Primijetio/la sam da dijete nije donijelo domaći zadatak. Molim vas da ga podsjetite na važnost redovnog izvršavanja obaveza.', read: false },
    { title: 'Nedostatak pažnje', content: 'Htio/la bih vas obavijestiti da sam primijetio/la da dijete u posljednje vrijeme ima poteškoća sa koncentracijom na nastavi. Možda bi bilo dobro da porazgovarate sa njim/njom.', read: true },

    // Pohvale za ponašanje
    { title: 'Primjerno ponašanje', content: 'Želim vam javiti da se vaše dijete ponaša uzorno na nastavi. Uvijek je ljubazno prema drugoj djeci i pomaže kolegama. Svaka čast!', read: true },
    { title: 'Pomoć drugima', content: 'Vaše dijete je danas pomoglo mlađem učeniku koji je imao poteškoća. Lijepo je vidjeti takvu empatiju kod mladih.', read: false },

    // Općenite informacije
    { title: 'Dobrodošli!', content: 'Dobrodošli u naš mekteb! Drago nam je što ste se pridružili našoj zajednici. Ukoliko imate bilo kakvih pitanja, slobodno se obratite.', read: true },
    { title: 'Informacije o aplikaciji', content: 'Podsjetnik da možete pratiti napredak vašeg djeteta kroz našu aplikaciju. Sve lekcije, kvizovi i ocjene su dostupni online.', read: true },
    { title: 'Roditeljski sastanak', content: 'Obavještavamo vas da će se roditeljski sastanak održati sljedećeg mjeseca. Tačan datum će biti naknadno objavljen.', read: false },

    // Čestitke
    { title: 'Čestitka za Bajram', content: 'Bajram Šerif Mubarek Olsun! Želimo vam i vašoj porodici sretan i blagoslovljen Bajram!', read: true },
    { title: 'Sretna Nova godina', content: 'Želimo vam sretnu Novu hidžretsku godinu! Neka vam donese mnogo bereketa i uspjeha.', read: true },

    // Specifične pohvale
    { title: 'Napredak u učenju Kur\'ana', content: 'Vaše dijete je napravilo značajan napredak u učenju Kur\'ana. Tedžvid pravila usvaja sve bolje. Samo nastavite!', read: false },
    { title: 'Odlično poznavanje sure', content: 'Dijete je danas bez greške proučilo cijelu suru. Vidljivo je da vježba kod kuće. Hvala vam na podršci!', read: true },

    // Odgovori na pitanja
    { title: 'RE: Pitanje o gradivu', content: 'Hvala vam na pitanju. Preporučujem da sa djetetom vježbate po 15-20 minuta dnevno. Ako i dalje bude imalo poteškoća, možemo organizirati dodatnu pomoć.', read: true },
    { title: 'RE: Upit o napretku', content: 'Vaše dijete napreduje vrlo dobro! Trenutno je na 70% završenosti stepena. Posebno dobro mu ide učenje novih sura.', read: false },

    // Dodatne poruke
    { title: 'Novi materijali', content: 'Obavještavamo vas da su novi materijali za učenje dostupni u aplikaciji. Pogledajte sekciju "Materijali" za svaku lekciju.', read: false },
    { title: 'Uspjeh na takmičenju', content: 'Sa ponosom vam javljamo da je vaše dijete osvojilo treće mjesto na takmičenju u učenju Kur\'ana. Čestitke!', read: true },
    { title: 'Zahvala', content: 'Hvala vam na podršci koju pružate vašem djetetu. Zajednički rad porodice i mekteba donosi najbolje rezultate.', read: true },
  ];

  let messageCount = 0;

  for (let i = 0; i < messageTemplates.length; i++) {
    const template = messageTemplates[i];
    const mualim = mualims[i % mualims.length];
    const parent = parents[i % parents.length];

    // Naizmjenično - poruka od mualima ili od roditelja
    const isFromMualim = i % 3 !== 2; // 2 od 3 poruke su od mualima

    const fromUserId = isFromMualim ? mualim.userId : parent.userId;
    const toUserId = isFromMualim ? parent.userId : mualim.userId;

    // Različiti datumi (zadnjih 60 dana)
    const daysAgo = Math.floor(Math.random() * 60);
    const createdAt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

    await prisma.message.upsert({
      where: { id: `comp_msg_${i + 1}` },
      update: {},
      create: {
        id: `comp_msg_${i + 1}`,
        organizationId: orgId,
        fromUserId,
        toUserId,
        title: template.title,
        content: template.content,
        read: template.read,
        createdAt,
      },
    });
    messageCount++;
  }

  console.log(`✅ Created ${messageCount} comprehensive messages`);
}

/**
 * Seed All Quizzes (8 kvizova - 2 po stepenu)
 */
async function seedAllQuizzes() {
  console.log('📝 Seeding All Quizzes (8 total)...');

  const orgId = 'org_1';
  const POINTS_PER_QUESTION = 5;

  // Dohvati mualime i razrede
  const mualims = await prisma.mualim.findMany({ where: { organizationId: orgId } });
  const razredi = await prisma.razred.findMany({ where: { organizationId: orgId } });

  if (mualims.length === 0 || razredi.length === 0) {
    console.log('⚠️  Skipping all quizzes - no mualims or razredi');
    return;
  }

  const allQuizzes = [
    // I STEPEN - 2 kviza
    {
      id: 'quiz_s1_a',
      title: 'Kviz: Islamski i Imanski Ruknovi',
      description: 'Provjera znanja o osnovama islama i imana',
      stepen: 1,
      questions: [
        { text: 'Koliko ima islamskih ruknova?', options: ['3', '4', '5', '6'], correct: 2 },
        { text: 'Koliko ima imanskih ruknova?', options: ['4', '5', '6', '7'], correct: 2 },
        { text: 'Koji je prvi islamski rukn?', options: ['Namaz', 'Zekat', 'Šehadet', 'Post'], correct: 2 },
        { text: 'Koji je peti islamski rukn?', options: ['Namaz', 'Hadž', 'Post', 'Zekat'], correct: 1 },
        { text: 'Vjerovanje u meleke je:', options: ['Islamski rukn', 'Imanski rukn', 'Sunnet', 'Farz'], correct: 1 },
        { text: 'Kader znači:', options: ['Namaz', 'Post', 'Sudbina', 'Zekat'], correct: 2 },
        { text: 'Koja knjiga je objavljena Isa a.s.?', options: ['Tevrat', 'Zebur', 'Indžil', 'Kur\'an'], correct: 2 },
        { text: 'Koji melek je zadužen za kišu?', options: ['Džibril', 'Mikail', 'Israfil', 'Azrail'], correct: 1 },
        { text: 'Koliko rekata ima sabah namaz?', options: ['2 farza', '3 farza', '4 farza', '5 farza'], correct: 0 },
        { text: 'Zekat se daje na:', options: ['Vodu', 'Imetak', 'Hranu', 'Odjeću'], correct: 1 },
      ],
    },
    {
      id: 'quiz_s1_b',
      title: 'Kviz: Namaz i Abdest',
      description: 'Provjera znanja o namazu i abdestu',
      stepen: 1,
      questions: [
        { text: 'Koliko farzova ima abdest?', options: ['3', '4', '5', '6'], correct: 1 },
        { text: 'Koliko dnevnih namaza klanja musliman?', options: ['3', '4', '5', '6'], correct: 2 },
        { text: 'Koji namaz ima 3 farza?', options: ['Sabah', 'Podne', 'Akšam', 'Jacija'], correct: 2 },
        { text: 'Koji namaz ima 4 farza?', options: ['Sabah', 'Akšam', 'Podne', 'Vitr'], correct: 2 },
        { text: 'Šta kvari abdest?', options: ['Jelo', 'Piće', 'Spavanje', 'Hodanje'], correct: 2 },
        { text: 'Koji je prvi farz abdesta?', options: ['Pranje ruku', 'Pranje lica', 'Potiranje glave', 'Pranje nogu'], correct: 1 },
        { text: 'Ezan se uči:', options: ['Prije abdesta', 'Prije namaza', 'Poslije namaza', 'Ujutro'], correct: 1 },
        { text: 'Ikamet se uči:', options: ['Nakon ezana', 'Prije ezana', 'Poslije namaza', 'Prije abdesta'], correct: 0 },
        { text: 'U kom namazu nema sunneta?', options: ['Sabah', 'Podne', 'Ikindija', 'Svi imaju'], correct: 3 },
        { text: 'Vitr namaz ima:', options: ['2 rekata', '3 rekata', '4 rekata', '5 rekata'], correct: 1 },
      ],
    },

    // II STEPEN - 2 kviza
    {
      id: 'quiz_s2_a',
      title: 'Kviz: Arapska Slova 1-14',
      description: 'Provjera poznavanja prvih 14 arapskih slova',
      stepen: 2,
      questions: [
        { text: 'Koliko slova ima arapski alfabet?', options: ['26', '28', '30', '32'], correct: 1 },
        { text: 'Koje je prvo slovo?', options: ['Ba', 'Elif', 'Ta', 'Džim'], correct: 1 },
        { text: 'Koje slovo ima jednu tačku ispod?', options: ['Ta', 'Ba', 'Nun', 'Ja'], correct: 1 },
        { text: 'Koliko tačaka ima slovo "Ta"?', options: ['1', '2', '3', '0'], correct: 1 },
        { text: 'Koliko tačaka ima slovo "Tha"?', options: ['1', '2', '3', '0'], correct: 2 },
        { text: 'Koje slovo se čita kao "Dž"?', options: ['ج', 'ح', 'خ', 'د'], correct: 0 },
        { text: 'Koje slovo nema tačaka (iz grupe ح)?', options: ['Džim', 'Ha', 'Kha', 'Dal'], correct: 1 },
        { text: 'Slovo "Kha" ima:', options: ['0 tačaka', '1 tačku iznad', '2 tačke', '1 tačku ispod'], correct: 1 },
        { text: 'Koje slovo se čita kao "R"?', options: ['ر', 'ز', 'د', 'ذ'], correct: 0 },
        { text: 'Slovo "Zal" ima tačku:', options: ['Ispod', 'Iznad', 'Nema tačku', 'Dvije tačke'], correct: 1 },
      ],
    },
    {
      id: 'quiz_s2_b',
      title: 'Kviz: Arapska Slova 15-28',
      description: 'Provjera poznavanja slova 15-28',
      stepen: 2,
      questions: [
        { text: 'Koliko zubaca ima slovo "Sin"?', options: ['2', '3', '4', '1'], correct: 1 },
        { text: 'Razlika između Sin i Šin je:', options: ['Broj zubaca', 'Tačke', 'Oblik', 'Veličina'], correct: 1 },
        { text: 'Koja slova su "emfatična"?', options: ['Sad, Dad, Ta\', Za\'', 'Sin, Šin, Sad', 'Ba, Ta, Tha', 'Nun, Mim, Lam'], correct: 0 },
        { text: 'Slovo "Ajn" se izgovara:', options: ['Iz grla', 'Sa usana', 'Sa vrha jezika', 'Kroz nos'], correct: 0 },
        { text: 'Koje slovo ima dvije tačke iznad?', options: ['Kaf (ق)', 'Fa', 'Nun', 'Ba'], correct: 0 },
        { text: 'Slovo "Mim" izgleda kao:', options: ['Krug', 'Linija', 'Trokut', 'Kvadrat'], correct: 0 },
        { text: 'Koje slovo se koristi u članu "El"?', options: ['Lam', 'Elif', 'Mim', 'Nun'], correct: 0 },
        { text: 'Slovo "Vav" nema spojeve na:', options: ['Desnoj strani', 'Lijevoj strani', 'Obje strane', 'Ima spojeve svuda'], correct: 1 },
        { text: 'Hemze je:', options: ['Vokal', 'Glotalni prekid', 'Suglasnik', 'Tačka'], correct: 1 },
        { text: 'Slovo "Ja" ima:', options: ['0 tačaka', '1 tačku', '2 tačke ispod', '3 tačke'], correct: 2 },
      ],
    },

    // III STEPEN - 2 kviza
    {
      id: 'quiz_s3_a',
      title: 'Kviz: Osnove Učenja Kur\'ana',
      description: 'Provjera osnovnih pravila učenja Kur\'ana',
      stepen: 3,
      questions: [
        { text: 'Koliko ajeta ima sura Fatiha?', options: ['5', '6', '7', '8'], correct: 2 },
        { text: 'Koja sura se naziva "Majka Kur\'ana"?', options: ['Bekare', 'Fatiha', 'Ihlas', 'Jasin'], correct: 1 },
        { text: 'Šta znači "Bismillah"?', options: ['Hvala Allahu', 'U ime Allaha', 'Allah je Jedan', 'Slava Allahu'], correct: 1 },
        { text: 'Koliko džuzeva ima Kur\'an?', options: ['20', '25', '30', '35'], correct: 2 },
        { text: 'Koja je najduža sura?', options: ['Ali Imran', 'Bekare', 'Nisa', 'Maide'], correct: 1 },
        { text: 'Koja je najkraća sura?', options: ['Ihlas', 'Kevser', 'Nas', 'Felek'], correct: 1 },
        { text: 'Šta znači "Ajet"?', options: ['Poglavlje', 'Znak/Stih', 'Knjiga', 'Stranica'], correct: 1 },
        { text: 'Koliko sura ima Kur\'an?', options: ['100', '110', '114', '120'], correct: 2 },
        { text: 'Sura Ihlas govori o:', options: ['Namazu', 'Postu', 'Tevhidu', 'Hadžu'], correct: 2 },
        { text: 'Muavvizatejn su:', options: ['Fatiha i Bekare', 'Felek i Nas', 'Ihlas i Kevser', 'Jasin i Rahman'], correct: 1 },
      ],
    },
    {
      id: 'quiz_s3_b',
      title: 'Kviz: Sadržaj Sura',
      description: 'Provjera poznavanja sadržaja kratkih sura',
      stepen: 3,
      questions: [
        { text: 'Sura Leheb govori o:', options: ['Poslaniku', 'Ebu Lehebu', 'Melekima', 'Džennetu'], correct: 1 },
        { text: 'Sura Fil govori o:', options: ['Slonu', 'Konju', 'Kamili', 'Ptici'], correct: 0 },
        { text: 'Sura Asr govori o:', options: ['Noći', 'Danu', 'Vremenu', 'Suncu'], correct: 2 },
        { text: '"Kevser" znači:', options: ['Rijeka u Džennetu', 'Planina', 'Grad', 'Drvo'], correct: 0 },
        { text: 'Sura Nasr je objavljena:', options: ['U Mekki', 'U Medini', 'Na Arefatu', 'U Tailu'], correct: 1 },
        { text: 'Sura Maun kritikuje:', options: ['Licemjere', 'Nevjernike', 'One koji ne pomažu siromasima', 'Zločince'], correct: 2 },
        { text: 'U suri Ihlas se kaže da Allah:', options: ['Ima sina', 'Nije rodio niti rođen', 'Ima ortake', 'Spava'], correct: 1 },
        { text: 'Sura Kurejš spominje:', options: ['Zimsko i ljetno putovanje', 'Bitku', 'Poslanika', 'Meleke'], correct: 0 },
        { text: 'Od čega tražimo zaštitu u suri Nas?', options: ['Vatre', 'Šejtana', 'Bolesti', 'Siromaštva'], correct: 1 },
        { text: 'Od čega tražimo zaštitu u suri Felek?', options: ['Od zla stvorenja', 'Od gladi', 'Od rata', 'Od smrti'], correct: 0 },
      ],
    },

    // IV STEPEN - 2 kviza
    {
      id: 'quiz_s4_a',
      title: 'Kviz: Tedžvid - Osnovna Pravila',
      description: 'Provjera osnovnih pravila tedžvida',
      stepen: 4,
      questions: [
        { text: 'Šta znači "Tedžvid"?', options: ['Brzo čitanje', 'Poboljšanje/Uljepšavanje', 'Glasno čitanje', 'Tiho čitanje'], correct: 1 },
        { text: 'Gunna je:', options: ['Nazalni zvuk', 'Pauza', 'Dugi vokal', 'Kratki vokal'], correct: 0 },
        { text: 'Koliko traje gunna?', options: ['1 hareket', '2 hareketa', '3 hareketa', '4 hareketa'], correct: 1 },
        { text: 'Idgham znači:', options: ['Razdvajanje', 'Stapanje', 'Produženje', 'Skraćenje'], correct: 1 },
        { text: 'Ikhfa znači:', options: ['Jasnoća', 'Skrivanje', 'Stapanje', 'Pretvaranje'], correct: 1 },
        { text: 'Izhar znači:', options: ['Skrivanje', 'Jasnoća', 'Stapanje', 'Produženje'], correct: 1 },
        { text: 'Iqlab znači:', options: ['Jasnoća', 'Skrivanje', 'Pretvaranje', 'Stapanje'], correct: 2 },
        { text: 'Nun sakin se pretvara u mim pred slovom:', options: ['Lam', 'Ra', 'Ba', 'Vav'], correct: 2 },
        { text: 'Medd tabiʼi traje:', options: ['1 hareket', '2 hareketa', '4 hareketa', '6 hareketa'], correct: 1 },
        { text: 'Medd lazim traje:', options: ['2 hareketa', '4 hareketa', '6 hareketa', '8 hareketa'], correct: 2 },
      ],
    },
    {
      id: 'quiz_s4_b',
      title: 'Kviz: Tedžvid - Napredna Pravila',
      description: 'Provjera naprednih pravila tedžvida',
      stepen: 4,
      questions: [
        { text: 'Tafhim znači:', options: ['Stanjivanje', 'Podebljanje', 'Produženje', 'Skraćenje'], correct: 1 },
        { text: 'Tarqiq znači:', options: ['Podebljanje', 'Stanjivanje', 'Produženje', 'Stapanje'], correct: 1 },
        { text: 'Koliko ima slova isti\'la (podebljanja)?', options: ['5', '6', '7', '8'], correct: 2 },
        { text: 'Slovo Ra može biti:', options: ['Samo tafhim', 'Samo tarqiq', 'I tafhim i tarqiq', 'Nikad se ne mijenja'], correct: 2 },
        { text: 'Lam u riječi "Allah" poslije kesre je:', options: ['Tafhim', 'Tarqiq', 'Srednje', 'Ovisi o kontekstu'], correct: 1 },
        { text: 'Koliko mjesta izgovora ima u ustima?', options: ['10', '14', '17', '20'], correct: 2 },
        { text: 'Halq (grlo) ima:', options: ['2 mjesta', '3 mjesta', '4 mjesta', '5 mjesta'], correct: 1 },
        { text: 'Znak ۘ u Kur\'anu znači:', options: ['Obavezno stati', 'Spojeno čitanje', 'Dozvoljeno stati', 'Bolje nastaviti'], correct: 1 },
        { text: 'Znak م znači:', options: ['Dozvoljeno stati', 'Obavezno stati', 'Zabranjeno stati', 'Bolje nastaviti'], correct: 1 },
        { text: 'Sifatul-huruf znači:', options: ['Mjesta izgovora', 'Svojstva slova', 'Pravila medda', 'Pravila vakfa'], correct: 1 },
      ],
    },
  ];

  let quizCount = 0;

  for (const quiz of allQuizzes) {
    // Pronađi razred za ovaj stepen
    const razred = razredi.find(r => r.stepen === quiz.stepen);
    if (!razred) continue;

    const mualim = mualims[0];

    await prisma.quiz.upsert({
      where: { id: quiz.id },
      update: {},
      create: {
        id: quiz.id,
        organizationId: orgId,
        mualimId: mualim.id,
        razredId: razred.id,
        title: quiz.title,
        description: quiz.description,
        timePerQuestion: 30,
        maxAttempts: 3,
        isActive: true,
      },
    });

    // Kreiraj pitanja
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

    quizCount++;
  }

  console.log(`✅ Created ${quizCount} comprehensive quizzes with 10 questions each`);
}

/**
 * Seed Quiz Attempts for Leaderboards
 */
async function seedQuizAttempts() {
  console.log('🏆 Seeding Quiz Attempts for Leaderboards...');

  const orgId = 'org_1';
  const POINTS_PER_QUESTION = 5;
  const TOTAL_QUESTIONS = 10;
  const MAX_SCORE = POINTS_PER_QUESTION * TOTAL_QUESTIONS; // 50 bodova max

  // Dohvati sve kvizove
  const quizzes = await prisma.quiz.findMany({
    where: { organizationId: orgId },
    include: { razred: { include: { razredStudents: { include: { student: true } } } } },
  });

  let attemptCount = 0;

  for (const quiz of quizzes) {
    const students = quiz.razred.razredStudents.map(rs => rs.student);

    // Generisi rezultate za svakog učenika
    for (let idx = 0; idx < students.length; idx++) {
      const student = students[idx];
      const attemptId = `attempt_${student.id}_${quiz.id}`;

      // Provjeri da li već postoji attempt
      const existing = await prisma.quizAttempt.findUnique({ where: { id: attemptId } });
      if (existing) continue;

      // Različiti rezultati (50-100% tačnosti)
      const accuracy = 0.5 + Math.random() * 0.5; // 50-100%
      const correctCount = Math.round(TOTAL_QUESTIONS * accuracy);
      const totalScore = correctCount * POINTS_PER_QUESTION;

      // Različiti datumi (zadnjih 30 dana)
      const daysAgo = Math.floor(Math.random() * 30);
      const startedAt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
      const completedAt = new Date(startedAt.getTime() + (5 + Math.random() * 15) * 60 * 1000);

      await prisma.quizAttempt.create({
        data: {
          id: attemptId,
          quizId: quiz.id,
          studentId: student.id,
          startedAt,
          completedAt,
          totalScore,
          maxScore: MAX_SCORE,
          status: 'COMPLETED',
        },
      });

      // Kreiraj odgovore
      for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
        const isCorrect = i <= correctCount;
        const questionId = `${quiz.id}_q${i}`;

        // Provjeri da li pitanje postoji
        const question = await prisma.quizQuestion.findUnique({ where: { id: questionId } });
        if (!question) continue;

        await prisma.quizAnswer.upsert({
          where: { attemptId_questionId: { attemptId, questionId } },
          update: {},
          create: {
            attemptId,
            questionId,
            selectedAnswer: isCorrect ? question.correctAnswer : ((question.correctAnswer + 1) % 4),
            isCorrect,
            pointsEarned: isCorrect ? POINTS_PER_QUESTION : 0,
          },
        });
      }

      attemptCount++;
    }
  }

  console.log(`✅ Created ${attemptCount} quiz attempts for leaderboards`);
}

/**
 * Seed Lesson Completions
 */
async function seedLessonCompletions() {
  console.log('📖 Seeding Lesson Completions...');

  const orgId = 'org_1';

  // Dohvati sve studente sa progresom
  const students = await prisma.student.findMany({
    where: { organizationId: orgId, status: 'ACTIVE' },
    include: { mualim: true, razredStudents: { include: { razred: true } } },
  });

  // Dohvati sve lekcije
  const lessons = await prisma.lesson.findMany();

  let completionCount = 0;

  for (const student of students) {
    const mualim = student.mualim;
    if (!mualim) continue;

    const razred = student.razredStudents[0]?.razred;

    // Parsiraj progress JSON
    const progress = student.progress as Record<string, boolean>;

    // Za svaku završenu lekciju u progressu, kreiraj LessonCompletion
    for (const [lessonKey, isCompleted] of Object.entries(progress)) {
      if (!isCompleted) continue;

      // Pronađi lekciju
      const lesson = lessons.find(l => l.id === lessonKey);
      if (!lesson) continue;

      // Provjeri da li već postoji
      const existing = await prisma.lessonCompletion.findUnique({
        where: { studentId_lessonId: { studentId: student.id, lessonId: lesson.id } },
      });
      if (existing) continue;

      // Različiti datumi (zadnjih 180 dana)
      const daysAgo = Math.floor(Math.random() * 180);
      const completedAt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

      await prisma.lessonCompletion.create({
        data: {
          studentId: student.id,
          lessonId: lesson.id,
          mualimId: mualim.id,
          razredId: razred?.id,
          completedAt,
          notes: Math.random() > 0.7 ? 'Odlično savladano!' : null,
        },
      });

      completionCount++;
    }
  }

  console.log(`✅ Created ${completionCount} lesson completions`);
}

/**
 * Seed More Odsustva
 */
async function seedMoreOdsustva() {
  console.log('📋 Seeding More Odsustva...');

  const orgId = 'org_1';

  // Dohvati studente sa roditeljima
  const students = await prisma.student.findMany({
    where: { organizationId: orgId, parentId: { not: null } },
    include: { parent: true },
    take: 15,
  });

  const razlozi = [
    'Bolest - prehlada',
    'Bolest - temperatura',
    'Ljekarski pregled',
    'Porodična proslava',
    'Putovanje sa porodicom',
    'Posjeta rodbini',
    'Školske obaveze',
    'Sportsko takmičenje',
    'Vjerski praznik',
    'Porodični razlozi',
  ];

  let odsustvoCount = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (const student of students) {
    if (!student.parent) continue;

    // 2-4 odsustva po učeniku
    const numOdsustva = 2 + Math.floor(Math.random() * 3);

    for (let i = 0; i < numOdsustva; i++) {
      // Različiti datumi: neki prošli (EVIDENTIRANO), neki budući (NAJAVLJENO)
      const isPast = Math.random() > 0.3;
      const daysOffset = isPast
        ? -Math.floor(Math.random() * 60)
        : Math.floor(Math.random() * 30) + 1;

      const datum = new Date(today.getTime() + daysOffset * 24 * 60 * 60 * 1000);

      // Provjeri da li već postoji odsustvo za taj datum
      const existing = await prisma.odsustvo.findUnique({
        where: { studentId_datum: { studentId: student.id, datum } },
      });
      if (existing) continue;

      await prisma.odsustvo.create({
        data: {
          organizationId: orgId,
          studentId: student.id,
          parentId: student.parent.id,
          datum,
          razlog: razlozi[Math.floor(Math.random() * razlozi.length)],
          status: isPast ? 'EVIDENTIRANO' : 'NAJAVLJENO',
        },
      });

      odsustvoCount++;
    }
  }

  console.log(`✅ Created ${odsustvoCount} additional odsustva`);
}

/**
 * Seed More Student Notes
 */
async function seedMoreStudentNotes() {
  console.log('📝 Seeding More Student Notes...');

  const orgId = 'org_1';

  // Dohvati studente i mualime
  const students = await prisma.student.findMany({
    where: { organizationId: orgId },
    take: 20,
  });

  const mualims = await prisma.mualim.findMany({
    where: { organizationId: orgId },
  });

  if (mualims.length === 0) {
    console.log('⚠️  Skipping more notes - no mualims');
    return;
  }

  const noteTemplates = [
    // PROGRESS
    { category: 'PROGRESS' as const, content: 'Učenik pokazuje odličan napredak u učenju novih sura. Posebno dobro mu ide memorisanje.', isPrivate: false },
    { category: 'PROGRESS' as const, content: 'Napredak u tedžvidu je primjetan. Pravila izgovora su sve bolja.', isPrivate: false },
    { category: 'PROGRESS' as const, content: 'Završio je sve lekcije iz prvog dijela stepena. Spreman za nastavak.', isPrivate: false },
    { category: 'PROGRESS' as const, content: 'Rezultati na kvizovima su sve bolji. Vidljiv je trud i rad kod kuće.', isPrivate: false },
    { category: 'PROGRESS' as const, content: 'Trebalo bi više vježbati arapska slova. Neki harfovi još nisu jasni.', isPrivate: true },

    // BEHAVIOR
    { category: 'BEHAVIOR' as const, content: 'Učenik se ponaša uzorno na nastavi. Uvijek je pažljiv i disciplinovan.', isPrivate: false },
    { category: 'BEHAVIOR' as const, content: 'Pomaže mlađim učenicima što je zaista lijepo vidjeti.', isPrivate: false },
    { category: 'BEHAVIOR' as const, content: 'Primjećujem da je u posljednje vrijeme malo nemiran. Možda porazgovarati sa roditeljima.', isPrivate: true },
    { category: 'BEHAVIOR' as const, content: 'Redovno dolazi na nastavu i nikad ne kasni.', isPrivate: false },
    { category: 'BEHAVIOR' as const, content: 'Pokazuje veliku zainteresovanost za dodatne aktivnosti.', isPrivate: false },

    // GENERAL
    { category: 'GENERAL' as const, content: 'Roditelji su vrlo angažovani i redovno prate napredak djeteta.', isPrivate: true },
    { category: 'GENERAL' as const, content: 'Preporučujem dodatne materijale za učenje kod kuće.', isPrivate: false },
    { category: 'GENERAL' as const, content: 'Učenik je spreman za prelazak na sljedeći stepen.', isPrivate: false },
    { category: 'GENERAL' as const, content: 'Potrebna je dodatna pažnja na izgovor nekih harfova.', isPrivate: true },
    { category: 'GENERAL' as const, content: 'Učestvovao je na takmičenju i postigao odličan rezultat.', isPrivate: false },
  ];

  let noteCount = 0;

  for (let i = 0; i < students.length; i++) {
    const student = students[i];
    const mualim = mualims[i % mualims.length];

    // 1-3 napomene po učeniku
    const numNotes = 1 + Math.floor(Math.random() * 3);

    for (let j = 0; j < numNotes; j++) {
      const template = noteTemplates[(i + j) % noteTemplates.length];
      const noteId = `note_comp_${student.id}_${j + 1}`;

      // Provjeri da li već postoji
      const existing = await prisma.studentNote.findUnique({ where: { id: noteId } });
      if (existing) continue;

      // Različiti datumi (zadnjih 90 dana)
      const daysAgo = Math.floor(Math.random() * 90);
      const createdAt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

      await prisma.studentNote.create({
        data: {
          id: noteId,
          organizationId: orgId,
          studentId: student.id,
          mualimId: mualim.id,
          category: template.category,
          content: template.content,
          isPrivate: template.isPrivate,
          read: Math.random() > 0.3,
          createdAt,
        },
      });

      noteCount++;
    }
  }

  console.log(`✅ Created ${noteCount} additional student notes`);
}

/**
 * Seed More Alumni
 */
async function seedMoreAlumni() {
  console.log('🎓 Seeding More Alumni...');

  const alumniData = [
    // 2020
    { id: 'alumni_20_1', firstName: 'Senad', lastName: 'Kovacevic', orgId: 'org_1', graduatedYear: 2020, enrolledYear: 2016 },
    { id: 'alumni_20_2', firstName: 'Azra', lastName: 'Hadzic', orgId: 'org_1', graduatedYear: 2020, enrolledYear: 2017 },
    { id: 'alumni_20_3', firstName: 'Tarik', lastName: 'Mujic', orgId: 'org_1', graduatedYear: 2020, enrolledYear: 2016 },

    // 2021
    { id: 'alumni_21_1', firstName: 'Emina', lastName: 'Ibrahimovic', orgId: 'org_1', graduatedYear: 2021, enrolledYear: 2017 },
    { id: 'alumni_21_2', firstName: 'Nedim', lastName: 'Hasanovic', orgId: 'org_1', graduatedYear: 2021, enrolledYear: 2018 },
    { id: 'alumni_21_3', firstName: 'Lejla', lastName: 'Delic', orgId: 'org_1', graduatedYear: 2021, enrolledYear: 2017 },
    { id: 'alumni_21_4', firstName: 'Faruk', lastName: 'Efendic', orgId: 'org_1', graduatedYear: 2021, enrolledYear: 2018 },

    // 2022
    { id: 'alumni_22_1', firstName: 'Amina', lastName: 'Fazlic', orgId: 'org_1', graduatedYear: 2022, enrolledYear: 2018 },
    { id: 'alumni_22_2', firstName: 'Kenan', lastName: 'Causevic', orgId: 'org_1', graduatedYear: 2022, enrolledYear: 2019 },
    { id: 'alumni_22_3', firstName: 'Sara', lastName: 'Suljic', orgId: 'org_1', graduatedYear: 2022, enrolledYear: 2018 },
    { id: 'alumni_22_4', firstName: 'Haris', lastName: 'Alic', orgId: 'org_1', graduatedYear: 2022, enrolledYear: 2019 },
    { id: 'alumni_22_5', firstName: 'Dina', lastName: 'Sarajlic', orgId: 'org_1', graduatedYear: 2022, enrolledYear: 2018 },

    // 2023
    { id: 'alumni_23_1', firstName: 'Armin', lastName: 'Mahmutovic', orgId: 'org_1', graduatedYear: 2023, enrolledYear: 2019 },
    { id: 'alumni_23_2', firstName: 'Naida', lastName: 'Beganovic', orgId: 'org_1', graduatedYear: 2023, enrolledYear: 2020 },
    { id: 'alumni_23_3', firstName: 'Emir', lastName: 'Ceric', orgId: 'org_1', graduatedYear: 2023, enrolledYear: 2019 },
    { id: 'alumni_23_4', firstName: 'Lamija', lastName: 'Dizdarevic', orgId: 'org_1', graduatedYear: 2023, enrolledYear: 2020 },
    { id: 'alumni_23_5', firstName: 'Bakir', lastName: 'Filipovic', orgId: 'org_1', graduatedYear: 2023, enrolledYear: 2019 },
    { id: 'alumni_23_6', firstName: 'Zehra', lastName: 'Grabovica', orgId: 'org_1', graduatedYear: 2023, enrolledYear: 2020 },

    // 2024
    { id: 'alumni_24_1', firstName: 'Hamza', lastName: 'Halilovic', orgId: 'org_1', graduatedYear: 2024, enrolledYear: 2020 },
    { id: 'alumni_24_2', firstName: 'Ajla', lastName: 'Imamovic', orgId: 'org_1', graduatedYear: 2024, enrolledYear: 2021 },
    { id: 'alumni_24_3', firstName: 'Ibrahim', lastName: 'Jahic', orgId: 'org_1', graduatedYear: 2024, enrolledYear: 2020 },
    { id: 'alumni_24_4', firstName: 'Selma', lastName: 'Karic', orgId: 'org_1', graduatedYear: 2024, enrolledYear: 2021 },
    { id: 'alumni_24_5', firstName: 'Omar', lastName: 'Latic', orgId: 'org_1', graduatedYear: 2024, enrolledYear: 2020 },
    { id: 'alumni_24_6', firstName: 'Merjem', lastName: 'Mesic', orgId: 'org_1', graduatedYear: 2024, enrolledYear: 2021 },
    { id: 'alumni_24_7', firstName: 'Faris', lastName: 'Nuhanovic', orgId: 'org_1', graduatedYear: 2024, enrolledYear: 2020 },
  ];

  const mualimNames = ['Hfz. Muhamed Efendic', 'Hfz. Ahmed Hasic', 'Mualim Kenan Alic', 'Mualima Amina Delic'];
  const badges = ['ustrajnost', 'odlican_uspjeh', 'pomocnik', 'redovnost', 'takmicenje'];

  let alumniCount = 0;

  for (const alumni of alumniData) {
    // Provjeri da li već postoji
    const existing = await prisma.alumni.findUnique({ where: { id: alumni.id } });
    if (existing) continue;

    // Generiraj completedSteps za sva 4 stepena
    const completedSteps = [];
    let currentDate = new Date(alumni.enrolledYear, 8, 1);

    for (let s = 1; s <= 4; s++) {
      currentDate = new Date(currentDate.getTime() + (8 + Math.random() * 4) * 30 * 24 * 60 * 60 * 1000);
      completedSteps.push({
        stepen: s,
        mualimName: mualimNames[(s - 1) % mualimNames.length],
        completedAt: currentDate.toISOString(),
      });
    }

    // Nasumični badges (1-3)
    const numBadges = 1 + Math.floor(Math.random() * 3);
    const selectedBadges = badges.sort(() => Math.random() - 0.5).slice(0, numBadges);

    await prisma.alumni.create({
      data: {
        id: alumni.id,
        organizationId: alumni.orgId,
        firstName: alumni.firstName,
        lastName: alumni.lastName,
        dateOfBirth: getRandomDate(2005, 2012),
        city: 'Prizren',
        enrolledAt: new Date(alumni.enrolledYear, 8, 1),
        graduatedAt: new Date(alumni.graduatedYear, 5, 15),
        completedSteps,
        quizResults: [
          { quizTitle: 'Kviz Stepena 1', score: 70 + Math.floor(Math.random() * 30), maxScore: 100 },
          { quizTitle: 'Kviz Stepena 2', score: 65 + Math.floor(Math.random() * 35), maxScore: 100 },
          { quizTitle: 'Kviz Stepena 3', score: 60 + Math.floor(Math.random() * 40), maxScore: 100 },
          { quizTitle: 'Kviz Stepena 4', score: 75 + Math.floor(Math.random() * 25), maxScore: 100 },
        ],
        badges: selectedBadges,
      },
    });

    alumniCount++;
  }

  console.log(`✅ Created ${alumniCount} additional alumni records`);
}

/**
 * Seed Stepen Completions
 */
async function seedStepenCompletions() {
  console.log('🏅 Seeding Stepen Completions...');

  const orgId = 'org_1';

  // Dohvati studente na stepenima 2, 3, 4 (oni su završili prethodne)
  const students = await prisma.student.findMany({
    where: { organizationId: orgId, stepen: { gt: 1 } },
    include: { mualim: true },
  });

  let completionCount = 0;

  for (const student of students) {
    const mualimName = student.mualim
      ? `${student.mualim.firstName} ${student.mualim.lastName}`
      : 'Muhamed Efendic';
    const verifiedBy = student.mualimId || 'mualim_1';

    // Za svaki stepen manji od trenutnog, kreiraj StepenCompletion
    for (let s = 1; s < student.stepen; s++) {
      // Provjeri da li već postoji
      const existing = await prisma.stepenCompletion.findUnique({
        where: { studentId_stepen: { studentId: student.id, stepen: s } },
      });
      if (existing) continue;

      // Datum završetka - nasumično u prošlosti
      const monthsAgo = (student.stepen - s) * 6 + Math.floor(Math.random() * 6);
      const completedAt = new Date(Date.now() - monthsAgo * 30 * 24 * 60 * 60 * 1000);

      await prisma.stepenCompletion.create({
        data: {
          studentId: student.id,
          stepen: s,
          completedAt,
          verifiedById: verifiedBy,
          mualimName,
        },
      });

      completionCount++;
    }
  }

  console.log(`✅ Created ${completionCount} stepen completions`);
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

    // 17. Learning Materials (tekstualni opisi za svaku lekciju)
    await seedLearningMaterials();

    // 18. Holidays (islamski praznici i školski raspusti)
    await seedHolidays();

    // 19. Additional Odsustva (više test odsustva)
    await seedAdditionalOdsustva();

    // 20. Quick Login Users (Mualim i Parent za quick login)
    await seedQuickLoginUsers();

    // 21. Quick Login Students (povezivanje mock korisnika sa Student recordima)
    await seedQuickLoginStudents();

    // ============================================
    // COMPREHENSIVE DATA FOR PRESENTATION
    // ============================================

    // 22. Comprehensive Messages (25+ poruka)
    await seedComprehensiveMessages();

    // 23. All Quizzes (8 kvizova - 2 po stepenu)
    await seedAllQuizzes();

    // 24. Quiz Attempts for Leaderboards
    await seedQuizAttempts();

    // 25. Lesson Completions
    await seedLessonCompletions();

    // 26. More Odsustva
    await seedMoreOdsustva();

    // 27. More Student Notes
    await seedMoreStudentNotes();

    // 28. More Alumni
    await seedMoreAlumni();

    // 29. Stepen Completions
    await seedStepenCompletions();

    console.log('\n✅ Database seed completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - Organizations: ${mockOrganizations.length}`);
    console.log(`   - User Accounts: ${mockUserAccounts.length} + dodatni`);
    console.log(`   - Memberships: ${mockMemberships.length} + dodatni`);
    console.log(`   - Mualims: ${mockMualims.length} + 4 dodatnih`);
    console.log(`   - Parents: ${mockParents.length}`);
    console.log(`   - Students: ${mockStudents.length} + 16 + 26 u novim razredima + 20 nesvrstanih`);
    console.log(`   - Lessons: 115 (I:23, II:28, III:50, IV:14)`);
    console.log(`   - Razredi: ${mockRazredi.length} + 8 novih`);
    console.log(`   - Messages: ${mockMessages.length} + 25 comprehensive`);
    console.log(`   - Student Notes: ${mockNotes.length} + 40+ additional`);
    console.log(`   - Alumni: 10 + 25 additional = 35 ukupno`);
    console.log(`   - Quizzes: 2 + 8 = 10 ukupno (sa pitanjima i pokušajima)`);
    console.log(`   - Learning Materials: 115 (tekstualni opisi za sve lekcije)`);
    console.log(`   - Holidays: 14 (7 po organizaciji)`);
    console.log(`   - Odsustva: 5 + 30+ additional`);
    console.log(`   - Lesson Completions: 100+ (based on student progress)`);
    console.log(`   - Stepen Completions: Za sve učenike na stepenima 2, 3, 4`);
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
