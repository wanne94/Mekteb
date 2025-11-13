/**
 * Prisma Seed Script
 *
 * Migracija mock podataka iz packages/shared/src/data u PostgreSQL bazu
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
import { subjects as mockSubjects } from '../../../packages/shared/src/data/subjects';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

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
    // Koristimo bcrypt za pravi password hashing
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
    // Pronađi ili kreiraj user account za ovog mualima
    let userAccount = mockUserAccounts.find(
      (user) => user.email === mualim.email
    );

    let userId: string;

    let membershipId: string;

    if (!userAccount) {
      // Kreiraj novi user account za mualima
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

      // Kreiraj membership za ovog korisnika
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
      userId = userAccount.id;

      // Pronađi postojeći membership
      const membership = await prisma.organizationMembership.findFirst({
        where: {
          userId: userAccount.id,
          organizationId: mualim.organization_id,
          role: 'MUALIM',
        },
      });

      if (!membership) {
        throw new Error(`No membership found for mualim user: ${userAccount.email}`);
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
    // Pronađi ili kreiraj user account za ovog roditelja
    let userAccount = mockUserAccounts.find(
      (user) => user.email === parent.email
    );

    let userId: string;
    let membershipId: string;

    if (!userAccount) {
      // Kreiraj novi user account za roditelja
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

      // Kreiraj membership za ovog korisnika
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
      userId = userAccount.id;

      // Pronađi postojeći membership
      const membership = await prisma.organizationMembership.findFirst({
        where: {
          userId: userAccount.id,
          organizationId: parent.organization_id,
          role: 'PARENT',
        },
      });

      if (!membership) {
        throw new Error(`No membership found for parent user: ${userAccount.email}`);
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
    // Email je u formatu ime.prezime@mekteb.ba
    const email = `${student.firstName.toLowerCase()}.${student.lastName.toLowerCase()}@mekteb.ba`;

    // Pronađi ili kreiraj user account za ovog studenta
    let userAccount = mockUserAccounts.find((user) => user.email === email);
    let userId: string;
    let membershipId: string;

    if (!userAccount) {
      // Kreiraj novi user account za studenta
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

      // Kreiraj membership za ovog korisnika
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
      userId = userAccount.id;

      // Pronađi postojeći membership
      const membership = await prisma.organizationMembership.findFirst({
        where: {
          userId: userAccount.id,
          organizationId: student.organization_id,
          role: 'DIJETE',
        },
      });

      if (!membership) {
        throw new Error(`No membership found for student user: ${email}`);
      }

      membershipId = membership.id;
    }

    // Pronađi parent ID
    const parent = mockParents.find((p) => p.id === student.parentId);
    const parentDbId = parent ? `parent_${parent.id}` : undefined;

    // Pronađi mualim ID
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
 * Seed Subjects
 */
async function seedSubjects() {
  console.log('📖 Seeding Subjects...');

  for (const subject of mockSubjects) {
    await prisma.subject.upsert({
      where: { id: `subject_${subject.id}` },
      update: {},
      create: {
        id: `subject_${subject.id}`,
        name: subject.name,
        stepen: subject.stepen,
        oblast: subject.oblast,
        description: subject.description || '',
        color: subject.color,
      },
    });

    // Seed lessons za ovaj subject
    if (subject.lessons && subject.lessons.length > 0) {
      for (const lesson of subject.lessons) {
        await prisma.lesson.upsert({
          where: { id: `lesson_${subject.id}_${lesson.id}` },
          update: {},
          create: {
            id: `lesson_${subject.id}_${lesson.id}`,
            subjectId: `subject_${subject.id}`,
            title: lesson.title,
            orderIndex: lesson.orderIndex || 0,
          },
        });
      }
    }
  }

  console.log(`✅ Created ${mockSubjects.length} subjects`);
}

/**
 * Seed Razredi (Classes) and their student memberships
 */
async function seedRazredi() {
  console.log('🏫 Seeding Razredi...');

  for (const razred of mockRazredi) {
    // Pronađi mualim ID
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

    // Kreiraj RazredStudent relacije (many-to-many)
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
 * Main seed function
 */
async function main() {
  console.log('🌱 Starting database seed...\n');

  try {
    // 1. Organizations
    await seedOrganizations();

    // 2. User Accounts (sa bcrypt password hashing)
    await seedUserAccounts();

    // 3. Memberships
    await seedMemberships();

    // 4. Mualims (Teachers)
    await seedMualims();

    // 5. Parents
    await seedParents();

    // 6. Students (sa progress objektima)
    await seedStudents();

    // 7. Subjects and Lessons
    await seedSubjects();

    // 8. Razredi (Classes) and student enrollments
    await seedRazredi();

    console.log('\n✅ Database seed completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - Organizations: ${mockOrganizations.length}`);
    console.log(`   - User Accounts: ${mockUserAccounts.length}`);
    console.log(`   - Memberships: ${mockMemberships.length}`);
    console.log(`   - Mualims: ${mockMualims.length}`);
    console.log(`   - Parents: ${mockParents.length}`);
    console.log(`   - Students: ${mockStudents.length}`);
    console.log(`   - Subjects: ${mockSubjects.length}`);
    console.log(`   - Razredi: ${mockRazredi.length}`);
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
