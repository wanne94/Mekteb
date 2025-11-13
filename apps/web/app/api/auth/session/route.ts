/**
 * Authentication Session API Route
 *
 * GET /api/auth/session - Get current user session
 */

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { logger } from '../../../../lib/utils/logger';

export async function GET(request: NextRequest) {
  try {
    // Čitaj session iz cookie-a
    const sessionCookie = request.cookies.get('mekteb_auth_session');

    if (!sessionCookie) {
      return NextResponse.json(
        { error: 'No active session' },
        { status: 401 }
      );
    }

    let sessionData;
    try {
      sessionData = JSON.parse(sessionCookie.value);
    } catch {
      return NextResponse.json(
        { error: 'Invalid session data' },
        { status: 401 }
      );
    }

    const { userId, organizationId } = sessionData;

    if (!userId || !organizationId) {
      return NextResponse.json(
        { error: 'Invalid session format' },
        { status: 401 }
      );
    }

    // Verifikuj da user i dalje postoji i aktivan je
    const userAccount = await prisma.userAccount.findUnique({
      where: { id: userId },
    });

    if (!userAccount || userAccount.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Session expired or user inactive' },
        { status: 401 }
      );
    }

    // Verifikuj membership
    const membership = await prisma.organizationMembership.findFirst({
      where: {
        userId,
        organizationId,
      },
      include: {
        organization: true,
      },
    });

    if (!membership || membership.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Membership expired or inactive' },
        { status: 401 }
      );
    }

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
    });
  } catch (error) {
    logger.error('Session retrieval error:', error);
    return NextResponse.json(
      { error: 'Failed to retrieve session' },
      { status: 500 }
    );
  }
}
