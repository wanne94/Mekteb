/**
 * API Authentication Middleware for Web Routes
 *
 * Provides authentication and authorization for web API routes using NextAuth sessions.
 * Validates that users have proper access to organizations and resources.
 */

import { NextRequest, NextResponse } from "next/server";
import { auth } from "../../auth";
import { logger } from "../utils/logger";
import type { OrganizationRole } from "../generated/prisma";

/**
 * Authenticated request context
 */
export interface AuthenticatedRequest {
  userId: string;
  email: string;
  globalRole: "SUPER_ADMIN" | "USER";
  memberships: {
    id: string;
    role: OrganizationRole;
    organizationId: string;
    organization: {
      id: string;
      name: string;
      slug: string;
    };
  }[];
}

/**
 * Organization access context
 */
export interface OrganizationAccess {
  organizationId: string;
  role: OrganizationRole;
  membershipId: string;
}

/**
 * Auth options for route handlers
 */
export interface ApiAuthOptions {
  /** Required roles for access (any of these roles grants access) */
  requiredRoles?: OrganizationRole[];
  /** Allow SUPER_ADMIN to bypass organization checks */
  allowSuperAdmin?: boolean;
  /** Allow unauthenticated access (for public endpoints) */
  allowPublic?: boolean;
}

/**
 * Get current session from NextAuth
 */
async function getSession(): Promise<AuthenticatedRequest | null> {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return null;
    }

    return {
      userId: session.user.id,
      email: session.user.email || "",
      globalRole: session.user.globalRole || "USER",
      memberships: session.user.memberships || [],
    };
  } catch (error) {
    logger.error("Error getting session:", error);
    return null;
  }
}

/**
 * Validate that user has access to the specified organization
 */
export function validateOrganizationAccess(
  auth: AuthenticatedRequest,
  organizationId: string,
  requiredRoles?: OrganizationRole[]
): OrganizationAccess | null {
  // SUPER_ADMIN can access any organization
  if (auth.globalRole === "SUPER_ADMIN") {
    // For SUPER_ADMIN, return a synthetic access with MODERATOR role
    const membership = auth.memberships.find(
      (m) => m.organizationId === organizationId
    );
    return {
      organizationId,
      role: membership?.role || "MODERATOR",
      membershipId: membership?.id || "",
    };
  }

  // Find membership for the organization
  const membership = auth.memberships.find(
    (m) => m.organizationId === organizationId
  );

  if (!membership) {
    return null;
  }

  // Check if user has required role
  if (requiredRoles && requiredRoles.length > 0) {
    if (!requiredRoles.includes(membership.role)) {
      return null;
    }
  }

  return {
    organizationId: membership.organizationId,
    role: membership.role,
    membershipId: membership.id,
  };
}

/**
 * Get organization ID from request (query params or body)
 */
export async function getOrganizationIdFromRequest(
  request: NextRequest
): Promise<string | null> {
  // Try query params first
  const searchParams = request.nextUrl.searchParams;
  const orgIdFromQuery = searchParams.get("organizationId");
  if (orgIdFromQuery) {
    return orgIdFromQuery;
  }

  // Try body for POST/PUT/PATCH requests
  if (["POST", "PUT", "PATCH"].includes(request.method)) {
    try {
      const clonedRequest = request.clone();
      const body = await clonedRequest.json();
      if (body.organizationId) {
        return body.organizationId;
      }
    } catch {
      // Body parsing failed, continue
    }
  }

  return null;
}

/**
 * Create unauthorized response
 */
export function unauthorizedResponse(
  message: string = "Nemate pristup ovom resursu"
): NextResponse {
  return NextResponse.json({ error: message }, { status: 401 });
}

/**
 * Create forbidden response
 */
export function forbiddenResponse(
  message: string = "Nemate dozvolu za ovu akciju"
): NextResponse {
  return NextResponse.json({ error: message }, { status: 403 });
}

/**
 * Create bad request response
 */
export function badRequestResponse(message: string): NextResponse {
  return NextResponse.json({ error: message }, { status: 400 });
}

/**
 * Create internal error response
 */
export function internalErrorResponse(
  message: string = "Greška na serveru"
): NextResponse {
  return NextResponse.json({ error: message }, { status: 500 });
}

/**
 * Higher-order function wrapper for authenticated API routes
 *
 * Usage:
 * ```ts
 * export const GET = withApiAuth(async (request, auth) => {
 *   // auth contains userId, memberships, etc.
 *   return NextResponse.json({ data: 'protected' });
 * });
 * ```
 */
export function withApiAuth<T = unknown>(
  handler: (
    request: NextRequest,
    auth: AuthenticatedRequest,
    context?: T
  ) => Promise<NextResponse>,
  options: ApiAuthOptions = {}
) {
  return async (request: NextRequest, context?: T): Promise<NextResponse> => {
    // Get session
    const session = await getSession();

    // Check if authentication is required
    if (!session) {
      if (options.allowPublic) {
        // Call handler with empty auth for public endpoints
        return handler(
          request,
          {
            userId: "",
            email: "",
            globalRole: "USER",
            memberships: [],
          },
          context
        );
      }
      logger.warn(`Unauthorized access attempt to ${request.nextUrl.pathname}`);
      return unauthorizedResponse("Morate biti prijavljeni");
    }

    // Check SUPER_ADMIN bypass
    if (options.allowSuperAdmin && session.globalRole === "SUPER_ADMIN") {
      return handler(request, session, context);
    }

    return handler(request, session, context);
  };
}

/**
 * Higher-order function wrapper for authenticated API routes with organization validation
 *
 * Usage:
 * ```ts
 * export const GET = withOrgAuth(async (request, auth, orgAccess) => {
 *   // auth contains userId, memberships
 *   // orgAccess contains organizationId, role, membershipId
 *   return NextResponse.json({ data: 'protected' });
 * }, { requiredRoles: ['MODERATOR', 'MUALIM'] });
 * ```
 */
export function withOrgAuth<T = unknown>(
  handler: (
    request: NextRequest,
    auth: AuthenticatedRequest,
    orgAccess: OrganizationAccess,
    context?: T
  ) => Promise<NextResponse>,
  options: ApiAuthOptions = {}
) {
  return async (request: NextRequest, context?: T): Promise<NextResponse> => {
    // Get session
    const session = await getSession();

    if (!session) {
      if (options.allowPublic) {
        return handler(
          request,
          {
            userId: "",
            email: "",
            globalRole: "USER",
            memberships: [],
          },
          {
            organizationId: "",
            role: "DIJETE",
            membershipId: "",
          },
          context
        );
      }
      logger.warn(`Unauthorized access attempt to ${request.nextUrl.pathname}`);
      return unauthorizedResponse("Morate biti prijavljeni");
    }

    // Get organization ID from request
    const organizationId = await getOrganizationIdFromRequest(request);

    if (!organizationId) {
      return badRequestResponse("organizationId je obavezan");
    }

    // Validate organization access
    const orgAccess = validateOrganizationAccess(
      session,
      organizationId,
      options.requiredRoles
    );

    if (!orgAccess) {
      logger.warn(
        `Access denied for user ${session.userId} to org ${organizationId}`
      );
      return forbiddenResponse("Nemate pristup ovoj organizaciji");
    }

    return handler(request, session, orgAccess, context);
  };
}
