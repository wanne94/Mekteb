/**
 * Authentication Login API Route
 *
 * POST /api/auth/login - Authenticate user with email and password
 */

import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '../../../../lib/prisma';
import { logger } from '../../../../lib/utils/logger';

interface LoginRequest {
  email: string;
  password: string;
  organizationId: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: LoginRequest = await request.json();
    const { email, password, organizationId } = body;

    // Validacija
    if (!email || !password || !organizationId) {
      return NextResponse.json(
        { error: 'Email, password, and organizationId are required' },
        { status: 400 }
      );
    }

    // Pronađi user account po email-u
    const userAccount = await prisma.userAccount.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!userAccount) {
      logger.warn(`Login attempt for non-existent email: ${email}`);
      return NextResponse.json(
        { error: 'Pogrešan email ili lozinka' },
        { status: 401 }
      );
    }

    // Provjeri da li je account aktivan
    if (userAccount.status !== 'ACTIVE') {
      logger.warn(`Login attempt for suspended account: ${email}`);
      return NextResponse.json(
        { error: 'Korisnički račun je suspendovan' },
        { status: 403 }
      );
    }

    // Verificiraj password sa bcrypt
    const isPasswordValid = await bcrypt.compare(password, userAccount.passwordHash);

    if (!isPasswordValid) {
      logger.warn(`Failed login attempt for email: ${email}`);
      return NextResponse.json(
        { error: 'Pogrešan email ili lozinka' },
        { status: 401 }
      );
    }

    // Pronađi membership za ovu organizaciju
    const membership = await prisma.organizationMembership.findFirst({
      where: {
        userId: userAccount.id,
        organizationId: organizationId,
      },
      include: {
        organization: true,
      },
    });

    if (!membership) {
      logger.warn(`User ${email} attempted to access org ${organizationId} without membership`);
      return NextResponse.json(
        { error: 'Nemate pristup ovoj organizaciji' },
        { status: 403 }
      );
    }

    // Provjeri da li je membership aktivan
    if (membership.status !== 'ACTIVE') {
      logger.warn(`User ${email} has suspended membership in org ${organizationId}`);
      return NextResponse.json(
        { error: 'Vaš pristup ovoj organizaciji je suspendovan' },
        { status: 403 }
      );
    }

    // Pronađi role-specific podatke (Student, Mualim, Parent)
    let roleData = null;

    if (membership.role === 'DIJETE') {
      roleData = await prisma.student.findFirst({
        where: { userId: userAccount.id, organizationId },
        include: {
          mualim: true,
          parent: true,
        },
      });
    } else if (membership.role === 'MUALIM') {
      roleData = await prisma.mualim.findFirst({
        where: { userId: userAccount.id, organizationId },
        include: {
          students: true,
          razredi: true,
        },
      });
    } else if (membership.role === 'PARENT') {
      roleData = await prisma.parent.findFirst({
        where: { userId: userAccount.id, organizationId },
        include: {
          children: true,
        },
      });
    }

    logger.info(`Successful login for ${email} in org ${organizationId}`);

    // Vrati session podatke
    return NextResponse.json({
      user: {
        id: userAccount.id,
        email: userAccount.email,
        firstName: userAccount.firstName,
        lastName: userAccount.lastName,
        globalRole: userAccount.globalRole,
      },
      membership: {
        id: membership.id,
        organizationId: membership.organizationId,
        organizationSlug: membership.organization.slug,
        organizationName: membership.organization.name,
        role: membership.role,
        metadata: membership.metadata,
      },
      roleData,
    });
  } catch (error) {
    logger.error('Login error:', error);
    return NextResponse.json(
      { error: 'Greška prilikom prijave' },
      { status: 500 }
    );
  }
}
