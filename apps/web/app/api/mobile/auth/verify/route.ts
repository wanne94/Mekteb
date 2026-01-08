/**
 * Mobile Authentication Verify API Route
 *
 * GET /api/mobile/auth/verify - Verify JWT token validity
 */

import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { logger } from "../../../../../lib/utils/logger";

interface TokenPayload {
  userId: string;
  email: string;
  role: string;
  organizationId: string;
  type: string;
}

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

export async function GET(request: NextRequest) {
  try {
    const token = extractToken(request);

    if (!token) {
      return NextResponse.json(
        { error: "Token nije pronađen" },
        { status: 401 }
      );
    }

    const secret = getJwtSecret();

    // Verify token
    const decoded = jwt.verify(token, secret) as TokenPayload;

    // Ensure token is for mobile app
    if (decoded.type !== "mobile") {
      logger.warn("Token verification failed: not a mobile token");
      return NextResponse.json(
        { error: "Nevažeći token tip" },
        { status: 401 }
      );
    }

    logger.info(`Token verified for user ${decoded.email}`);

    // Return success with user info
    return NextResponse.json({
      valid: true,
      user: {
        userId: decoded.userId,
        email: decoded.email,
        role: decoded.role,
        organizationId: decoded.organizationId,
      },
    });
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      logger.warn("Token verification failed:", error.message);
      return NextResponse.json(
        { error: "Nevažeći token" },
        { status: 401 }
      );
    }

    if (error instanceof jwt.TokenExpiredError) {
      logger.warn("Token expired");
      return NextResponse.json(
        { error: "Token je istekao" },
        { status: 401 }
      );
    }

    logger.error("Token verification error:", error);
    return NextResponse.json(
      { error: "Greška prilikom verifikacije tokena" },
      { status: 500 }
    );
  }
}
