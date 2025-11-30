/**
 * Parents API Route
 */

import { NextRequest, NextResponse } from 'next/server';
import { getParents, createParent, getParentByUserId } from '../../../lib/db/parents';
import { logger } from '../../../lib/utils/logger';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const organizationId = searchParams.get('organizationId');
    const userId = searchParams.get('userId');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    // Ako je specificiran userId, vrati samo tog roditelja sa djecom
    if (userId) {
      const parent = await getParentByUserId(userId, organizationId);
      return NextResponse.json(parent);
    }

    const parents = await getParents(organizationId);
    return NextResponse.json(parents);
  } catch (error) {
    logger.error('Error fetching parents:', error);
    return NextResponse.json(
      { error: 'Failed to fetch parents' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.organizationId || !body.userId || !body.membershipId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const parent = await createParent(body);
    logger.info(`Created new parent: ${parent.id}`);

    return NextResponse.json(parent, { status: 201 });
  } catch (error) {
    logger.error('Error creating parent:', error);
    return NextResponse.json(
      { error: 'Failed to create parent' },
      { status: 500 }
    );
  }
}
