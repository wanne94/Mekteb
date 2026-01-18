/**
 * API Route: /api/organizations
 *
 * GET  - Lista organizacija za trenutnog korisnika
 * POST - Kreiranje nove organizacije (SUPER_ADMIN only)
 *
 * Authentication: Required
 * Authorization:
 *   - GET: Returns only organizations user has membership in
 *   - POST: SUPER_ADMIN only
 */

import { NextRequest, NextResponse } from 'next/server';
import { getAllOrganizations, createOrganization } from '@/lib/db/organizations';
import { createOrganizationSchema } from '@/lib/validation/schemas';
import { successResponse, errorResponse, handlePrismaError, createError } from '@/lib/utils/errors';
import { logger } from '@/lib/utils/logger';
import {
  withApiAuth,
  type AuthenticatedRequest,
} from '@/lib/middleware/api-auth';

/**
 * GET /api/organizations
 * Returns organizations the user has access to
 */
async function handleGET(
  request: NextRequest,
  auth: AuthenticatedRequest
): Promise<NextResponse> {
  try {
    logger.info(`GET /api/organizations by user: ${auth.userId}`);

    // SUPER_ADMIN can see all organizations
    if (auth.globalRole === 'SUPER_ADMIN') {
      const organizations = await getAllOrganizations();
      return NextResponse.json(successResponse(organizations));
    }

    // Regular users only see their organizations
    const userOrganizations = auth.memberships.map((m) => ({
      id: m.organization.id,
      name: m.organization.name,
      slug: m.organization.slug,
      role: m.role,
    }));

    return NextResponse.json(successResponse(userOrganizations));
  } catch (error) {
    logger.error('Error fetching organizations', error);
    const { response } = errorResponse(handlePrismaError(error));
    return response;
  }
}

/**
 * POST /api/organizations
 * Create new organization - SUPER_ADMIN only
 */
async function handlePOST(
  request: NextRequest,
  auth: AuthenticatedRequest
): Promise<NextResponse> {
  try {
    // Only SUPER_ADMIN can create organizations
    if (auth.globalRole !== 'SUPER_ADMIN') {
      return NextResponse.json(
        { error: 'Samo administrator može kreirati organizacije' },
        { status: 403 }
      );
    }

    const body = await request.json();

    logger.info(`POST /api/organizations by user: ${auth.userId}`, { body });

    // Validacija
    const parsed = createOrganizationSchema.safeParse(body);
    if (!parsed.success) {
      const { response } = errorResponse(
        createError.validation(
          'Nevažeći podaci',
          parsed.error.issues.map((e) => `${e.path.join('.')}: ${e.message}`)
        )
      );
      return response;
    }

    // Kreiranje
    const organization = await createOrganization(parsed.data);

    logger.info(`User ${auth.userId} created organization: ${organization.id}`);

    return NextResponse.json(successResponse(organization), { status: 201 });
  } catch (error) {
    logger.error('Error creating organization', error);
    const { response } = errorResponse(handlePrismaError(error));
    return response;
  }
}

export const GET = withApiAuth(handleGET);
export const POST = withApiAuth(handlePOST);
