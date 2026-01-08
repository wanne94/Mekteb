/**
 * JWT Authentication Middleware for Mobile API
 *
 * Provides helper functions for verifying JWT tokens and extracting user data
 * from the Authorization header in mobile API requests.
 */

import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { logger } from "../utils/logger";

/**
 * Decoded JWT token payload structure
 */
export interface JwtPayload {
  userId: string;
  email: string;
  role: "DIJETE" | "RODITELJ";
  organizationId: string;
  type: "mobile";
  iat: number;
  exp: number;
}

/**
 * Authentication result structure
 */
export interface AuthResult {
  success: true;
  payload: JwtPayload;
}

/**
 * Authentication error structure
 */
export interface AuthError {
  success: false;
  error: string;
  status: number;
}

export type AuthResponse = AuthResult | AuthError;

/**
 * Get JWT secret from environment
 */
const getJwtSecret = (): string => {
  const secret = process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT secret is not configured");
  }
  return secret;
};

/**
 * Extract JWT token from Authorization header
 */
const extractToken = (request: NextRequest): string | null => {
  const authHeader = request.headers.get("Authorization");

  if (!authHeader) {
    return null;
  }

  // Expected format: "Bearer <token>"
  const parts = authHeader.split(" ");

  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return null;
  }

  return parts[1];
};

/**
 * Verify JWT token and return decoded payload
 *
 * @param request - NextRequest object
 * @returns AuthResponse - Either success with payload or error with status
 */
export function verifyJwtToken(request: NextRequest): AuthResponse {
  try {
    const token = extractToken(request);

    if (!token) {
      return {
        success: false,
        error: "Token nije pronađen",
        status: 401,
      };
    }

    const secret = getJwtSecret();
    const decoded = jwt.verify(token, secret) as JwtPayload;

    // Ensure token is for mobile app
    if (decoded.type !== "mobile") {
      logger.warn("JWT verification failed: not a mobile token");
      return {
        success: false,
        error: "Nevažeći token tip",
        status: 401,
      };
    }

    return {
      success: true,
      payload: decoded,
    };
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      logger.warn("JWT verification failed:", error.message);
      return {
        success: false,
        error: "Nevažeći token",
        status: 401,
      };
    }

    if (error instanceof jwt.TokenExpiredError) {
      logger.warn("JWT token expired");
      return {
        success: false,
        error: "Token je istekao",
        status: 401,
      };
    }

    logger.error("JWT verification error:", error);
    return {
      success: false,
      error: "Greška prilikom verifikacije tokena",
      status: 500,
    };
  }
}

/**
 * Higher-order function for protected API routes
 * Verifies JWT token and passes decoded payload to handler
 *
 * @param handler - Async function that handles the request
 * @returns NextResponse
 */
export function withAuth<T>(
  handler: (
    request: NextRequest,
    payload: JwtPayload,
    context?: T
  ) => Promise<NextResponse>
) {
  return async (request: NextRequest, context?: T): Promise<NextResponse> => {
    const authResult = verifyJwtToken(request);

    if (!authResult.success) {
      return NextResponse.json(
        { error: (authResult as AuthError).error },
        { status: (authResult as AuthError).status }
      );
    }

    return handler(request, (authResult as AuthResult).payload, context);
  };
}

/**
 * Verify that user has DIJETE role
 */
export function requireStudentRole(payload: JwtPayload): AuthError | null {
  if (payload.role !== "DIJETE") {
    return {
      success: false,
      error: "Pristup dozvoljen samo učenicima",
      status: 403,
    };
  }
  return null;
}

/**
 * Verify that user has RODITELJ role
 */
export function requireParentRole(payload: JwtPayload): AuthError | null {
  if (payload.role !== "RODITELJ") {
    return {
      success: false,
      error: "Pristup dozvoljen samo roditeljima",
      status: 403,
    };
  }
  return null;
}

/**
 * Create unauthorized response
 */
export function unauthorizedResponse(message: string = "Nemate pristup ovom resursu"): NextResponse {
  return NextResponse.json({ error: message }, { status: 403 });
}

/**
 * Create not found response
 */
export function notFoundResponse(message: string = "Resurs nije pronađen"): NextResponse {
  return NextResponse.json({ error: message }, { status: 404 });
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
export function internalErrorResponse(message: string = "Greška na serveru"): NextResponse {
  return NextResponse.json({ error: message }, { status: 500 });
}
