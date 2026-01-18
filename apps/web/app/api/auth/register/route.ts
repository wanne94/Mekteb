/**
 * Public Registration API Route
 * Kreira novog korisnika (roditelj ili učenik) sa odabirom mekteba
 *
 * Authentication: None (javni endpoint)
 * Authorization: None (javna registracija)
 */

import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '../../../../lib/prisma';
import { logger } from '../../../../lib/utils/logger';

interface RegisterInput {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  userType: 'parent' | 'student';
  organizationId: string;
}

// Email format validacija
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Password strength validacija (min 8 chars, slova i brojevi)
function isValidPassword(password: string): boolean {
  if (password.length < 8) return false;
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  return hasLetter && hasNumber;
}

// UUID format validacija
function isValidUUID(uuid: string): boolean {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid) || /^org_\d+$/.test(uuid); // Also allow org_1, org_2 format
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body: RegisterInput = await request.json();

    // Validacija svih obaveznih polja
    if (
      !body.email ||
      !body.password ||
      !body.confirmPassword ||
      !body.firstName ||
      !body.lastName ||
      !body.userType ||
      !body.organizationId
    ) {
      return NextResponse.json(
        { error: 'Sva obavezna polja moraju biti popunjena' },
        { status: 400 }
      );
    }

    // Validacija firstName i lastName (min 2 chars)
    if (body.firstName.trim().length < 2 || body.lastName.trim().length < 2) {
      return NextResponse.json(
        { error: 'Ime i prezime moraju imati najmanje 2 karaktera' },
        { status: 400 }
      );
    }

    // Email format validacija
    if (!isValidEmail(body.email)) {
      return NextResponse.json(
        { error: 'Unesite ispravnu email adresu' },
        { status: 400 }
      );
    }

    // Password validacija
    if (!isValidPassword(body.password)) {
      return NextResponse.json(
        {
          error:
            'Lozinka mora imati najmanje 8 karaktera i sadržavati slova i brojeve',
        },
        { status: 400 }
      );
    }

    // Password match validacija
    if (body.password !== body.confirmPassword) {
      return NextResponse.json(
        { error: 'Lozinke se ne podudaraju' },
        { status: 400 }
      );
    }

    // UserType validacija
    if (body.userType !== 'parent' && body.userType !== 'student') {
      return NextResponse.json(
        { error: 'Tip korisnika mora biti "parent" ili "student"' },
        { status: 400 }
      );
    }

    // OrganizationId format validacija
    if (!isValidUUID(body.organizationId)) {
      return NextResponse.json(
        { error: 'Nevažeći format ID-a organizacije' },
        { status: 400 }
      );
    }

    // Provjeri da li email već postoji
    const existingUser = await prisma.userAccount.findUnique({
      where: { email: body.email },
    });

    if (existingUser) {
      return NextResponse.json({ error: 'Email već postoji' }, { status: 400 });
    }

    // Provjeri da li organizacija postoji i da je aktivna
    const organization = await prisma.organization.findUnique({
      where: { id: body.organizationId },
    });

    if (!organization || organization.status !== 'active') {
      return NextResponse.json(
        { error: 'Odabrani mekteb ne postoji ili nije aktivan' },
        { status: 400 }
      );
    }

    // Hash password
    const passwordHash = await bcrypt.hash(body.password, 10);

    // Kreiraj sve u transakciji
    const result = await prisma.$transaction(async (tx) => {
      // 1. Kreiraj UserAccount
      const userAccount = await tx.userAccount.create({
        data: {
          email: body.email,
          passwordHash,
          firstName: body.firstName,
          lastName: body.lastName,
          globalRole: 'USER',
          status: 'ACTIVE',
        },
      });

      // 2. Kreiraj OrganizationMembership
      const membership = await tx.organizationMembership.create({
        data: {
          userId: userAccount.id,
          organizationId: body.organizationId,
          role: body.userType === 'parent' ? 'PARENT' : 'DIJETE',
          status: 'ACTIVE',
        },
      });

      // 3. Kreiraj Parent ili Student record
      if (body.userType === 'parent') {
        const parent = await tx.parent.create({
          data: {
            userId: userAccount.id,
            membershipId: membership.id,
            organizationId: body.organizationId,
            firstName: body.firstName,
            lastName: body.lastName,
            email: body.email,
          },
        });
        return { userAccount, membership, userRecord: parent };
      } else {
        const student = await tx.student.create({
          data: {
            userId: userAccount.id,
            membershipId: membership.id,
            organizationId: body.organizationId,
            firstName: body.firstName,
            lastName: body.lastName,
            email: body.email,
          },
        });
        return { userAccount, membership, userRecord: student };
      }
    });

    logger.info(
      `New user registered: ${result.userAccount.id} (${body.userType}) in org: ${body.organizationId}`
    );

    return NextResponse.json(
      {
        message: 'Registracija uspješna',
        user: {
          id: result.userAccount.id,
          email: result.userAccount.email,
          firstName: result.userAccount.firstName,
          lastName: result.userAccount.lastName,
          userType: body.userType,
          organizationId: body.organizationId,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    logger.error('Error during registration:', error);
    return NextResponse.json(
      { error: 'Greška pri registraciji. Molimo pokušajte ponovo.' },
      { status: 500 }
    );
  }
}
