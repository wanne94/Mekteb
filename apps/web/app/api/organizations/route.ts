/**
 * API Route: /api/organizations
 *
 * GET  - Lista svih organizacija
 * POST - Kreiranje nove organizacije
 */

import { NextRequest, NextResponse } from 'next/server';
import { getAllOrganizations, createOrganization } from '@/lib/db/organizations';
import { createOrganizationSchema } from '@/lib/validation/schemas';
import { successResponse, errorResponse, handlePrismaError, createError } from '@/lib/utils/errors';
import { logger } from '@/lib/utils/logger';

/**
 * GET /api/organizations
 * Dohvati sve organizacije
 */
export async function GET() {
  try {
    logger.info('GET /api/organizations');

    const organizations = await getAllOrganizations();

    return NextResponse.json(successResponse(organizations));
  } catch (error) {
    logger.error('Error fetching organizations', error);
    const { response } = errorResponse(handlePrismaError(error));
    return response;
  }
}

/**
 * POST /api/organizations
 * Kreiraj novu organizaciju
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    logger.info('POST /api/organizations', { body });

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

    return NextResponse.json(successResponse(organization), { status: 201 });
  } catch (error) {
    logger.error('Error creating organization', error);
    const { response } = errorResponse(handlePrismaError(error));
    return response;
  }
}
