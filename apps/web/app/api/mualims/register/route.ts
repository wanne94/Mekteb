/**
 * Register Mualim API Route
 * Kreira novog mualima sa UserAccount, Membership i Mualim recordima
 */

import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '../../../../lib/prisma';
import { logger } from '../../../../lib/utils/logger';

interface RegisterMualimInput {
  organizationId: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: RegisterMualimInput = await request.json();

    // Validacija
    if (!body.organizationId || !body.email || !body.password || !body.firstName || !body.lastName) {
      return NextResponse.json(
        { error: 'Sva obavezna polja moraju biti popunjena' },
        { status: 400 }
      );
    }

    // Provjeri da li email već postoji
    const existingUser = await prisma.userAccount.findUnique({
      where: { email: body.email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Korisnik sa ovom email adresom već postoji' },
        { status: 400 }
      );
    }

    // Provjeri da li organizacija postoji
    const organization = await prisma.organization.findUnique({
      where: { id: body.organizationId },
    });

    if (!organization) {
      return NextResponse.json(
        { error: 'Organizacija nije pronađena' },
        { status: 404 }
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
          phone: body.phone,
          globalRole: 'USER',
          status: 'ACTIVE',
        },
      });

      // 2. Kreiraj OrganizationMembership
      const membership = await tx.organizationMembership.create({
        data: {
          userId: userAccount.id,
          organizationId: body.organizationId,
          role: 'MUALIM',
          status: 'ACTIVE',
        },
      });

      // 3. Kreiraj Mualim record
      const mualim = await tx.mualim.create({
        data: {
          organizationId: body.organizationId,
          userId: userAccount.id,
          membershipId: membership.id,
          firstName: body.firstName,
          lastName: body.lastName,
          email: body.email,
          phone: body.phone,
        },
      });

      return { userAccount, membership, mualim };
    });

    logger.info(`Created new mualim: ${result.mualim.id} for user: ${result.userAccount.id}`);

    return NextResponse.json(
      {
        message: 'Mualim uspješno kreiran',
        mualim: {
          id: result.mualim.id,
          firstName: result.mualim.firstName,
          lastName: result.mualim.lastName,
          email: result.mualim.email,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    logger.error('Error registering mualim:', error);
    return NextResponse.json(
      { error: 'Greška pri kreiranju mualima' },
      { status: 500 }
    );
  }
}
