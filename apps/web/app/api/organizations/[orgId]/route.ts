/**
 * API Route: /api/organizations/[orgId]
 *
 * GET    - Detalji organizacije
 * PATCH  - Ažuriranje organizacije
 * DELETE - Brisanje organizacije
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  getOrganizationById,
  updateOrganization,
  deleteOrganization,
} from '@/lib/db/organizations';
import { updateOrganizationSchema } from '@/lib/validation/schemas';
import {
  successResponse,
  errorResponse,
  handlePrismaError,
  createError,
} from '@/lib/utils/errors';
import { logger } from '@/lib/utils/logger';

type Params = {
  params: Promise<{
    orgId: string;
  }>;
};

/**
 * GET /api/organizations/[orgId]
 */
export async function GET(request: NextRequest, { params }: Params) {
  try {
    const { orgId } = await params;
    logger.info(`GET /api/organizations/${orgId}`);

    const organization = await getOrganizationById(orgId);

    if (!organization) {
      const { response } = errorResponse(createError.notFound('Organizacija', orgId));
      return response;
    }

    return NextResponse.json(successResponse(organization));
  } catch (error) {
    logger.error('Error fetching organization', error);
    const { response } = errorResponse(handlePrismaError(error));
    return response;
  }
}

/**
 * PATCH /api/organizations/[orgId]
 */
export async function PATCH(request: NextRequest, { params }: Params) {
  try {
    const { orgId } = await params;
    const body = await request.json();

    logger.info(`PATCH /api/organizations/${orgId}`, { body });

    // Validacija
    const parsed = updateOrganizationSchema.safeParse(body);
    if (!parsed.success) {
      const { response } = errorResponse(
        createError.validation(
          'Nevažeći podaci',
          parsed.error.issues.map((e) => `${e.path.join('.')}: ${e.message}`)
        )
      );
      return response;
    }

    // Ažuriranje
    const organization = await updateOrganization(orgId, parsed.data);

    return NextResponse.json(successResponse(organization));
  } catch (error) {
    logger.error('Error updating organization', error);
    const { response } = errorResponse(handlePrismaError(error));
    return response;
  }
}

/**
 * DELETE /api/organizations/[orgId]
 */
export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const { orgId } = await params;
    logger.info(`DELETE /api/organizations/${orgId}`);

    await deleteOrganization(orgId);

    return NextResponse.json(successResponse({ deleted: true }));
  } catch (error) {
    logger.error('Error deleting organization', error);
    const { response } = errorResponse(handlePrismaError(error));
    return response;
  }
}
